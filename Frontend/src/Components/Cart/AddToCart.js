import CartMethods from "../../utils/Cart.Method";
import CheckLogin from "../../utils/CheckLogin";
import fetchCartItems from "./CartItems";
import toast from "react-hot-toast";

const AddToCart = async (product, navigate) => {
  try {
    let action = "Cart"
    let user = CheckLogin(navigate , action);

    if (!user) {
      toast.error("You must be logged in to add to cart")
      // alert("You must be logged in to add to cart");
      return;
    }

    const cartData = {
      userId: user.uid,
      productId: product.productId,
      name: product.name,
      category: product.category,
      image: product.image,
      price: product.price,
      oldPrice: product.oldPrice,
      description: product.description,
      sale: product.sale,
      stock: product.stock,
      rating: product.rating,
      reviewsCount: product.reviewsCount,
      gallery: product.gallery,
      quantity: 1,
    };

    let CartItems = await fetchCartItems();

    const existingItem = CartItems.find(
      (item) => item.productId === cartData.productId
    );

    if (existingItem) {
      const updatedData = {
        quantity: existingItem.quantity + 1,
      };
      const res = await CartMethods.UpdateCart(updatedData, existingItem._id);
      if (res.cart) {
        toast.success("Product quantity Increase in cart!")
        // alert("Product quantity Increase in cart!");
      } else {
        toast.error("Failed to add to cart: " + (res.message || "Unknown error"))
        // alert("Failed to add to cart: " + (res.message || "Unknown error"));
      }
    } else {
      const res = await CartMethods.CreateCart(cartData);
      if (res.cart) {
        toast.success("Product added to cart!")
        // alert("Product added to cart!");
      } else {
        toast.error("Failed to add to cart: " + (res.message || "Unknown error"))
        // alert("Failed to add to cart: " + (res.message || "Unknown error"));
      }
    }
  } catch (err) {
    toast.error("Error adding to cart: " + err.message)
    // alert("Error adding to cart: " + err.message);
  }
};

export default AddToCart;