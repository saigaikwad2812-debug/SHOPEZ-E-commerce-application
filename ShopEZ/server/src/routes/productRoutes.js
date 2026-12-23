const express = require("express");

const router = express.Router();

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const {
  protect,
  adminOnly
} = require("../middleware/auth");

// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getProductById);

// Add product (Admin only)
router.post("/", protect, adminOnly, createProduct);

// Update product (Admin only)
router.put("/:id", protect, adminOnly, updateProduct);

// Delete product (Admin only)
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
