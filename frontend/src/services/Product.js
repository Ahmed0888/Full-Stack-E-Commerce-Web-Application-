import { apiRequest } from "./APIService";

const getAuthHeader = () => {
  const token = localStorage.getItem("userToken");
  return token ? { "Authorization": `Bearer ${token}` } : {};
};

export async function getProducts() {
  try {
    const data = await apiRequest(`/api/product/getProduct`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    return data.products;
  } catch (error) {
    console.error("Get products failed:", error.message);
    throw error;
  }
}

export async function addProduct(productData) {
  try {
    const data = await apiRequest(`/api/product/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(productData),
    });
    return data;
  } catch (error) {
    console.error("Add product failed:", error.message);
    throw error;
  }
}

export async function updateProduct(id, productData) {
  try {
    const data = await apiRequest(`/api/product/updateProduct?id=${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(productData),
    });
    return data;
  } catch (error) {
    console.error("Update product failed:", error.message);
    throw error;
  }
}

export async function deleteProduct(id) {
  try {
    const data = await apiRequest(`/api/product/deleteProduct?id=${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
    });
    return data;
  } catch (error) {
    console.error("Delete product failed:", error.message);
    throw error;
  }
}
