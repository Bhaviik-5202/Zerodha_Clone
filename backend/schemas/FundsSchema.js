const { Schema } = require("mongoose");

const FundsSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    availableCash: { type: Number, default: 100000, min: 0 },
    usedMargin: { type: Number, default: 0, min: 0 },
    openingBalance: { type: Number, default: 100000, min: 0 },
    payin: { type: Number, default: 0, min: 0 },
    payout: { type: Number, default: 0, min: 0 },
    span: { type: Number, default: 0, min: 0 },
    deliveryMargin: { type: Number, default: 0, min: 0 },
    exposure: { type: Number, default: 0, min: 0 },
    optionsPremium: { type: Number, default: 0, min: 0 },
    collateralLiquid: { type: Number, default: 0, min: 0 },
    collateralEquity: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

module.exports = { FundsSchema };
