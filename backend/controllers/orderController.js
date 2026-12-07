const { OrdersModel } = require("../model/OrdersModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { ensureUserPortfolioInitialized } = require("../utils/seedUserPortfolio");

function formatNetPercent(price, avg) {
  if (!avg || avg <= 0) return "0.00%";
  const pct = ((price - avg) / avg) * 100;
  return `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`;
}

/**
 * Updates either Holdings (CNC) or Positions (MIS) for an executed order.
 * Returns null if successful, or an error string if a SELL cannot be fulfilled.
 */
async function applyOrderToPortfolio({ userId, name, qty, price, mode, product, funds }) {
  const Model = product === "MIS" ? PositionsModel : HoldingsModel;
  const query = product === "MIS" ? { userId, name, product: "MIS" } : { userId, name };
  const existing = await Model.findOne(query);
  const totalValue = qty * price;

  if (mode === "BUY") {
    if (funds.availableCash < totalValue) {
      return `Insufficient funds. Required ₹${totalValue.toFixed(2)}, available ₹${funds.availableCash.toFixed(2)}`;
    }

    funds.availableCash = Number((funds.availableCash - totalValue).toFixed(2));
    funds.usedMargin = Number((funds.usedMargin + totalValue).toFixed(2));

    if (existing) {
      const newQty = existing.qty + qty;
      const newAvg = (existing.avg * existing.qty + totalValue) / newQty;
      existing.qty = newQty;
      existing.avg = Number(newAvg.toFixed(2));
      existing.price = price;
      existing.net = formatNetPercent(price, existing.avg);
      existing.isLoss = price < existing.avg;
      await existing.save();
    } else {
      const payload = {
        userId,
        name,
        qty,
        avg: price,
        price,
        net: "0.00%",
        day: "0.00%",
        isLoss: false,
      };
      if (product === "MIS") {
        payload.product = "MIS";
      }
      await Model.create(payload);
    }

    await funds.save();
    return null;
  }

  // SELL
  if (!existing || existing.qty < qty) {
    const ownedQty = existing ? existing.qty : 0;
    return `Insufficient ${product} quantity for ${name}. Owned: ${ownedQty}, requested: ${qty}`;
  }

  const releasedMargin = Math.min(funds.usedMargin, existing.avg * qty);
  funds.availableCash = Number((funds.availableCash + totalValue).toFixed(2));
  funds.usedMargin = Number(Math.max(0, funds.usedMargin - releasedMargin).toFixed(2));
  await funds.save();

  const remainingQty = existing.qty - qty;
  if (remainingQty === 0) {
    await Model.deleteOne({ _id: existing._id });
  } else {
    existing.qty = remainingQty;
    existing.price = price;
    existing.net = formatNetPercent(price, existing.avg);
    await existing.save();
  }

  return null;
}

const getAllOrders = async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(allOrders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

const createOrder = async (req, res) => {
  try {
    const rawName = req.body.name;
    const qty = Number(req.body.qty);
    const price = Number(req.body.price);
    const mode = String(req.body.mode || "").toUpperCase();
    const product = String(req.body.product || "CNC").toUpperCase();
    const orderType = String(req.body.orderType || "MARKET").toUpperCase();

    if (!rawName || !String(rawName).trim()) {
      return res.status(400).json({ message: "Instrument name is required" });
    }
    if (!Number.isInteger(qty) || qty <= 0) {
      return res.status(400).json({ message: "Quantity must be a positive whole number" });
    }
    if (!Number.isFinite(price) || price <= 0) {
      return res.status(400).json({ message: "Price must be greater than 0" });
    }
    if (!["BUY", "SELL"].includes(mode)) {
      return res.status(400).json({ message: "Order mode must be BUY or SELL" });
    }
    if (!["CNC", "MIS"].includes(product)) {
      return res.status(400).json({ message: "Product must be CNC or MIS" });
    }
    if (!["MARKET", "LIMIT"].includes(orderType)) {
      return res.status(400).json({ message: "Order type must be MARKET or LIMIT" });
    }

    const name = String(rawName).trim().toUpperCase();
    const funds = await ensureUserPortfolioInitialized(req.userId);

    const validationError = await applyOrderToPortfolio({
      userId: req.userId,
      name,
      qty,
      price,
      mode,
      product,
      funds,
    });

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const newOrder = await OrdersModel.create({
      userId: req.userId,
      name,
      qty,
      price,
      mode,
      product,
      orderType,
      status: "EXECUTED",
    });

    res.status(201).json({
      message: `${mode} order executed!`,
      order: newOrder,
      funds,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: "Failed to create order" });
  }
};

module.exports = {
  getAllOrders,
  createOrder,
};
