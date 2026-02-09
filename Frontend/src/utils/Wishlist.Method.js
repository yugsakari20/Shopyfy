import { ApiUrl } from "./BaseUrl";

const WishlistMethods = {
  CreateWishlist: async (data) => {
    const request = await fetch(`${ApiUrl.wishlist}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    let result = await request.json();
    return result;
  },
  GetAllWishlist: async () => {
    const request = await fetch(ApiUrl.wishlist, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!request.ok) {
      throw new Error("Failed to fetch all Wishlist");
    }

    const response = await request.json();
    return response;
  },
  UpdateWishlist: async (data, id) => {
    await fetch(`${ApiUrl.wishlist}/${id}`, {
      method: "PATCH",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  },
  DeleteWishlist: async (id) => {
    const request = await fetch(`${ApiUrl.wishlist}/${id}`, {
      method: "DELETE",
    });
    return request.json();
  },
  ClearWishlist: async (userId) => {
    const request = await fetch(`${ApiUrl.wishlist}/${userId}`, {
      method: "DELETE",
    });
    return request.json();
  },
  GetWishlistByUserID: async (userId) => {
    const request = await fetch(`${ApiUrl.wishlist}/${userId}`);
    const response = await request.json();
    return response;
  },
};
export default WishlistMethods;
