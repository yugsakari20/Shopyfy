import fetchWishlistItems from "./WishlistItems";

const WishlistItemsByID = async (id) => {
  const AllItems = await fetchWishlistItems();
  const FilteredItem = AllItems.find((item) => {
    return item._id === id;
  });
};

export default WishlistItemsByID;
