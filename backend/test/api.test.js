const test = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");

const { getJwtSecret } = require("../config/jwt");
const { authMiddleware } = require("../middleware/authMiddleware");
const orderController = require("../controllers/orderController");
const fundsController = require("../controllers/fundsController");
const authController = require("../controllers/authController");
const watchlistController = require("../controllers/watchlistController");
const supportController = require("../controllers/supportController");
const { FundsModel } = require("../model/FundsModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { UserModel } = require("../model/UserModel");
const { WatchlistModel } = require("../model/WatchlistModel");
const { SupportTicketModel } = require("../model/SupportTicketModel");
const { InstrumentModel } = require("../model/InstrumentModel");
const { OtpModel } = require("../model/OtpModel");

function createMockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

test("authMiddleware rejects missing and invalid tokens, accepts valid Bearer token", () => {
  const resMissing = createMockRes();
  let nextCalled = false;
  authMiddleware({ headers: {} }, resMissing, () => {
    nextCalled = true;
  });
  assert.equal(resMissing.statusCode, 401);
  assert.equal(nextCalled, false);

  const resBad = createMockRes();
  authMiddleware(
    { headers: { authorization: "Bearer invalid.token.here" } },
    resBad,
    () => {
      nextCalled = true;
    }
  );
  assert.equal(resBad.statusCode, 401);
  assert.equal(nextCalled, false);

  const token = jwt.sign(
    { id: "user123", email: "test@example.com" },
    getJwtSecret(),
    { expiresIn: "1h" }
  );
  const req = { headers: { authorization: `Bearer ${token}` } };
  const resOk = createMockRes();
  authMiddleware(req, resOk, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, true);
  assert.equal(req.userId, "user123");
  assert.equal(req.userEmail, "test@example.com");
});

test("orderController validates inputs and enforces funds & holdings rules", async () => {
  const origFundsFindOne = FundsModel.findOne;
  const origHoldingsFindOne = HoldingsModel.findOne;
  const origHoldingsCreate = HoldingsModel.create;
  const origHoldingsDeleteOne = HoldingsModel.deleteOne;
  const origOrdersCreate = OrdersModel.create;

  try {
    // 1. Invalid qty
    const resBadQty = createMockRes();
    await orderController.createOrder(
      { userId: "u1", body: { name: "INFY", qty: 0, price: 1500, mode: "BUY" } },
      resBadQty
    );
    assert.equal(resBadQty.statusCode, 400);

    // 2. Insufficient funds on BUY
    FundsModel.findOne = async () => ({
      availableCash: 500,
      usedMargin: 0,
      save: async () => {},
    });
    HoldingsModel.findOne = async () => null;
    const resNoCash = createMockRes();
    await orderController.createOrder(
      {
        userId: "507f1f77bcf86cd799439011",
        body: { name: "INFY", qty: 2, price: 1500, mode: "BUY" },
      },
      resNoCash
    );
    assert.equal(resNoCash.statusCode, 400);
    assert.match(resNoCash.body.message, /Insufficient funds/);

    // 3. Successful BUY creates holding & updates cash
    const fakeFunds = {
      availableCash: 10000,
      usedMargin: 0,
      saveCalled: false,
      async save() {
        this.saveCalled = true;
      },
    };
    let createdHolding = null;
    let createdOrder = null;
    FundsModel.findOne = async () => fakeFunds;
    HoldingsModel.findOne = async () => null;
    HoldingsModel.create = async (doc) => {
      createdHolding = doc;
      return doc;
    };
    OrdersModel.create = async (doc) => {
      createdOrder = doc;
      return doc;
    };

    const resBuy = createMockRes();
    await orderController.createOrder(
      {
        userId: "u1",
        body: { name: "infy", qty: 2, price: 1500, mode: "BUY", product: "CNC" },
      },
      resBuy
    );
    assert.equal(resBuy.statusCode, 201);
    assert.equal(fakeFunds.availableCash, 7000);
    assert.equal(fakeFunds.usedMargin, 3000);
    assert.equal(createdHolding.name, "INFY");
    assert.equal(createdHolding.qty, 2);
    assert.equal(createdOrder.status, "EXECUTED");

    // 4. Insufficient holdings on SELL
    HoldingsModel.findOne = async () => ({ _id: "h1", name: "INFY", qty: 1, avg: 1500 });
    const resShortSell = createMockRes();
    await orderController.createOrder(
      {
        userId: "u1",
        body: { name: "INFY", qty: 3, price: 1600, mode: "SELL", product: "CNC" },
      },
      resShortSell
    );
    assert.equal(resShortSell.statusCode, 400);
    assert.match(resShortSell.body.message, /Insufficient CNC quantity/);

    // 5. Full SELL deletes holding & credits cash
    let deletedQuery = null;
    HoldingsModel.findOne = async () => ({ _id: "h1", name: "INFY", qty: 2, avg: 1500 });
    HoldingsModel.deleteOne = async (q) => {
      deletedQuery = q;
    };
    const resSell = createMockRes();
    await orderController.createOrder(
      {
        userId: "u1",
        body: { name: "INFY", qty: 2, price: 1600, mode: "SELL", product: "CNC" },
      },
      resSell
    );
    assert.equal(resSell.statusCode, 201);
    assert.deepEqual(deletedQuery, { _id: "h1" });
    assert.equal(fakeFunds.availableCash, 10200);
    assert.equal(fakeFunds.usedMargin, 0);
  } finally {
    FundsModel.findOne = origFundsFindOne;
    HoldingsModel.findOne = origHoldingsFindOne;
    HoldingsModel.create = origHoldingsCreate;
    HoldingsModel.deleteOne = origHoldingsDeleteOne;
    OrdersModel.create = origOrdersCreate;
  }
});

test("fundsController handles addFunds and withdrawFunds validation", async () => {
  const origFundsFindOne = FundsModel.findOne;
  try {
    const fakeFunds = {
      availableCash: 5000,
      payin: 0,
      payout: 0,
      async save() {},
    };
    FundsModel.findOne = async () => fakeFunds;

    const resAdd = createMockRes();
    await fundsController.addFunds({ userId: "u1", body: { amount: 2500 } }, resAdd);
    assert.equal(resAdd.statusCode, 200);
    assert.equal(fakeFunds.availableCash, 7500);
    assert.equal(fakeFunds.payin, 2500);

    const resOverWithdraw = createMockRes();
    await fundsController.withdrawFunds(
      { userId: "u1", body: { amount: 10000 } },
      resOverWithdraw
    );
    assert.equal(resOverWithdraw.statusCode, 400);

    const resWithdraw = createMockRes();
    await fundsController.withdrawFunds(
      { userId: "u1", body: { amount: 1500 } },
      resWithdraw
    );
    assert.equal(resWithdraw.statusCode, 200);
    assert.equal(fakeFunds.availableCash, 6000);
    assert.equal(fakeFunds.payout, 1500);
  } finally {
    FundsModel.findOne = origFundsFindOne;
  }
});

test("authController.signup validates fields and rejects duplicate email", async () => {
  const origUserFindOne = UserModel.findOne;
  try {
    const resMissing = createMockRes();
    await authController.signup({ body: { email: "a@b.com" } }, resMissing);
    assert.equal(resMissing.statusCode, 400);

    UserModel.findOne = async () => ({ _id: "existing" });
    const resDup = createMockRes();
    await authController.signup(
      { body: { name: "Test", email: "a@b.com", password: "secret" } },
      resDup
    );
    assert.equal(resDup.statusCode, 409);
  } finally {
    UserModel.findOne = origUserFindOne;
  }
});

test("authController.sendOtp and verifyOtp persist and validate OTP in MongoDB", async () => {
  const origFindOneAndUpdate = OtpModel.findOneAndUpdate;
  const origFindOne = OtpModel.findOne;
  const origDeleteOne = OtpModel.deleteOne;

  let storedOtp = null;
  try {
    OtpModel.findOneAndUpdate = async (_query, update) => {
      storedOtp = update;
      return update;
    };
    OtpModel.findOne = async () => storedOtp;
    OtpModel.deleteOne = async () => {
      storedOtp = null;
      return { deletedCount: 1 };
    };

    const resSend = createMockRes();
    await authController.sendOtp({ body: { mobile: "9876543210" } }, resSend);
    assert.equal(resSend.statusCode, 200);
    assert.equal(resSend.body.demoOtp.length, 6);

    const resWrong = createMockRes();
    await authController.verifyOtp(
      { body: { mobile: "9876543210", otp: "000000" } },
      resWrong
    );
    if (resSend.body.demoOtp !== "000000") {
      assert.equal(resWrong.statusCode, 400);
    }

    const resOk = createMockRes();
    await authController.verifyOtp(
      { body: { mobile: "9876543210", otp: resSend.body.demoOtp } },
      resOk
    );
    assert.equal(resOk.statusCode, 200);
    assert.equal(resOk.body.verified, true);
    assert.equal(storedOtp, null);
  } finally {
    OtpModel.findOneAndUpdate = origFindOneAndUpdate;
    OtpModel.findOne = origFindOne;
    OtpModel.deleteOne = origDeleteOne;
  }
});

test("watchlistController searches MongoDB instruments and adds/removes watchlist items", async () => {
  const origFindOne = WatchlistModel.findOne;
  const origCreate = WatchlistModel.create;
  const origDeleteOne = WatchlistModel.deleteOne;
  const origInstFind = InstrumentModel.find;
  const origInstFindOne = InstrumentModel.findOne;

  const hdfcInst = {
    symbol: "HDFCBANK",
    company: "HDFC Bank Ltd.",
    exchange: "NSE",
    sector: "Banking",
    basePrice: 1522.35,
    price: 1522.35,
    percent: "+0.11%",
    isDown: false,
  };

  try {
    InstrumentModel.find = () => ({
      sort: async () => [hdfcInst],
    });
    InstrumentModel.findOne = async () => hdfcInst;

    const resSearch = createMockRes();
    await watchlistController.searchInstruments({ query: { q: "hdfc" } }, resSearch);
    assert.equal(resSearch.statusCode, 200);
    assert.ok(resSearch.body.some((item) => item.name === "HDFCBANK"));

    WatchlistModel.findOne = async () => null;
    WatchlistModel.create = async (doc) => ({ _id: "w1", ...doc });
    const resAdd = createMockRes();
    await watchlistController.addWatchlistItem(
      { userId: "507f1f77bcf86cd799439011", body: { symbol: "hdfcbank", tab: 1 } },
      resAdd
    );
    assert.equal(resAdd.statusCode, 201);
    assert.equal(resAdd.body.name, "HDFCBANK");

    WatchlistModel.deleteOne = async () => ({ deletedCount: 1 });
    const resDel = createMockRes();
    await watchlistController.removeWatchlistItem(
      { userId: "507f1f77bcf86cd799439011", params: { symbol: "HDFCBANK" } },
      resDel
    );
    assert.equal(resDel.statusCode, 200);
  } finally {
    WatchlistModel.findOne = origFindOne;
    WatchlistModel.create = origCreate;
    WatchlistModel.deleteOne = origDeleteOne;
    InstrumentModel.find = origInstFind;
    InstrumentModel.findOne = origInstFindOne;
  }
});

test("supportController creates support tickets in DB", async () => {
  const origCreate = SupportTicketModel.create;
  try {
    SupportTicketModel.create = async (doc) => doc;
    const res = createMockRes();
    await supportController.createTicket(
      {
        body: {
          category: "Kite",
          topic: "IPO",
          subject: "Kite: IPO",
          details: "UPI mandate pending",
        },
      },
      res
    );
    assert.equal(res.statusCode, 201);
    assert.match(res.body.ticket.ticketId, /^ZRD-\d{6}$/);
  } finally {
    SupportTicketModel.create = origCreate;
  }
});
