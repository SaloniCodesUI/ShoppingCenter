import axios from "axios";

const API_BASE_URL = "https://fakestoreapi.com/"; // Replace with your actual API base URL

export const fetchShops = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/shops`);
    return response.data;
  } catch (error) {
    console.error("Error fetching shops:", error);
    throw error;
  }
};

export const fetchShopDetails = async (shopId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/shops/${shopId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching details for shop ${shopId}:`, error);
    throw error;
  }
};
