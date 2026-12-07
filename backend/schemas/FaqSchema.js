const { Schema } = require("mongoose");

const FaqSchema = new Schema(
  {
    question: { type: String, required: true, unique: true, trim: true },
    answer: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = { FaqSchema };
