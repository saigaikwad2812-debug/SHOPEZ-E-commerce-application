const express = require("express");

const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");

const {
  protect,
  adminOnly
} = require("../middleware/auth");

// Create new order
router.post("/", protect, createOrder);

// Get logged-in user's orders
router.get("/myorders", protect, getMyOrders);

// Get all orders (Admin only)
router.get("/", protect, adminOnly, getAllOrders);

// Update order status (Admin only)
router.put("/:id", protect, adminOnly, updateOrderStatus);

module.exports = router;
