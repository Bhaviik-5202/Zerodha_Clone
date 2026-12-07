const { Schema } = require("mongoose");

const InstrumentSchema = new Schema(
  {
    symbol: { type: String, required: true, unique: true, uppercase: true, trim: true },
    company: { type: String, required: true, trim: true },
    exchange: { type: String, default: "NSE", trim: true },
    sector: { type: String, default: "Equity", trim: true },
    basePrice: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
    percent: { type: String, default: "+0.00%" },
    isDown: { type: Boolean, default: false },
    isDefaultWatchlist: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = { InstrumentSchema };
