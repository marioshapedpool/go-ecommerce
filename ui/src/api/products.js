import axios from "axios";

const getProductBySlug = async (slug) => {
  try {
    const response = await axios.get(`/api/v1/fragrances/${slug}`);
    return response;
  } catch (error) {
    console.error("Error", error);
    throw error;
  }
};

const searchProducts = async (query) => {
  try {
    const response = await axios.get(`/api/v1/fragrances/search?${query}`);
    return response.data;
  } catch (error) {
    console.error("Error searching products:", error);
    throw error;
  }
};

const getFullProdcuts = async () => {
  try {
    const response = await axios.get(`/api/v1/fragrances/full`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error("Error searching products:", error);
    throw error;
  }
};

const toggleFavorite = async (fragrance_id) => {
  try {
    const response = await axios.post(
      `/api/v1/toggle-favorite`,
      { fragrance_id },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error adding to favorite:", error);
    throw error;
  }
};

const isFavorite = async (fragrance_id) => {
  try {
    const response = await axios.get(`/api/v1/is-favorite/${fragrance_id}`);
    return response.data;
  } catch (error) {
    console.error("Error checking if it is favorite:", error);
    throw error;
  }
};

const getBrands = async () => {
  try {
    const response = await axios.get("/api/v1/brands");
    return response.data;
  } catch (error) {
    console.error("error getting brands", error);
    throw error;
  }
};

export {
  getProductBySlug,
  searchProducts,
  getBrands,
  getFullProdcuts,
  toggleFavorite,
  isFavorite,
};
