const Router = require("express");
const CartController = require("../controllers/Cart.controllers");

const CartRouter = Router();

CartRouter.post("/", CartController.addToCart);
CartRouter.get("/", CartController.getAllCart);
CartRouter.get("/:userId", CartController.getCart);
CartRouter.patch("/:id", CartController.updateCartItem);
CartRouter.delete("/:id", CartController.removeCartItem);
CartRouter.get("/:id", CartController.getProductByMongoDBID);
CartRouter.delete("/:userId", CartController.clearCart);
CartRouter.get("/:userId", CartController.getCartByUserID);

module.exports = CartRouter;