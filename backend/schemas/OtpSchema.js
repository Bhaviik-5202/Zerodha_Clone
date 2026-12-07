const { Schema } = require("mongoose");

const OtpSchema = new Schema(
  {
    mobile: { type: String, required: true, unique: true, trim: true },
    otp: { type: String, required: true, trim: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true }
);

module.exports = { OtpSchema };
