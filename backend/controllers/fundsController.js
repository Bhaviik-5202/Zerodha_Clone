const { ensureUserPortfolioInitialized } = require("../utils/seedUserPortfolio");

const getFunds = async (req, res) => {
  try {
    const funds = await ensureUserPortfolioInitialized(req.userId);
    res.json(funds);
  } catch (error) {
    console.error("Error fetching funds:", error);
    res.status(500).json({ message: "Failed to fetch funds" });
  }
};

const addFunds = async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }

    const funds = await ensureUserPortfolioInitialized(req.userId);
    funds.availableCash = Number((funds.availableCash + amount).toFixed(2));
    funds.payin = Number((funds.payin + amount).toFixed(2));
    await funds.save();

    res.json({ message: `Added ₹${amount.toFixed(2)} successfully`, funds });
  } catch (error) {
    console.error("Error adding funds:", error);
    res.status(500).json({ message: "Failed to add funds" });
  }
};

const withdrawFunds = async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }

    const funds = await ensureUserPortfolioInitialized(req.userId);
    if (funds.availableCash < amount) {
      return res.status(400).json({
        message: `Insufficient cash. Available ₹${funds.availableCash.toFixed(2)}`,
      });
    }

    funds.availableCash = Number((funds.availableCash - amount).toFixed(2));
    funds.payout = Number((funds.payout + amount).toFixed(2));
    await funds.save();

    res.json({ message: `Withdrew ₹${amount.toFixed(2)} successfully`, funds });
  } catch (error) {
    console.error("Error withdrawing funds:", error);
    res.status(500).json({ message: "Failed to withdraw funds" });
  }
};

module.exports = {
  getFunds,
  addFunds,
  withdrawFunds,
};
