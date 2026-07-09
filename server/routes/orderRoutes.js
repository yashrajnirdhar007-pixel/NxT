const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    placeOrder,
    getMyOrders,
} = require("../controllers/orderController");

// Place a new order
router.post("/", protect, placeOrder);

// Get logged-in user's orders
router.get("/", protect, getMyOrders);

module.exports = router;