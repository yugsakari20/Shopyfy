const mongoose = require("mongoose");
const { connections } = require("../config/DbConnect");

const ProductSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: true,
      unique: true,
    },
    image: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    oldPrice: {
      type: Number,
      default: 0,
    },
    description: {
      type: String,
      default: "",
    },
    sale: {
      type: Boolean,
      default: false,
    },
    stock: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    thumbnails: {
      type: [String],
      default: [],
    },
    quantity: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

const ProductModel = () => {
  if (!connections.products) {
    throw new Error("Product DB connection not initialized yet.");
  }
  return connections.products.model("Product", ProductSchema);
};

module.exports = ProductModel;
