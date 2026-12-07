const { Schema } = require("mongoose");

const SupportCategorySchema = new Schema(
  {
    title: { type: String, required: true, unique: true, trim: true },
    icon: { type: String, default: "fa-solid fa-circle-question" },
    topics: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = { SupportCategorySchema };
