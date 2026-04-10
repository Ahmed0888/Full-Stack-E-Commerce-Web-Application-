// src/services/auth.js
import { apiRequest } from "./APIService";


/**
 * Handles user login.
 * @param {string} email The user's email.
 * @param {string} password The user's password.
 * @param {string} firstName The user's email.
 * @param {string} lastName The user's password.
 * @returns {Promise<object|null>} User data and token on success, null on failure.
 */
export async function login({ email, password}) {
  try {
    const data = await apiRequest(`/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ email, password }),
      
    });
    console.log(data, "line 21");
    if (data && data.data && data.data.token) {
      localStorage.setItem("userToken", data.data.token);
      // Decode token to get role
      const payload = JSON.parse(atob(data.data.token.split('.')[1]));
      localStorage.setItem("userRole", payload.role);
      localStorage.setItem("userId", payload.id);
    }
    return data;
  } catch (error) {
    console.error("Login failed:", error.message);
    // Specific error handling for login can go here
    throw error;
  }
}
