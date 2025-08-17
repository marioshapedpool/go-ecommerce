import axios from "axios";

const getAllOrders = async () => {
  try {
    const response = await axios.get("/api/v1/orders");
    return response.data;
  } catch (error) {
    console.error("Error whole getting all orders:", error);
    alert("There is an error, try later or call support.");
  }
};

const updateFragrance = async (id, newData) => {
  try {
    const response = await axios.put(`/api/v1/fragrances/${id}`, newData);
    return response.data;
  } catch (error) {
    console.error("Error creando la orden:", error);
    alert("There is an error, call support");
  }
};

const createFragrance = async (frData) => {
  try {
    const response = await axios.post("/api/v1/fragrances", frData);
    return response.data;
  } catch (error) {
    console.error("Error creating product:", error);
    alert("There is an error, call support.");
  }
};

const deleteFragrance = async (frData) => {
  try {
    const response = await axios.delete("/api/v1/fragrances", frData);
    return response.data;
  } catch (error) {
    console.error("Error creating product:", error);
    alert("There is an error, call support.");
  }
};

const createDiscount = async (frData) => {
  try {
    // with id, and modify the discount field only ?
    const response = await axios.post("/api/v1/discount", frData);
    return response.data;
  } catch (error) {
    console.error("Error creating product:", error);
    alert("There is an error, call support.");
  }
};

export {
  getAllOrders,
  updateFragrance,
  createFragrance,
  deleteFragrance,
  createDiscount,
};
