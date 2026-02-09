// const CreateOrder = async (products, total, navigate) => {
//   console.log("products Order", products);
//   console.log("total Order", total);

//   try {
//     let user = CheckLogin(navigate);

//     if (!user) {
//       alert("You must be logged in to add to cart");
//       return;
//     }

//     const cartData = {
//       userId: user.uid,
//       productId: product.productId,
//       name: product.name,
//       category: product.category,
//       image: product.image,
//       price: product.price,
//       oldPrice: product.oldPrice,
//       description: product.description,
//       sale: product.sale,
//       stock: product.stock,
//       rating: product.rating,
//       reviewsCount: product.reviewsCount,
//       gallery: product.gallery,
//       quantity: 1,
//     };

//     let CartItems = await fetchCartItems();

//     const existingItem = CartItems.find(
//       (item) => item.productId === cartData.productId
//     );

//     if (existingItem) {
//       const updatedData = {
//         quantity: existingItem.quantity + 1,
//       };
//       const res = await CartMethods.UpdateCart(updatedData, existingItem._id);
//       if (res.cart) {
//         alert("Product quantity Increase in cart!");
//       } else {
//         alert("Failed to add to cart: " + (res.message || "Unknown error"));
//       }
//     } else {
//       const res = await CartMethods.CreateCart(cartData);
//       if (res.cart) {
//         alert("Product added to cart!");
//       } else {
//         alert("Failed to add to cart: " + (res.message || "Unknown error"));
//       }
//     }
//   } catch (err) {
//     alert("Error adding to cart: " + err.message);
//   }
// };

// export default CreateOrder;
