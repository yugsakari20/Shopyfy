import CartMethods from "../../utils/Cart.Method";
import Cookies from "js-cookie";

async function fetchCartItems() {
  try {
    const cookieValue = Cookies.get("user");
    if (!cookieValue) return [];

    const parsedUser = JSON.parse(cookieValue);
    const userId = parsedUser.uid;
    const cartItems = await CartMethods.GetAllCart();
    const CartProduct = cartItems.filter(
      (product) => product.userId === userId
    );
    return CartProduct;
  } catch (error) {
    console.error("Error fetching cart:", error);
    return [];
  }
}

export default fetchCartItems;
