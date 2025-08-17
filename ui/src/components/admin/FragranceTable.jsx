import { useState } from "react";

import FragranceActionsModal from "./FragranceActionsModal";

export default function FragranceTable({ fragrances, onFragranceUpdate }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="overflow-x-auto font-body font-light">
      <table className="min-w-full bg-white border border-gray-200">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="px-4 py-2">#</th>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Brand</th>
            <th className="px-4 py-2">Slug</th>
            <th className="px-4 py-2">Sales</th>
            <th className="px-4 py-2">Stock</th>
            <th className="px-4 py-2">Family</th>
            <th className="px-4 py-2">Price</th>
            <th className="px-4 py-2">Discount</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {fragrances.map((f, i) => (
            <tr key={f.id} className="border-t">
              <td className="px-4 py-2">{i + 1}</td>
              <td className="px-4 py-2">{f.id}</td>
              <td className="px-4 py-2">{f.name}</td>
              <td className="px-4 py-2">{f.brand}</td>
              <td className="px-4 py-2">/{f.slug}</td>
              <td className="px-4 py-2">{f.sales}</td>
              <td className="px-4 py-2">{f.stock}</td>
              <td className="px-4 py-2">{f.family}</td>
              <td className="px-4 py-2">${f.price}</td>
              <td className="px-4 py-2">{f.discount}%</td>
              <td className="px-4 py-2">
                <button
                  onClick={() => setSelected(f)}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <FragranceActionsModal
          fragrance={selected}
          onClose={() => setSelected(null)}
          onUpdated={onFragranceUpdate}
        />
      )}
    </div>
  );
}
