const { Schema } = require("mongoose");

const WatchlistSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    symbol: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    tab: {
      type: Number,
      default: 1,
      min: 1,
      max: 5,
    },
  },
  { timestamps: true }
);

WatchlistSchema.index({ userId: 1, symbol: 1 }, { unique: true });

module.exports = { WatchlistSchema };
