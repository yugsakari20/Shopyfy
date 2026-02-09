const CartModel = require("../models/Cart.model.js");

const CartController = {
  addToCart: async (req, res) => {
    try {
      const UpdatedItem = {
        ...req.body,
        quantity: 1,
      };
      const Cart = CartModel();
      const newCartItem = await Cart.create(UpdatedItem);
      return res.status(201).json({
        success: true,
        message: "Item added to cart",
        cart: newCartItem,
      });
    } catch (error) {
      console.error("Error in addToCart:", error);
      return res.status(500).json({
        success: false,
        message: "Error adding to cart (backend)",
        error,
      });
    }
  },
  getCart: async (req, res) => {
    try {
      const { _id } = req.params;
      const Cart = CartModel();
      const cartItems = await Cart.find({ _id });
      res.status(200).json(cartItems);
    } catch (error) {
      res.status(500).json({ message: "Error fetching cart", error });
    }
  },
  getAllCart: async (req, res) => {
    try {
      const Cart = CartModel();
      const CartItems = await Cart.find();
      res.status(200).json(CartItems);
    } catch (error) {
      res.status(500).json({ message: "Error fetching cart", error });
    }
  },
  updateCartItem: async (req, res) => {
    try {
      const { id } = req.params;
      const { quantity } = req.body;

      const Cart = CartModel();
      const updatedItem = await Cart.findByIdAndUpdate(
        id,
        { $set: { quantity } },
        { new: true, upsert: false }
      );

      res.status(200).json({ message: "Cart item updated", cart: updatedItem });
    } catch (error) {
      res.status(500).json({ message: "Error updating cart item", error });
    }
  },
  removeCartItem: async (req, res) => {
    try {
      const Cart = CartModel();
      await Cart.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "Cart item removed" });
    } catch (error) {
      res.status(500).json({ message: "Error removing cart item", error });
    }
  },
  clearCart: async (req, res) => {
    try {
      const { userId } = req.params;

      const Cart = CartModel();
      await Cart.deleteMany({ userId });

      res.status(200).json({ message: "Cart cleared" });
    } catch (error) {
      res.status(500).json({ message: "Error clearing cart", error });
    }
  },
  getProductByMongoDBID: async (req, res) => {
    try {
      const { id } = req.params;

      const Cart = CartModel();
      const product = await Cart.findById(id);

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ message: "Error fetching product", error });
    }
  },
  getCartByUserID: async (req, res) => {
    try {
      const { userId } = req.params;
      const Cart = CartModel();
      const CartItems = await Cart.find({ userId });
      res.json(CartItems);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = CartController;
