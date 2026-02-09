const Router = require("express");
const WishlistController = require("../controllers/Wishlist.controllers");

const WishlistRouter = Router();

WishlistRouter.post("/", WishlistController.addToWishlist);
WishlistRouter.get("/", WishlistController.getAllWishlist);
WishlistRouter.get("/:userId", WishlistController.getWishlist);
WishlistRouter.delete("/:id", WishlistController.removeWishlistItem);

module.exports = WishlistRouter;
