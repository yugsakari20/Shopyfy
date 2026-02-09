import Cookies from "js-cookie";
import WishlistMethods from "../../utils/Wishlist.Method";

async function fetchWishlistItems() {
  try {
    const cookieValue = Cookies.get("user");
    if (!cookieValue) return [];

    const parsedUser = JSON.parse(cookieValue);
    const userId = parsedUser.uid;
    const WishlistProduct = await WishlistMethods.GetWishlistByUserID(userId);
    return WishlistProduct;
  } catch (error) {
    console.error("Error fetching Wishlist:", error);
    return [];
  }
}

export default fetchWishlistItems;
