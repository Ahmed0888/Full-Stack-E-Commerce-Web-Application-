import { apiRequest } from "./APIService";

const getAuthHeader = () => {
  const token = localStorage.getItem("userToken");
  return token ? { "Authorization": `Bearer ${token}` } : {};
};

export async function placeOrder(orderData) {
  try {
    const data = await apiRequest(`/api/order/place`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify(orderData),
    });
    return data;
  } catch (error) {
    console.error("Place order failed:", error.message);
    throw error;
  }
}

export async function getAllOrders() {
  try {
    const data = await apiRequest(`/api/order/all`, {
      method: "GET",
      headers: { ...getAuthHeader() },
    });
    return data.orders;
  } catch (error) {
    console.error("Get orders failed:", error.message);
    throw error;
  }
}

export async function getMyOrders() {
  try {
    const data = await apiRequest(`/api/order/my`, {
      method: "GET",
      headers: { ...getAuthHeader() },
    });
    return data.orders;
  } catch (error) {
    console.error("Get my orders failed:", error.message);
    throw error;
  }
}

export async function getAllUsers() {
  try {
    const data = await apiRequest(`/api/auth/users`, {
      method: "GET",
      headers: { ...getAuthHeader() },
    });
    return data.users;
  } catch (error) {
    console.error("Get users failed:", error.message);
    throw error;
  }
}

export async function updateOrderStatus(id, status) {
  try {
    const data = await apiRequest(`/api/order/updateStatus/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify({ status }),
    });
    return data;
  } catch (error) {
    console.error("Update status failed:", error.message);
    throw error;
  }
}
