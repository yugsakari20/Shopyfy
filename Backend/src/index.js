const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { DbConnect } = require("./config/DbConnect");

const CartRouter = require("./routes/Cart.Routers");
const WishlistRouter = require("./routes/Wishlist.Routers");
const ProductRouter = require("./routes/Product.Routers");
const OrderRouter = require("./routes/Order.Router");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("../Frontend/public"));

// Routes
app.use("/cart", CartRouter);
app.use("/wishlist", WishlistRouter);
app.use("/product", ProductRouter);
app.use("/order", OrderRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  DbConnect();
});
