import { useState } from "react";
import { createFragrance } from "../../api/admin";

export default function CreateFragranceForm({ onFragranceCreated }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    brand: "",
    price: 0,
    stock: 40,
    family: "",
    photos: [],
    rating: 0,
    gender: "",
    slug: "",
    discount: 0,
  });

  const handleInputChange = (index, value) => {
    const updatedPhotos = [...form.photos];
    updatedPhotos[index] = value;

    if (
      index === form.photos.length - 1 &&
      value.trim() !== "" &&
      form.photos.length < 3
    ) {
      updatedPhotos.push(""); // Agregar un nuevo input vacío
    }

    setForm({ ...form, photos: updatedPhotos });
  };

  const handleInputPaste = (index, e) => {
    const pasted = e.clipboardData.getData("text").trim();

    if (
      index === form.photos.length - 1 &&
      pasted !== "" &&
      form.photos.length < 3
    ) {
      setTimeout(() => {
        setForm((prev) => ({
          ...prev,
          photos: [...prev.photos, ""],
        }));
      }, 0);
    }
  };

  const removeLastInput = () => {
    if (form.photos.length > 1) {
      setForm({
        ...form,
        photos: form.photos.slice(0, -1),
      });
    }
  };

  const getVisibleInputs = () => {
    const nonEmptyPhotos = form.photos.filter(
      (photo, index) => photo.trim() !== "" || index === form.photos.length - 1
    );

    return nonEmptyPhotos.length === 0 ? [""] : nonEmptyPhotos;
  };

  const handleCreate = async () => {
    try {
      await createFragrance(form);
      onFragranceCreated();
      setOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (!open)
    return (
      <button
        className="bg-green-600 text-white px-4 py-2 font-body"
        onClick={() => setOpen(true)}
      >
        + Create Fragrance
      </button>
    );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Nueva Fragancia</h2>
        <input
          placeholder="Nombre"
          className="w-full border px-3 py-2 rounded mb-4"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Brand"
          className="w-full border px-3 py-2 rounded mb-4"
          onChange={(e) => setForm({ ...form, brand: e.target.value })}
        />
        <input
          type="number"
          placeholder="Precio"
          className="w-full border px-3 py-2 rounded mb-4"
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
        />
        <input
          type="number"
          placeholder="Stock"
          className="w-full border px-3 py-2 rounded mb-4"
          onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
        />
        <input
          placeholder="Family"
          className="w-full border px-3 py-2 rounded mb-4"
          onChange={(e) => setForm({ ...form, family: e.target.value })}
        />
        <label className="block font-medium mb-1">Fotos (1 a 3 links)</label>

        {getVisibleInputs().map((photo, index) => (
          <input
            key={`photo-${index}`}
            type="url"
            value={photo}
            placeholder={`Link de foto ${index + 1}`}
            className="w-full border px-3 py-2 rounded mb-2"
            onChange={(e) => handleInputChange(index, e.target.value)}
            onPaste={(e) => handleInputPaste(index, e)}
          />
        ))}

        {/* Botón para eliminar última imagen */}
        {form.photos.filter((p) => p.trim() !== "").length > 0 && (
          <button
            className="text-red-600 hover:underline text-sm mb-4"
            onClick={removeLastInput}
            type="button"
          >
            Eliminar último link
          </button>
        )}

        {/* Para debug - puedes quitar esto */}
        <div className="mt-4 p-2 bg-gray-100 rounded text-xs">
          <strong>Estado actual:</strong>
          <pre>
            {JSON.stringify(
              form.photos.filter((p) => p.trim() !== ""),
              null,
              2
            )}
          </pre>
        </div>

        <input
          type="number"
          placeholder="Rating"
          className="w-full border px-3 py-2 rounded mb-4"
          onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
        />
        <input
          placeholder="Gender"
          className="w-full border px-3 py-2 rounded mb-4"
          onChange={(e) => setForm({ ...form, gender: e.target.value })}
        />
        <input
          placeholder="Slug"
          className="w-full border px-3 py-2 rounded mb-4"
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
        />

        <input
          type="number"
          placeholder="Descuento (%)"
          className="w-full border px-3 py-2 rounded mb-4"
          onChange={(e) =>
            setForm({ ...form, discount: Number(e.target.value) })
          }
        />

        <div className="flex justify-between mt-6">
          <button
            onClick={handleCreate}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Crear
          </button>
          <button
            onClick={() => setOpen(false)}
            className="bg-gray-300 text-black px-4 py-2 rounded"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
