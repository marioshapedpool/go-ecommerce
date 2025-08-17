import axios from "axios";

const fetchUser = async () => {
  try {
    const res = await axios.get(`/api/v1/user`, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.error("Error en la la request:", error);
  }
};

const postRecommendation = async (prompt) => {
  try {
    const res = await axios.post("/api/v1/recommendation", {
      prompt: prompt,
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.error("Error en la la prompt request:", error);
    alert("Hubo un error al enviar el prompt. Intenta nuevamente.");
  }
};

const loginUser = async (email, password) => {
  try {
    const res = axios.post(
      "/api/v1/auth/login",
      { email, password },
      { withCredentials: true }
    );
    return res;
  } catch (error) {
    console.error("Error en el login:", error);
  }
};

const logoutUser = async () => {
  try {
    const res = axios.post("/api/v1/auth/logout");
    return res;
  } catch (error) {
    console.error("Error on logout", error);
  }
};

const forgotPassword = async (email) => {
  try {
    const res = axios.post(
      "/api/v1/auth/forgot-password",
      { email },
      { withCredentials: true }
    );
    return res;
  } catch (error) {
    console.error("Error en recuperar contraseña:", error);
  }
};
const resetPassword = async (password, token) => {
  try {
    const res = await axios.post(`/api/v1/auth/reset-password?token=${token}`, {
      newPassword: password,
    });
    return res;
  } catch (error) {
    console.error("Error en restaurar contraseña:", error);
    throw error;
  }
};

export {
  fetchUser,
  postRecommendation,
  loginUser,
  forgotPassword,
  resetPassword,
  logoutUser,
};
