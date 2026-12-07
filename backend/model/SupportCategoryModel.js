const { model } = require("mongoose");
const { SupportCategorySchema } = require("../schemas/SupportCategorySchema");

const SupportCategoryModel = new model("support_category", SupportCategorySchema);

module.exports = { SupportCategoryModel };
