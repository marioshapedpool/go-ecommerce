import { useState } from "react";
import { deleteFragrance, updateFragrance } from "../../api/admin";

export default function FragranceActionsModal({
  fragrance,
  onClose,
  onUpdated,
}) {
  const [form, setForm] = useState({ ...fragrance });

  const handleSave = async () => {
    const payload = {
      ...form,
      price: Number(form.price),
      discount:
        form.discount && !isNaN(form.discount) ? Number(form.discount) : 0,
      slug: form.slug?.trim() === "" ? null : form.slug?.trim(),
      brand: form.brand?.trim() === "" ? null : form.brand?.trim(),
      photos: Array.isArray(form.photos)
        ? form.photos.map((p) => p.trim())
        : [],
    };

    try {
      console.log(payload);
      await updateFragrance(fragrance.id, payload);
      onUpdated();
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!confirm("¿Seguro que deseas eliminar esta fragancia?")) return;
    try {
      await deleteFragrance(fragrance.id);
      onUpdated();
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Editar Fragancia</h2>

        <label className="block mb-2">Nombre</label>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border px-3 py-2 rounded mb-4"
        />

        <label className="block mb-2">Brand</label>
        <input
          value={form.brand ?? ""}
          onChange={(e) => setForm({ ...form, brand: e.target.value })}
          className="w-full border px-3 py-2 rounded mb-4"
        />

        <label className="block mb-2">Slug</label>
        <input
          value={form.slug ?? ""}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          className="w-full border px-3 py-2 rounded mb-4"
        />

        <label className="block mb-2">Precio</label>
        <input
          type="number"
          value={form.price ?? ""}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="w-full border px-3 py-2 rounded mb-4"
        />
        {/* Discount input */}
        <label className="block mb-2">Descuento (%)</label>
        <input
          type="number"
          value={form.discount ?? ""}
          onChange={(e) =>
            setForm({
              ...form,
              discount: e.target.value === "" ? "" : Number(e.target.value),
            })
          }
          className="w-full border px-3 py-2 rounded mb-4"
        />

        {/* Photos input (3 campos) */}
        <label className="block mb-2">Fotos (URLs)</label>
        <div className="space-y-2 mb-4">
          {[0, 1, 2].map((index) => (
            <input
              key={index}
              type="text"
              placeholder={`Foto #${index + 1}`}
              value={form.photos?.[index] ?? ""}
              onChange={(e) => {
                const updatedPhotos = [...(form.photos ?? [])];
                updatedPhotos[index] = e.target.value;
                setForm({ ...form, photos: updatedPhotos });
              }}
              className="w-full border px-3 py-2 rounded"
            />
          ))}
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Guardar
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Eliminar
          </button>
          <button
            onClick={onClose}
            className="bg-gray-300 text-black px-4 py-2 rounded"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
