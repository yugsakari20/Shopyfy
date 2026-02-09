import WishlistMethods from "../../utils/Wishlist.Method";
import fetchWishlistItems from "./WishlistItems";

const handleWishlistRemove = async (id) => {
  const WishlistProducts = await fetchWishlistItems();

  const DeleteProduct = WishlistProducts.find((product) => product._id == id);

  await WishlistMethods.DeleteWishlist(DeleteProduct._id);
};

export default handleWishlistRemove;
