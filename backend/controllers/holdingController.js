const { HoldingsModel } = require("../model/HoldingsModel");
const { ensureUserPortfolioInitialized } = require("../utils/seedUserPortfolio");
const { enrichWithLiveQuotes } = require("../services/marketService");

const getAllHoldings = async (req, res) => {
  try {
    await ensureUserPortfolioInitialized(req.userId);
    const docs = await HoldingsModel.find({ userId: req.userId }).sort({ name: 1 });
    const enriched = await enrichWithLiveQuotes(docs);
    res.json(enriched);
  } catch (error) {
    console.error("Error fetching holdings:", error);
    res.status(500).json({ message: "Failed to fetch holdings" });
  }
};

module.exports = {
  getAllHoldings,
};
