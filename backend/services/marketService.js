const { InstrumentModel } = require("../model/InstrumentModel");
const { MarketIndexModel } = require("../model/MarketIndexModel");

function formatInstrumentQuote(inst) {
  return {
    name: inst.symbol,
    symbol: inst.symbol,
    company: inst.company,
    exchange: inst.exchange,
    sector: inst.sector,
    basePrice: inst.basePrice,
    price: inst.price,
    percent: inst.percent,
    isDown: inst.isDown,
  };
}

/**
 * Ticks prices for the given instruments in MongoDB and returns updated quotes.
 */
async function tickAndFetchInstruments(symbols = null) {
  const query =
    Array.isArray(symbols) && symbols.length > 0
      ? { symbol: { $in: symbols } }
      : {};
  const docs = await InstrumentModel.find(query);
  if (docs.length === 0) return [];

  const ops = [];
  const updatedQuotes = docs.map((inst) => {
    const delta = (Math.random() - 0.495) * 0.004;
    const nextPrice = Number((inst.price * (1 + delta)).toFixed(2));
    const pct =
      inst.basePrice > 0
        ? ((nextPrice - inst.basePrice) / inst.basePrice) * 100
        : 0;
    const percent = `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`;
    const isDown = pct < 0;

    ops.push({
      updateOne: {
        filter: { _id: inst._id },
        update: { $set: { price: nextPrice, percent, isDown } },
      },
    });

    return formatInstrumentQuote({
      ...inst.toObject(),
      price: nextPrice,
      percent,
      isDown,
    });
  });

  if (ops.length > 0) {
    await InstrumentModel.bulkWrite(ops);
  }

  return updatedQuotes;
}

/**
 * Ticks NIFTY 50 & SENSEX in MongoDB and returns the updated index pair.
 */
async function tickAndFetchIndices() {
  const docs = await MarketIndexModel.find({});
  const result = {};
  const ops = [];

  for (const idx of docs) {
    const delta = (Math.random() - 0.495) * 0.0012;
    const nextValue = Number((idx.value * (1 + delta)).toFixed(2));
    const refOpen = idx.base / 1.004;
    const pct = Number((((nextValue - refOpen) / refOpen) * 100).toFixed(2));

    ops.push({
      updateOne: {
        filter: { _id: idx._id },
        update: { $set: { value: nextValue, pct } },
      },
    });

    result[idx.key] = { name: idx.name, value: nextValue, pct };
  }

  if (ops.length > 0) {
    await MarketIndexModel.bulkWrite(ops);
  }

  return result;
}

/**
 * Enriches user Holdings or Positions documents with latest quotes from MongoDB.
 */
async function enrichWithLiveQuotes(docs) {
  if (!docs || docs.length === 0) return [];
  const symbols = [...new Set(docs.map((d) => d.name))];
  const quotes = await tickAndFetchInstruments(symbols);
  const bySymbol = new Map(quotes.map((q) => [q.symbol, q]));

  return docs.map((doc) => {
    const obj = doc.toObject();
    const quote = bySymbol.get(obj.name);
    if (quote) {
      const pct = obj.avg > 0 ? ((quote.price - obj.avg) / obj.avg) * 100 : 0;
      obj.price = quote.price;
      obj.day = quote.percent;
      obj.isLoss = quote.isDown;
      obj.net = `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`;
    }
    return obj;
  });
}

/**
 * Returns live DB quote, intraday series, OHLC, and 5-level depth for a stock.
 */
async function getStockDetails(symbol) {
  const upper = String(symbol || "").trim().toUpperCase();
  const inst = await InstrumentModel.findOne({ symbol: upper });
  if (!inst) return null;

  const quote = formatInstrumentQuote(inst);
  const labels = ["09:15", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "Live"];
  const points = [];
  let cursor = quote.basePrice * 0.992;
  for (let i = 0; i < labels.length - 1; i++) {
    cursor = Number((cursor * (1 + (Math.random() - 0.48) * 0.006)).toFixed(2));
    points.push(cursor);
  }
  points.push(quote.price);

  const bids = [];
  const asks = [];
  for (let i = 0; i < 5; i++) {
    bids.push({
      price: (quote.price - (i + 1) * 0.25).toFixed(2),
      orders: Math.floor(2 + Math.random() * 14),
      qty: Math.floor(40 + Math.random() * 450),
    });
    asks.push({
      price: (quote.price + (i + 1) * 0.25).toFixed(2),
      orders: Math.floor(2 + Math.random() * 14),
      qty: Math.floor(40 + Math.random() * 450),
    });
  }

  return {
    quote,
    intraday: { labels, points },
    ohlc: {
      open: Number((quote.basePrice * 0.995).toFixed(2)),
      high: Number((Math.max(quote.price, quote.basePrice) * 1.012).toFixed(2)),
      low: Number((Math.min(quote.price, quote.basePrice) * 0.988).toFixed(2)),
      prevClose: Number(quote.basePrice.toFixed(2)),
    },
    depth: { bids, asks },
  };
}

module.exports = {
  formatInstrumentQuote,
  tickAndFetchInstruments,
  tickAndFetchIndices,
  enrichWithLiveQuotes,
  getStockDetails,
};
