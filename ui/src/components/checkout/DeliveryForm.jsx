import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";

import CustomField from "../layouts/Field";
import QuickResume from "./QuickResume";

import { mexicanStates, citiesByState } from "../../constants/cities";
import checkoutValidationSchema from "../../constants/validationsCheckout";
import { createOrder, getPreference } from "../../api/orders";

import { useCartStore } from "../../store/store";

const DeliveryForm = () => {
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const { items: getTotalItems, getTotalPrice } = useCartStore();
  const [orderId, setOrderId] = useState(0);

  const initialValues = {
    fullName: "",
    email: "",
    phone: "",
    street: "",
    number: "",
    addressLine2: "",
    neighborhood: "",
    city: "",
    state: "",
    postalCode: "",
    country: "México",
  };

  useEffect(() => {
    if (selectedState && citiesByState[selectedState]) {
      setCities(citiesByState[selectedState]);
    } else {
      setCities([]);
    }
  }, [selectedState]);

  const handleFormSubmit = async (formData) => {
    console.log("🚀 handleFormSubmit called with:", formData);

    const items = getTotalItems.map((item) => ({
      product_id: item.id,
      title: item.title || "Producto",
      quantity: item.quantity,
      price: item.price || 0,
    }));

    const payload = {
      email: formData.email,
      phone_number: formData.phone,
      shipping_address: {
        street: formData.street || "",
        number: formData.number || "",
        neighborhood: formData.neighborhood,
        city: formData.city,
        state: formData.state,
        postal_code: formData.postalCode,
        country: formData.country,
      },
      payment_method: "Mercado Pago",
      items,
      total_amount: getTotalPrice(),
      updated_at: new Date().toISOString(),
    };

    try {
      setIsLoading(true);
      const res = await createOrder(payload);

      if (!res?.id) {
        alert("No se pudo obtener el ID de la orden.");
        return;
      }

      setOrderId(res.id);
      await handlePreference(formData, items, res.id);
    } catch (err) {
      alert("Hubo un error al procesar tu pedido. Intenta nuevamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreference = async (formData, items, orderId) => {
    const preferencePayload = {
      items: items.map((item) => ({
        id: String(item.product_id),
        title: item.title,
        quantity: item.quantity,
        price: item.price,
      })),
      user_email: formData.email,
      order_id: String(orderId),
    };

    const pref = await getPreference(preferencePayload);

    if (pref?.init_point) {
      window.location.href = pref.init_point;
    } else {
      alert("Tu pedido fue recibido. Te enviaremos los datos de pago.");
    }
  };

  return (
    <div className="grid md:grid-cols-5 grid-cols-1 gap-4 px-4 py-6">
      <div className="col-span-3">
        <div className="bg-white font-body p-8 rounded-xl shadow-lg mb-8 font-sans max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold font-title uppercase text-gray-800 mb-2 tracking-wide">
            Delivery Information
          </h2>
          <p className="text-gray-500 mb-6 text-sm">
            Please provide accurate details for a smooth delivery process.
          </p>
          <div className="bg-gray-200 h-px w-full mb-8"></div>

          <Formik
            initialValues={initialValues}
            validationSchema={checkoutValidationSchema}
            onSubmit={handleFormSubmit}
          >
            {({ isSubmitting, setFieldValue, values, errors, touched }) => {
              // Debug: Log form state

              return (
                <Form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <CustomField
                    htmlForLabel="fullName"
                    textInside="Full Name"
                    typeField="text"
                    nameField="fullName"
                    idField="fullName"
                    placeholderField="John Doe"
                    errorName="fullName"
                    className="md:col-span-2"
                  />
                  <CustomField
                    htmlForLabel="email"
                    textInside="Email Address"
                    typeField="email"
                    nameField="email"
                    idField="email"
                    placeholderField="john@example.com"
                    errorName="email"
                  />
                  <CustomField
                    htmlForLabel="phone"
                    textInside="Phone Number"
                    typeField="tel"
                    nameField="phone"
                    idField="phone"
                    placeholderField="+52 55 1234 5678"
                    errorName="phone"
                  />

                  <div className="md:col-span-2 bg-gray-100 h-px w-full my-4"></div>

                  <CustomField
                    htmlForLabel="street"
                    textInside="Street"
                    typeField="text"
                    nameField="street"
                    idField="street"
                    placeholderField="Av. Juárez"
                    errorName="street"
                  />
                  <CustomField
                    htmlForLabel="number"
                    textInside="Number"
                    typeField="text"
                    nameField="number"
                    idField="number"
                    placeholderField="123"
                    errorName="number"
                  />
                  <CustomField
                    htmlForLabel="addressLine2"
                    textInside="Address Line 2 (Optional)"
                    typeField="text"
                    nameField="addressLine2"
                    idField="addressLine2"
                    placeholderField="Apartment, suite, etc."
                    errorName="addressLine2"
                    className="md:col-span-2"
                  />
                  <CustomField
                    htmlForLabel="neighborhood"
                    textInside="Neighborhood"
                    typeField="text"
                    nameField="neighborhood"
                    idField="neighborhood"
                    placeholderField="Colonia Roma"
                    errorName="neighborhood"
                  />
                  <CustomField
                    htmlForLabel="postalCode"
                    textInside="Postal Code"
                    typeField="text"
                    nameField="postalCode"
                    idField="postalCode"
                    placeholderField="01234"
                    errorName="postalCode"
                  />

                  <div className="col-span-full grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
                    <CustomField
                      htmlForLabel="country"
                      textInside="Country"
                      typeField="text"
                      nameField="country"
                      idField="country"
                      placeholderField="México"
                      errorName="country"
                      readOnly
                      className="bg-gray-100 cursor-not-allowed"
                    />

                    <div>
                      <label
                        htmlFor="state"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        State
                      </label>
                      <Field
                        as="select"
                        name="state"
                        id="state"
                        className="block w-full px-4 py-2 border rounded-md shadow-sm"
                        onChange={(e) => {
                          const value = e.target.value;
                          setFieldValue("state", value);
                          setSelectedState(value);
                          setFieldValue("city", "");
                        }}
                        value={values.state}
                      >
                        <option value="">Select a state</option>
                        {mexicanStates.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </Field>
                      <ErrorMessage
                        name="state"
                        component="div"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="city"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        City
                      </label>
                      <Field
                        as="select"
                        name="city"
                        id="city"
                        className="block w-full px-4 py-2 border rounded-md shadow-sm"
                        disabled={!selectedState}
                        value={values.city}
                      >
                        <option value="">Select a city</option>
                        {cities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </Field>
                      <ErrorMessage
                        name="city"
                        component="div"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2 mt-8">
                    <button
                      type="submit"
                      disabled={isSubmitting || isLoading}
                      className="w-full bg-gray-800 text-white py-3 px-6 rounded-lg font-semibold text-lg hover:bg-gray-900 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                    >
                      {isLoading ? "Processing Order..." : "Complete Order"}
                    </button>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>

      <div className="col-span-2">
        <QuickResume orderData={orderData} />
      </div>
    </div>
  );
};

export default DeliveryForm;
