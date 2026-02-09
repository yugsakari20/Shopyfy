const ProductModel = require("../models/Product.model");

const ProductController = {
  addProduct: async (req, res) => {
    try {
      const UpdatedItem = {
        ...req.body,
      };
      const Product = ProductModel();
      const newProductItem = await Product.create(UpdatedItem);
      return res.status(201).json({
        success: true,
        message: "Item added to Product",
        Product: newProductItem,
      });
    } catch (error) {
      console.error("Error in addProduct:", error);
      return res.status(500).json({
        success: false,
        message: "Error adding to Product (backend)",
        error,
      });
    }
  },
  getProduct: async (req, res) => {
    try {
      const { productId } = req.params;
      const Product = ProductModel();

      const ProductItems = await Product.find({ productId }).populate(
        "productId"
      );

      res.status(200).json(ProductItems);
    } catch (error) {
      res.status(500).json({ message: "Error fetching Product", error });
    }
  },
  getAllProducts: async (req, res) => {
    try {
      const Product = ProductModel();
      const ProductItems = await Product.find();
      res.status(200).json(ProductItems);
    } catch (error) {
      res.status(500).json({ message: "Error fetching Product", error });
    }
  },
  fetchProducts: async (req, res) => {
    try {
      const Product = ProductModel();
      const products = await Product.find().sort({ createdAt: -1 });
      res.status(200).json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  },
  updateProductItem: async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const Product = ProductModel();
      const updatedProduct  = await Product.findByIdAndUpdate(id, { $set: updates }, {
        new: true,
      });

      // res
      //   .status(200)
      //   .json({ message: "Product item updated", cart: updatedItem });

      if (!updatedProduct) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.json(updatedProduct);
    } catch (error) {
      res.status(500).json({ message: "Error updating Product item", error });
    }
  },
  removeProductItem: async (req, res) => {
    try {
      const Product = ProductModel();
      await Product.findByIdAndDelete(req.params.ProductId);
      res.status(200).json({ message: "Product item removed" });
    } catch (error) {
      res.status(500).json({ message: "Error removing Product item", error });
    }
  },
  clearProduct: async (req, res) => {
    try {
      const { ProductId } = req.params;

      const Product = ProductModel();
      await Product.deleteMany({ ProductId });

      res.status(200).json({ message: "Product cleared" });
    } catch (error) {
      res.status(500).json({ message: "Error clearing Product", error });
    }
  },
};

module.exports = ProductController;
