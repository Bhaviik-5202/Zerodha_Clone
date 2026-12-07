const { PositionsModel } = require("../model/PositionsModel");
const { ensureUserPortfolioInitialized } = require("../utils/seedUserPortfolio");
const { enrichWithLiveQuotes } = require("../services/marketService");

const getAllPositions = async (req, res) => {
  try {
    await ensureUserPortfolioInitialized(req.userId);
    const docs = await PositionsModel.find({ userId: req.userId }).sort({ name: 1 });
    const enriched = await enrichWithLiveQuotes(docs);
    res.json(enriched);
  } catch (error) {
    console.error("Error fetching positions:", error);
    res.status(500).json({ message: "Failed to fetch positions" });
  }
};

module.exports = {
  getAllPositions,
};
