import CartMethods from "../../utils/Cart.Method";
import fetchCartItems from "./CartItems";

const handleCartRemove = async (id) => {
  const cartProducts = await fetchCartItems()

  const DeleteProduct = cartProducts.find((product) => product._id == id)
  await CartMethods.DeleteCart(DeleteProduct._id)
}

export default handleCartRemove