import { useState } from "react";
import { createOrder } from "../../api/orders";
import DeliveryForm from "./DeliveryForm";
import QuickResume from "./QuickResume";

export default function CheckoutRoute() {
  const [isLoading, setIsLoading] = useState(false);

  // Estado para manejar los datos del formulario
  const [orderData, setOrderData] = useState({
    email: "",
    phone_number: 0,
    shipping_address: {
      fullName: "",
      email: "",
      phone: "",
      addressLine1: "",
      addressLine2: "",
      neighborhood: "",
      city: "",
      state: "",
      zipCode: "",
      country: "México",
    },
    payment_method: "Mercado Pago",
    Items: [],
  });

  // Función para actualizar los datos del formulario
  const updateOrderData = (newData) => {
    setOrderData((prev) => ({ ...prev, ...newData }));
  };

  // Función para manejar el envío del formulario
  async function handleFormSubmit(formData) {
    try {
      setIsLoading(true);

      // Crear la orden con todos los datos del formulario
      const res = await createOrder(formData);

      // Si el backend devuelve el init_point, redirigir directamente
      if (res?.init_point) {
        window.location.href = res.init_point;
      } else {
        alert("Tu pedido fue recibido. Te enviaremos los datos de pago.");
      }
    } catch (err) {
      console.error("Error creating order", err);
      alert("Hubo un error al procesar tu pedido. Intenta nuevamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid md:grid-cols-5 grid-cols-1 gap-4 px-4 py-6">
      <div className="col-span-3">
        <DeliveryForm
          onFormSubmit={handleFormSubmit}
          orderData={orderData}
          updateOrderData={updateOrderData}
          isLoading={isLoading}
        />
      </div>
      <div className="col-span-2">
        <QuickResume orderData={orderData} />
      </div>
    </div>
  );
}
