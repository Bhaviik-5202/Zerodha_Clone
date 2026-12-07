const { model } = require("mongoose");
const { OtpSchema } = require("../schemas/OtpSchema");

const OtpModel = new model("otp", OtpSchema);

module.exports = { OtpModel };
