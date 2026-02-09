import toast from "react-hot-toast";
import CheckLogin from "../../utils/CheckLogin";
import WishlistMethods from "../../utils/Wishlist.Method";
import fetchWishlistItems from "./WishlistItems";

const AddToWishlist = async (product, navigate) => {
  try {
    let action = "Wishlist"
    let user = CheckLogin(navigate, action);

    console.log(product);
    let WishlistProduct = await fetchWishlistItems()

    let IsExist = WishlistProduct.find((item) => item.productId == product.productId)
    console.log("WishlistProduct", IsExist);
    if (IsExist) {
      toast.error(`Your Product Is Already In WishList .....`)
      return
    }

    const WishlistData = {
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

    const res = await WishlistMethods.CreateWishlist(WishlistData);
    if (res) {
      toast.success("Product added to Wishlist!");
    } else {
      toast.error("Failed to add to Wishlist: " + (res.message || "Unknown error"));
    }
  } catch (err) {
    toast.error("Error adding to Wishlist: fe " + err.message);
  }
};

export default AddToWishlist;
