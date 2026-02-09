// import { ApiUrl } from "./BaseUrl";

import { ApiUrl } from "./BaseUrl";

// const ProductMethod = {
//   GetAllProduct: async () => {
//     try {
//       const request = await fetch(ApiUrl.product, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });

//       if (!request.ok) {
//         throw new Error("Failed to fetch all Product");
//       }

//       const response = await request.json();
//       return response;
//     } catch (error) {
//       console.error("Error fetching all Product:", error);
//       return [];
//     }
//   },
// };

// export default ProductMethod;



// import { ApiUrl } from "./BaseUrl";

const ProductMethod = {
  GetAllProduct: async () => {
    try {
      const request = await fetch(ApiUrl.product, {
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
};

export default ProductMethod;
