const { SupportTicketModel } = require("../model/SupportTicketModel");
const { SupportCategoryModel } = require("../model/SupportCategoryModel");

const getSupportCategories = async (_req, res) => {
  try {
    const categories = await SupportCategoryModel.find({}).sort({ order: 1 });
    res.json(categories);
  } catch (error) {
    console.error("Error fetching support categories:", error);
    res.status(500).json({ message: "Failed to fetch support categories" });
  }
};

const getTickets = async (_req, res) => {
  try {
    const tickets = await SupportTicketModel.find({})
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(tickets);
  } catch (error) {
    console.error("Error fetching support tickets:", error);
    res.status(500).json({ message: "Failed to fetch support tickets" });
  }
};

const createTicket = async (req, res) => {
  try {
    const { category, topic, subject, details, email } = req.body;

    if (!subject || !String(subject).trim() || !details || !String(details).trim()) {
      return res
        .status(400)
        .json({ message: "Subject and details are required" });
    }

    const ticketId = `ZRD-${Math.floor(100000 + Math.random() * 900000)}`;
    const ticket = await SupportTicketModel.create({
      ticketId,
      category: String(category || "General").trim(),
      topic: String(topic || "Support").trim(),
      subject: String(subject).trim(),
      details: String(details).trim(),
      email: email ? String(email).trim() : "",
      status: "Open",
    });

    res.status(201).json({ message: "Support ticket created", ticket });
  } catch (error) {
    console.error("Error creating support ticket:", error);
    res.status(500).json({ message: "Failed to create support ticket" });
  }
};

module.exports = {
  getSupportCategories,
  getTickets,
  createTicket,
};
