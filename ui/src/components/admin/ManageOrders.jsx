import { useState, useEffect } from "react";
import { getAllOrders } from "../../api/admin";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllOrders();
        setOrders(res.orders || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p className="p-5">Loading...</p>;

  return (
    <div className="p-5">
      <h1 className="font-title text-2xl uppercase mb-4">Orders</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-md">
          <thead className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
            <tr>
              <th className="py-3 px-4 text-left">#</th>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Total</th>
              <th className="py-3 px-4 text-left">Created</th>
              <th className="py-3 px-4 text-left">Items</th>
              <th className="py-3 px-4 text-left">Shipping Address</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm">
            {orders.map((order, i) => (
              <tr key={order.id} className="border-t hover:bg-gray-50">
                <td className="py-2 px-4">{i + 1}</td>
                <td className="py-2 px-4">{order.id}</td>
                <td className="py-2 px-4">{order.email}</td>
                <td className="py-2 px-4 capitalize">{order.status}</td>
                <td className="py-2 px-4">${order.total_amount.toFixed(2)}</td>
                <td className="py-2 px-4">
                  {new Date(order.created_at).toLocaleDateString()}
                </td>
                <td className="py-2 px-4">{order.items.length}</td>
                <td className="py-2 px-4">
                  {[
                    order.shipping_address?.street,
                    order.shipping_address?.number,
                    order.shipping_address?.neighborhood,
                    order.shipping_address?.city,
                    order.shipping_address?.state,
                    order.shipping_address?.postal_code,
                    order.shipping_address?.country,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="py-4 px-4 text-center text-gray-500">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
