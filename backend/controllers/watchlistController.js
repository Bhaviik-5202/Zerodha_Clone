const { WatchlistModel } = require("../model/WatchlistModel");
const { InstrumentModel } = require("../model/InstrumentModel");
const { EcosystemAppModel } = require("../model/EcosystemAppModel");
const {
  formatInstrumentQuote,
  tickAndFetchInstruments,
  tickAndFetchIndices,
  getStockDetails,
} = require("../services/marketService");
const { ensureUserPortfolioInitialized } = require("../utils/seedUserPortfolio");

const getWatchlist = async (req, res) => {
  try {
    await ensureUserPortfolioInitialized(req.userId);
    const items = await WatchlistModel.find({ userId: req.userId }).sort({
      createdAt: 1,
    });
    const symbols = items.map((i) => i.symbol);
    const quotes = await tickAndFetchInstruments(symbols);
    const quoteBySymbol = new Map(quotes.map((q) => [q.symbol, q]));

    const enriched = items
      .map((item) => {
        const quote = quoteBySymbol.get(item.symbol);
        if (!quote) return null;
        return {
          _id: item._id,
          tab: item.tab,
          ...quote,
        };
      })
      .filter(Boolean);

    res.json(enriched);
  } catch (error) {
    console.error("Error fetching watchlist:", error);
    res.status(500).json({ message: "Failed to fetch watchlist" });
  }
};

const addWatchlistItem = async (req, res) => {
  try {
    const symbol = String(req.body.symbol || "").trim().toUpperCase();
    const tab = Number(req.body.tab) || 1;

    if (!symbol) {
      return res.status(400).json({ message: "Stock symbol is required" });
    }

    const inst = await InstrumentModel.findOne({ symbol });
    if (!inst) {
      return res.status(404).json({ message: `Instrument ${symbol} not found` });
    }

    const existing = await WatchlistModel.findOne({ userId: req.userId, symbol });
    if (existing) {
      return res
        .status(409)
        .json({ message: `${symbol} is already in your watchlist` });
    }

    const created = await WatchlistModel.create({
      userId: req.userId,
      symbol,
      tab,
    });

    res.status(201).json({
      _id: created._id,
      tab: created.tab,
      ...formatInstrumentQuote(inst),
    });
  } catch (error) {
    console.error("Error adding watchlist item:", error);
    res.status(500).json({ message: "Failed to add stock to watchlist" });
  }
};

const removeWatchlistItem = async (req, res) => {
  try {
    const symbol = String(req.params.symbol || "").trim().toUpperCase();
    if (!symbol) {
      return res.status(400).json({ message: "Stock symbol is required" });
    }

    const deleted = await WatchlistModel.deleteOne({ userId: req.userId, symbol });
    if (deleted.deletedCount === 0) {
      return res.status(404).json({ message: `${symbol} not in watchlist` });
    }

    res.json({ message: `Removed ${symbol} from watchlist`, symbol });
  } catch (error) {
    console.error("Error removing watchlist item:", error);
    res.status(500).json({ message: "Failed to remove stock from watchlist" });
  }
};

const searchInstruments = async (req, res) => {
  try {
    const q = String(req.query.q || "").trim();
    const filter = q
      ? {
          $or: [
            { symbol: { $regex: q, $options: "i" } },
            { company: { $regex: q, $options: "i" } },
            { sector: { $regex: q, $options: "i" } },
          ],
        }
      : {};
    const docs = await InstrumentModel.find(filter).sort({ symbol: 1 });
    res.json(docs.map(formatInstrumentQuote));
  } catch (error) {
    console.error("Error searching instruments:", error);
    res.status(500).json({ message: "Failed to search instruments" });
  }
};

const getMarketIndices = async (_req, res) => {
  try {
    const indices = await tickAndFetchIndices();
    res.json(indices);
  } catch (error) {
    console.error("Error fetching market indices:", error);
    res.status(500).json({ message: "Failed to fetch market indices" });
  }
};

const fetchStockDetails = async (req, res) => {
  try {
    const details = await getStockDetails(req.params.symbol);
    if (!details) {
      return res.status(404).json({ message: "Instrument not found" });
    }
    res.json(details);
  } catch (error) {
    console.error("Error fetching stock details:", error);
    res.status(500).json({ message: "Failed to fetch stock details" });
  }
};

const getEcosystemApps = async (_req, res) => {
  try {
    const apps = await EcosystemAppModel.find({}).sort({ order: 1, name: 1 });
    res.json(apps);
  } catch (error) {
    console.error("Error fetching ecosystem apps:", error);
    res.status(500).json({ message: "Failed to fetch ecosystem apps" });
  }
};

module.exports = {
  getWatchlist,
  addWatchlistItem,
  removeWatchlistItem,
  searchInstruments,
  getMarketIndices,
  fetchStockDetails,
  getEcosystemApps,
};
