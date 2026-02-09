import { ApiUrlProducts } from "./BAseurl";
import axios from 'axios'

const ProductMethods = {
  CreateProduct: async (data) => {
    const request = await fetch(`${ApiUrlProducts.Product}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const result = await request.json();
    return result;
  },
  GetAllProduct: async () => {
    try {
      const request = await fetch(ApiUrlProducts.Product, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!request.ok) {
        throw new Error("Failed to fetch all Product");
      }

      const response = await request.json();
      return response;
    } catch (error) {
      console.error("Error fetching all Product:", error);
      return [];
    }
  },
  FetchProducts: async () => {
    try {
      const request = await fetch(`${ApiUrlProducts.Product}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = await request.json();
      return result;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  },
  GetProductByUserID: async (userId) => {
    const request = await fetch(`${ApiUrlProducts.Product}/${userId}`);
    return request.json();
  },
  UpdateProduct: async (id, data) => {
    console.log(id);
    let res = await axios.patch(`${ApiUrlProducts.Product}/${id}`, data)
    return res.data
  },
  DeleteProduct: async (id) => {

    const request = await fetch(`${ApiUrlProducts.Product}/${id}`, {
      method: "DELETE",
    });
    return request.json();
  },
  ClearProduct: async (userId) => {
    const request = await fetch(`${ApiUrlProducts.Product}/${userId}`, {
      method: "DELETE",
    });
    return request.json();
  },
};
export default ProductMethods;
