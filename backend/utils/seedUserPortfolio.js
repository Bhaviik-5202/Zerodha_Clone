const { FundsModel } = require("../model/FundsModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { WatchlistModel } = require("../model/WatchlistModel");
const { InstrumentModel } = require("../model/InstrumentModel");

function buildStarterEntry({ userId, inst, qty, avgFactor, product }) {
  const avg = Number((inst.basePrice * avgFactor).toFixed(2));
  const pct = ((inst.price - avg) / avg) * 100;
  const entry = {
    userId,
    name: inst.symbol,
    qty,
    avg,
    price: inst.price,
    net: `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`,
    day: inst.percent,
    isLoss: inst.isDown,
  };
  if (product) {
    entry.product = product;
  }
  return entry;
}

/**
 * Initializes virtual funds and starter MongoDB portfolio once when a user has no Funds record yet.
 */
async function ensureUserPortfolioInitialized(userId) {
  let funds = await FundsModel.findOne({ userId });
  if (funds) {
    return funds;
  }

  funds = await FundsModel.create({
    userId,
    availableCash: 100000,
    usedMargin: 0,
    openingBalance: 100000,
    payin: 0,
    payout: 0,
    span: 0,
    deliveryMargin: 0,
    exposure: 0,
    optionsPremium: 0,
    collateralLiquid: 0,
    collateralEquity: 0,
  });

  const instruments = await InstrumentModel.find({});
  const bySymbol = new Map(instruments.map((inst) => [inst.symbol, inst]));

  if ((await HoldingsModel.countDocuments({ userId })) === 0) {
    const starterSymbols = [
      "BHARTIARTL",
      "HDFCBANK",
      "INFY",
      "ITC",
      "RELIANCE",
      "SBIN",
      "TCS",
      "WIPRO",
    ];
    const starterHoldings = starterSymbols
      .map((sym, idx) => {
        const inst = bySymbol.get(sym);
        return inst
          ? buildStarterEntry({ userId, inst, qty: (idx % 4) + 1, avgFactor: 0.94 })
          : null;
      })
      .filter(Boolean);

    if (starterHoldings.length > 0) {
      await HoldingsModel.insertMany(starterHoldings);
    }
  }

  if ((await PositionsModel.countDocuments({ userId })) === 0) {
    const posSymbols = ["TATAPOWER", "KPITTECH"];
    const starterPositions = posSymbols
      .map((sym) => {
        const inst = bySymbol.get(sym);
        return inst
          ? buildStarterEntry({
              userId,
              inst,
              qty: 2,
              avgFactor: 1.01,
              product: "MIS",
            })
          : null;
      })
      .filter(Boolean);

    if (starterPositions.length > 0) {
      await PositionsModel.insertMany(starterPositions);
    }
  }

  if ((await WatchlistModel.countDocuments({ userId })) === 0) {
    const defaultStocks = instruments.filter((i) => i.isDefaultWatchlist);
    if (defaultStocks.length > 0) {
      await WatchlistModel.insertMany(
        defaultStocks.map((inst) => ({ userId, symbol: inst.symbol, tab: 1 }))
      );
    }
  }

  return funds;
}

module.exports = {
  ensureUserPortfolioInitialized,
};
