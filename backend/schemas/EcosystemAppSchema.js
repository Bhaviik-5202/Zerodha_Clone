const { Schema } = require("mongoose");

const EcosystemAppSchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    tag: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    actionLabel: { type: String, required: true, trim: true },
    to: { type: String, default: "" },
    href: { type: String, default: "" },
    external: { type: Boolean, default: true },
    accent: { type: String, default: "#387ed1" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = { EcosystemAppSchema };
