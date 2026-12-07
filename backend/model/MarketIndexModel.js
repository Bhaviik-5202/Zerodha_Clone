const { model } = require("mongoose");
const { MarketIndexSchema } = require("../schemas/MarketIndexSchema");

const MarketIndexModel = new model("market_index", MarketIndexSchema);

module.exports = { MarketIndexModel };
