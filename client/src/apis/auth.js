import axios from "axios"

export default async function authenticateUser(username, password) {
  try {
    const response = await axios.post("/api/auth/login", { username, password });
    return response.data;
  } catch (error) {
    console.error("Authentication error:", error);
    throw error;
  }
}