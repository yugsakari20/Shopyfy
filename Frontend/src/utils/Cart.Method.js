import { ApiUrl } from "./BaseUrl";

const CartMethods = {
  CreateCart: async (data) => {
    const request = await fetch(`${ApiUrl.Cart}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const result = await request.json();
    return result;
  },
  GetAllCart: async () => {
    try {
      const request = await fetch(ApiUrl.Cart, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!request.ok) {
        throw new Error("Failed to fetch all carts");
      }

      const response = await request.json();
      return response;
    } catch (error) {
      console.error("Error fetching all carts:", error);
      return [];
    }
  },
  GetCartByMongoID: async () => {
    try {
      const request = await fetch(ApiUrl.Cart, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!request.ok) {
        throw new Error("Failed to fetch all carts");
      }

      const response = await request.json();
      return response;
    } catch (error) {
      console.error("Error fetching all carts:", error);
      return [];
    }
  },
  GetCartByUserID: async (userId) => {
    const request = await fetch(`${ApiUrl.Cart}/${userId}`);
    const response = await request.json()
    return response
  },
  // UpdateCart: async (data, id) => {
  //   const request = await fetch(`${ApiUrl.Cart}/${id}`, {
  //     method: "PATCH",
  //     headers: {
  //       "content-Type": "application/json",
  //     },
  //     body: JSON.stringify(data),
  //   });
  //   const result = await request.json();
  //   return result;
  // },
  // UpdateCart: async (data, id) => {
  //   try {
  //     const request = await fetch(`${ApiUrl.Cart}/${id}`, {
  //       method: "PATCH",
  //       headers: {
  //         "Content-Type": "application/json", // fixed casing
  //       },
  //       body: JSON.stringify(data),
  //     });

  //     const text = await request.text(); // get raw response

  //     try {
  //       return JSON.parse(text); // try to parse as JSON
  //     } catch (err) {
  //       console.error(
  //         "UpdateCart: Server did not return JSON. Raw response:",
  //         text , err
  //       );
  //       throw new Error("Invalid JSON response from server");
  //     }
  //   } catch (err) {
  //     console.error("UpdateCart Error:", err);
  //     return { success: false, message: err.message };
  //   }
  // },
  UpdateCart: async (data, id) => {
    try {
      const request = await fetch(`${ApiUrl.Cart}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const text = await request.text();

      if (!request.ok) {
        console.error(
          `UpdateCart Error: ${request.status} ${request.statusText}`
        );
        console.error("Raw server response:", text);
        return {
          success: false,
          message: `HTTP ${request.status} - ${request.statusText}`,
        };
      }

      try {
        return JSON.parse(text);
      } catch (err) {
        console.error(
          "UpdateCart: Invalid JSON from server. Raw response:",
          text,
          err
        );
        return { success: false, message: "Invalid JSON response from server" };
      }
    } catch (err) {
      console.error("UpdateCart Fetch Error:", err);
      return { success: false, message: err.message };
    }
  },

  DeleteCart: async (id) => {

    const request = await fetch(`${ApiUrl.Cart}/${id}`, {
      method: "DELETE",
    });
    return request.json();
  },
  ClearCart: async (userId) => {
    console.log("Deleting all cart items for userId:", userId);
    const request = await fetch(`${ApiUrl.Cart}/${userId}`, {
      method: "DELETE",
    });
    return request.json();
  },
};
export default CartMethods;
