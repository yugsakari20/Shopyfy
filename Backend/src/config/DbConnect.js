const mongoose = require('mongoose');
require('dotenv').config();

const connections = {};

const DbConnect = async () => {
  // connection options with sensible defaults; enable optional TLS bypass for debugging
  const mongooseOptions = {
    serverSelectionTimeoutMS: 20000,
    socketTimeoutMS: 45000,
    tls: true,
    tlsAllowInvalidCertificates: process.env.ALLOW_INVALID_TLS === 'true',
    // useUnifiedTopology and useNewUrlParser are default in newer mongoose versions
  };

  try {
    const CartWishlistConnection = await mongoose.createConnection(process.env.MONGODB_URI_CART_WISHLIST, mongooseOptions);
    console.log(`CartWishlist MongoDB Connected.....`);

    const productsConnection = await mongoose.createConnection(process.env.MONGODB_URI_PRODUCTS, mongooseOptions);
    console.log(`Products MongoDB Connected.....`);

    connections.cartwishlist = CartWishlistConnection;
    connections.products = productsConnection;

  } catch (err) {
    console.error('❌ MongoDB connection Error:', err && err.message ? err.message : err);
    console.error('Error details:', err);
    console.error('Tips: check MongoDB credentials, Atlas IP access list, local firewall, and DNS/SRV resolution.');
    process.exit(1);
  }
};

module.exports = { DbConnect, connections };
