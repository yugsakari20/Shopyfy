// const productActions = [
//   { icon: "/Icon/ProductCart.svg", label: "Add To Cart" },
//   { icon: "/Icon/eye.svg", label: "View Product" },
//   { icon: "/Icon/productwishlist.svg", label: "Add To Wishlist" },
// ];

// import WishlistItemsByID from "./wishlist/WishlistItemsByID";

// const isWishlisted = WishlistItemsByID(id)

// const productActions = [
//   { icon: "/Icon/ProductCart.svg", label: "Add To Cart" },
//   { icon: "/Icon/eye.svg", label: "View Product" },
//   isWishlisted
//     ? { icon: <HeartMinus size={24} />, label: "Remove From Wishlist" }
//     : { icon: "/Icon/productwishlist.svg", label: "Add To Wishlist" },
// ];

// export { productActions };

// {productActions.map((action, i) => (
//   <button
//     key={i}
//     className="bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
//     onMouseMove={(e) => handleMouseMove(e, action.label)}
//     onMouseLeave={handleMouseLeave}
//     onClick={() => handleActionClick(action.label)}
//   >
//     {typeof action.icon === "string" ? (
//       <img src={action.icon} alt={action.label} className="size-6" />
//     ) : (
//       action.icon // JSX icon like <HeartMinus />
//     )}
//   </button>
// ))}
