import axiosClient from "../api/axiosClient";

export const getProducts = () => axiosClient.get("/products");
export const updateProduct = (id, data) => axiosClient.put(`/products/${id}`, data);
export const deleteProduct = (id) => axiosClient.delete(`/products/${id}`);
export const createProduct = (data) => axiosClient.post("/products", data);

const productServices = {
  getProducts,
  updateProduct,
  deleteProduct,
  createProduct,
};

export default productServices;