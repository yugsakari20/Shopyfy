const mongoose = require('mongoose');
const { connections } = require('../config/DbConnect');

const WishlistSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      ref: 'User',
    },
    productId: {
      type: String,
      ref: 'Product',
    },
    name: {
      type: String,
    },
    category: {
      type: String,
    },
    image: {
      type: String,
    },
    price: {
      type: Number,
    },
    oldPrice: {
      type: Number,
    },
    description: {
      type: String,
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
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    gallery: {
      type: [String],
      default: [],
    },
    quantity: {
      type: Number
    }
  },
  {
    timestamps: true,
  }
);

const WishlistModel = () => {
  if (!connections.cartwishlist) {
    throw new Error("❌ cartwishlist DB connection not initialized yet.");
  }
  return connections.cartwishlist.model("Wishlist", WishlistSchema);
};


module.exports = WishlistModel
