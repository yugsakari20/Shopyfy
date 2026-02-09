import ProductMethod from "../../utils/Products.Methods";

export const fetchProductData = async () => {
  const products = await ProductMethod.GetAllProduct();
  return products;
};
