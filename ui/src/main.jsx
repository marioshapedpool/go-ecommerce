import "./index.css";

import App from "./App.jsx";
import { StrictMode } from "react";
import { Routes, Route, BrowserRouter } from "react-router";
import { createRoot } from "react-dom/client";

import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";

import AuthLayout from "./components/layouts/AuthLayout.jsx";
import HeaderLayout from "./components/layouts/HeaderLayout.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import ProfileComponent from "./components/profile/ProfileComponent.jsx";
import Checkout from "./components/checkout/Checkout.jsx";
import Unauthorized from "./components/routes/Unauthorized.jsx";
import ProtectedRoute from "./components/routes/ProtectedRoute.jsx";
import Unknownroute from "./components/layouts/UnknownRoute.jsx";
import ProductSlug from "./components/routes/ProductSlug..jsx";
import SearchLayout from "./components/layouts/SearchLayout.jsx";
import FragranceResults from "./components/fragrance/FragranceResults.jsx";
import ManageOrders from "./components/admin/ManageOrders.jsx";
import ManageFragrances from "./components/admin/ManageFragrances.jsx";
import ResetPassword from "./components/ResetPassword.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="*" element={<Unknownroute />} />
        <Route element={<HeaderLayout />}>
          <Route index element={<App />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route element={<SearchLayout />}>
            <Route path="/products" element={<FragranceResults />} />
          </Route>
          <Route path="/product/:slug" element={<ProductSlug />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route element={<ProtectedRoute roles={["user"]} />}>
            <Route path="order" element={<Checkout />} />
            <Route path="profile" element={<ProfileComponent />} />
          </Route>
          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route path="admin/orders" element={<ManageOrders />} />
            <Route path="admin/fragrances" element={<ManageFragrances />} />
          </Route>
        </Route>
        <Route path="unauthorized" element={<Unauthorized />} />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);
