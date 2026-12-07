const express = require("express");
const router = express.Router();

const { authMiddleware } = require("../middleware/authMiddleware");
const authController = require("../controllers/authController");
const holdingController = require("../controllers/holdingController");
const positionController = require("../controllers/positionController");
const orderController = require("../controllers/orderController");
const fundsController = require("../controllers/fundsController");
const watchlistController = require("../controllers/watchlistController");
const supportController = require("../controllers/supportController");

// Authentication & OTP
router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/auth/send-otp", authController.sendOtp);
router.post("/auth/verify-otp", authController.verifyOtp);
router.get("/me", authMiddleware, authController.getMe);

// Public Platform & Support APIs (MongoDB-backed)
router.get("/public/stats", authController.getPublicStats);
router.get("/public/faqs", authController.getFaqs);
router.get("/support/categories", supportController.getSupportCategories);
router.get("/support/tickets", supportController.getTickets);
router.post("/support/tickets", supportController.createTicket);

// Market Data, Apps & Watchlist (MongoDB-backed)
router.get("/apps", authMiddleware, watchlistController.getEcosystemApps);
router.get("/market/indices", authMiddleware, watchlistController.getMarketIndices);
router.get("/market/stock/:symbol", authMiddleware, watchlistController.fetchStockDetails);
router.get("/instruments", authMiddleware, watchlistController.searchInstruments);
router.get("/watchlist", authMiddleware, watchlistController.getWatchlist);
router.post("/watchlist", authMiddleware, watchlistController.addWatchlistItem);
router.delete("/watchlist/:symbol", authMiddleware, watchlistController.removeWatchlistItem);

// Holdings
router.get("/allHoldings", authMiddleware, holdingController.getAllHoldings);

// Positions
router.get("/allPositions", authMiddleware, positionController.getAllPositions);

// Orders
router.get("/allOrders", authMiddleware, orderController.getAllOrders);
router.post("/newOrder", authMiddleware, orderController.createOrder);

// Funds
router.get("/funds", authMiddleware, fundsController.getFunds);
router.post("/funds/add", authMiddleware, fundsController.addFunds);
router.post("/funds/withdraw", authMiddleware, fundsController.withdrawFunds);

module.exports = router;
