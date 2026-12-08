const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");
const { OrdersModel } = require("../model/OrdersModel");
const { InstrumentModel } = require("../model/InstrumentModel");
const { OtpModel } = require("../model/OtpModel");
const { FaqModel } = require("../model/FaqModel");
const { getJwtSecret } = require("../config/jwt");
const { ensureUserPortfolioInitialized } = require("../utils/seedUserPortfolio");

const sendOtp = async (req, res) => {
  try {
    const mobile = String(req.body.mobile || "").replace(/\D/g, "");
    if (mobile.length !== 10) {
      return res
        .status(400)
        .json({ message: "Please enter a valid 10-digit mobile number" });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await OtpModel.findOneAndUpdate(
      { mobile },
      { mobile, otp, expiresAt },
      { upsert: true, new: true }
    );

    return res.json({
      message: `OTP sent to +91 ${mobile}`,
      ...(process.env.NODE_ENV !== "production" ? { demoOtp: otp } : {}),
    });
  } catch (error) {
    console.error("Error sending OTP:", error);
    return res.status(500).json({ message: "Failed to send OTP" });
  }
};

const verifyOtp = async (req, res) => {
  try {
    const mobile = String(req.body.mobile || "").replace(/\D/g, "");
    const otp = String(req.body.otp || "").trim();

    if (mobile.length !== 10 || otp.length !== 6) {
      return res
        .status(400)
        .json({ message: "Valid mobile and 6-digit OTP required" });
    }

    const record = await OtpModel.findOne({ mobile });
    if (!record || Date.now() > new Date(record.expiresAt).getTime()) {
      return res
        .status(400)
        .json({ message: "OTP expired. Please request a new one." });
    }
    if (record.otp !== otp) {
      return res
        .status(400)
        .json({ message: "Invalid OTP. Please try again." });
    }

    await OtpModel.deleteOne({ mobile });
    return res.json({ verified: true, message: "Mobile number verified" });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return res.status(500).json({ message: "Failed to verify OTP" });
  }
};

const getPublicStats = async (_req, res) => {
  try {
    const [registeredUsers, executedOrders, listedInstruments] =
      await Promise.all([
        UserModel.countDocuments({}),
        OrdersModel.countDocuments({}),
        InstrumentModel.countDocuments({}),
      ]);
    res.json({
      registeredUsers,
      executedOrders,
      listedInstruments,
    });
  } catch (error) {
    console.error("Error fetching public stats:", error);
    res.status(500).json({ message: "Failed to fetch platform stats" });
  }
};

const getFaqs = async (_req, res) => {
  try {
    const faqs = await FaqModel.find({}).sort({ order: 1 });
    res.json(faqs);
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    res.status(500).json({ message: "Failed to fetch FAQs" });
  }
};

const signup = async (req, res) => {
  try {
    const { name, email, password, mobile } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({ message: "Please provide a valid email address" });
    }
    if (String(password).length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }

    const existingUser = await UserModel.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const user = await UserModel.create({
      username: name.trim(),
      email: normalizedEmail,
      password,
      mobile: mobile ? String(mobile).trim() : "",
    });

    await ensureUserPortfolioInitialized(user._id);

    const token = jwt.sign(
      { id: user._id, email: user.email },
      getJwtSecret(),
      { expiresIn: "1d" }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.username,
        email: user.email,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Signup failed" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await UserModel.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    await ensureUserPortfolioInitialized(user._id);

    const token = jwt.sign(
      { id: user._id, email: user.email },
      getJwtSecret(),
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.username,
        email: user.email,
        mobile: user.mobile || "",
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed" });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await UserModel.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({
      user: {
        id: user._id,
        name: user.username,
        email: user.email,
        mobile: user.mobile || "",
      },
    });
  } catch (error) {
    console.error("GetMe error:", error);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

module.exports = {
  signup,
  login,
  getMe,
  sendOtp,
  verifyOtp,
  getPublicStats,
  getFaqs,
};
