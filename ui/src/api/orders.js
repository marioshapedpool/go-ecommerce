import axios from "axios";

const createOrder = async (orderData) => {
  try {
    const response = await axios.post("/api/v1/orders", orderData);
    return response.data;
  } catch (error) {
    console.error("Error creando la orden:", error);
    alert("Hubo un error al crear la orden. Intenta nuevamente.");
  }
};

const getPreference = async (prefData) => {
  try {
    const response = await axios.post("/api/v1/preference", prefData);
    return response.data;
  } catch (error) {
    console.error("Error creando la orden:", error);
    alert("Hubo un error al traer la preferencia. Intenta nuevamente.");
  }
};

const getMyOrders = async () => {
  try {
    const response = await axios.get("/api/v1/my-orders", {
      withCredentials: true,
    });
    return response;
  } catch (error) {
    console.error("Error", error.error);
    alert("Error al cargar tus pedidos");
  }
};

export { createOrder, getMyOrders, getPreference };
