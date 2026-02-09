const WishlistModel = require("../models/Wishlist.model");

const WishlistController = {
  addToWishlist: async (req, res) => {
    try {
      console.log("Incoming body: Wishlist", req.body);
      const UpdatedItem = {
        ...req.body,
      };
      const Wishlist = WishlistModel();
      const newWishlisttItem = await Wishlist.create(UpdatedItem);
      return res.status(201).json({
        success: true,
        message: "Item added to Wishlist",
        cart: newWishlisttItem,
      });
    } catch (error) {
      console.error("Error in addToWishlist:", error);
      return res.status(500).json({
        success: false,
        message: "Error adding to Wishlist (backend)",
        error,
      });
    }
  },
  getWishlist: async (req, res) => {
    try {
      const { userId } = req.params;
      const WishlistModels = WishlistModel();
      const wishlist = await WishlistModels.find({ userId });
      res.json(wishlist);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  getAllWishlist: async (req, res) => {
    try {
      const Wishlist = WishlistModel();
      const CartItems = await Wishlist.find();
      res.status(200).json(CartItems);
    } catch (error) {
      res.status(500).json({ message: "Error fetching Wishlist", error });
    }
  },
  updateWishlistItem: async (req, res) => {
    try {
      const { cartItemId } = req.params;
      const { quantity } = req.body;

      const updatedItem = await WishlistModel.findByIdAndUpdate(
        cartItemId,
        { quantity },
        { new: true }
      );

      res.status(200).json({ message: "Cart item updated", cart: updatedItem });
    } catch (error) {
      res.status(500).json({ message: "Error updating cart item", error });
    }
  },
  removeWishlistItem: async (req, res) => {
    try {
      const Wishlist = WishlistModel();
      await Wishlist.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "Wishlist item removed" });
    } catch (error) {
      res.status(500).json({ message: "Error removing Wishlist item", error });
    }
  },
  clearWishlist: async (req, res) => {
    try {
      const { userId } = req.params;

      await WishlistModel.deleteMany({ userId });

      res.status(200).json({ message: "Cart cleared" });
    } catch (error) {
      res.status(500).json({ message: "Error clearing cart", error });
    }
  },
};

module.exports = WishlistController;
