const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const holdingController = require("../controllers/holdingController");
const positionController = require("../controllers/positionController");
const orderController = require("../controllers/orderController");

// Authentication
router.post("/signup", authController.signup);
router.post("/login", authController.login);

// Holdings
router.get("/allHoldings", holdingController.getAllHoldings);
// router.get("/addHoldings", holdingController.addHoldings);

// Positions
router.get("/allPositions", positionController.getAllPositions);
// router.get("/addPositions", positionController.addPositions);

// Orders
router.get("/allOrders", orderController.getAllOrders);
router.post("/newOrder", orderController.createOrder);

module.exports = router;

