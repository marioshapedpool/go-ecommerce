import * as Yup from "yup";

const checkoutValidationSchema = Yup.object().shape({
  fullName: Yup.string()
    .required("El nombre completo es requerido")
    .min(3, "El nombre debe tener al menos 3 caracteres"),
  email: Yup.string()
    .email("Correo electrónico inválido")
    .required("El correo electrónico es requerido"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Solo números son válidos")
    .min(10, "El teléfono debe tener al menos 10 dígitos")
    .required("El teléfono es requerido"),
  street: Yup.string().required("La calle es requerida"),
  number: Yup.string().required("El número exterior/interior es requerido"),
  neighborhood: Yup.string().required("La colonia es requerida"),
  city: Yup.string().required("La ciudad es requerida"),
  state: Yup.string().required("El estado es requerido"),
  postalCode: Yup.string()
    .matches(/^\d{5}(?:[-\s]\d{4})?$/, "Código postal inválido") // Pattern for Mexico
    .required("El código postal es requerido"),
  country: Yup.string().required("El país es requerido"),
});

export default checkoutValidationSchema;
