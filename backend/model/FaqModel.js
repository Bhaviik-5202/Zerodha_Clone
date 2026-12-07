const { model } = require("mongoose");
const { FaqSchema } = require("../schemas/FaqSchema");

const FaqModel = new model("faq", FaqSchema);

module.exports = { FaqModel };
