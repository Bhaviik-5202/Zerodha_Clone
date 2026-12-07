const { Schema } = require("mongoose");

const SupportTicketSchema = new Schema(
  {
    ticketId: { type: String, required: true, unique: true },
    category: { type: String, required: true, trim: true },
    topic: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    details: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: "" },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved"],
      default: "Open",
    },
  },
  { timestamps: true }
);

module.exports = { SupportTicketSchema };
