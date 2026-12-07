const { Schema } = require("mongoose");

const MarketIndexSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    base: { type: Number, required: true, min: 0 },
    value: { type: Number, required: true, min: 0 },
    pct: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = { MarketIndexSchema };
