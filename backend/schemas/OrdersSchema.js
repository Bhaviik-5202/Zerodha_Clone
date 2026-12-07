const { Schema } = require("mongoose");

const OrdersSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, uppercase: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    mode: { type: String, enum: ["BUY", "SELL"], required: true },
    product: { type: String, enum: ["CNC", "MIS"], default: "CNC" },
    orderType: { type: String, enum: ["MARKET", "LIMIT"], default: "MARKET" },
    status: {
      type: String,
      enum: ["EXECUTED", "PENDING", "CANCELLED"],
      default: "EXECUTED",
    },
  },
  { timestamps: true }
);

module.exports = { OrdersSchema };
