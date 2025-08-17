import { Field, ErrorMessage } from "formik";

export default function CustomField({
  htmlForLabel,
  textInside,
  typeField,
  nameField,
  idField,
  placeholderField,
  errorName,
  readOnly = false, // Added prop for read-only state
  className = "", // Added prop to allow external class merging
}) {
  return (
    <div>
      <label
        htmlFor={htmlForLabel}
        className="block text-sm font-medium font-body text-gray-700 mb-1" // Updated font size, weight, and margin
      >
        {textInside}
      </label>
      <Field
        type={typeField}
        name={nameField}
        id={idField}
        placeholder={placeholderField}
        readOnly={readOnly}
        className={`block w-full px-4 py-2 border border-gray-300
                    focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm 
                    bg-white text-gray-900 placeholder-gray-400 
                    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white 
                    transition duration-150 ease-in-out
                    ${
                      readOnly ? "bg-gray-50 cursor-not-allowed" : ""
                    } ${className}`}
      />
      <ErrorMessage
        name={errorName}
        component="div"
        className="text-red-600 text-sm mt-1" // Consistent red color
      />
    </div>
  );
}
