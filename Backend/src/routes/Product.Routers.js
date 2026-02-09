const { Router } = require("express");
const ProductController = require("../controllers/Products.controllers");

const ProductRouter = Router();

ProductRouter.post("/", ProductController.addProduct);
ProductRouter.get("/", ProductController.getAllProducts);
ProductRouter.get("/", ProductController.fetchProducts);
ProductRouter.patch("/:id", ProductController.updateProductItem)
ProductRouter.get("/:productId", ProductController.getProduct);

module.exports = ProductRouter;
