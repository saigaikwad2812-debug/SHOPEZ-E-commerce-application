const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./src/models/Product");

dotenv.config();

const products = [
  {
    name: "Wireless Headphones",
    description: "High quality wireless headphones with clear sound.",
    price: 1499,
    category: "Electronics",
    stock: 20,
    image: "https://placehold.co/400x300?text=Headphones"
  },
  {
    name: "Smart Watch",
    description: "Modern smartwatch with fitness tracking features.",
    price: 2499,
    category: "Electronics",
    stock: 15,
    image: "https://placehold.co/400x300?text=Smart+Watch"
  },
  {
    name: "Running Shoes",
    description: "Comfortable shoes for everyday running.",
    price: 1999,
    category: "Fashion",
    stock: 25,
    image: "https://placehold.co/400x300?text=Shoes"
  },
  {
    name: "Travel Backpack",
    description: "Durable backpack for travel and daily use.",
    price: 999,
    category: "Accessories",
    stock: 30,
    image: "https://placehold.co/400x300?text=Backpack"
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable speaker with powerful sound.",
    price: 1299,
    category: "Electronics",
    stock: 18,
    image: "https://placehold.co/400x300?text=Speaker"
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log("Sample products added successfully.");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedProducts();
