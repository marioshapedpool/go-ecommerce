import { Package, ShoppingCart, DollarSign, ShoppingBag } from "lucide-react";

export default function ProfileOrder({ orders }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      pending: "bg-amber-50 text-amber-700 border-amber-200",
      processing: "bg-blue-50 text-blue-700 border-blue-200",
      shipped: "bg-indigo-50 text-indigo-700 border-indigo-200",
      delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
      cancelled: "bg-rose-50 text-rose-700 border-rose-200",
    };

    return (
      <span
        className={`px-3 py-1 text-xs font-medium rounded-full border ${
          statusStyles[status] || "bg-gray-50 text-gray-700 border-gray-200"
        }`}
      >
        {status}
      </span>
    );
  };

  // Ordenar por fecha de creación (más reciente primero) y filtrar los que tienen updated_at
  const sortedOrders = orders
    .filter((order) => order.updated_at)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  if (sortedOrders.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay pedidos para mostrar
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 font-body">
      <div className="mb-8">
        <h1 className="font-title text-3xl font-light text-gray-900 mb-2 tracking-tight">
          Order History
        </h1>
        <p className="text-gray-600 font-light text-sm">
          Track and manage your fragrance orders
        </p>
      </div>

      {sortedOrders.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag
              size={20}
              className="text-gray-400"
              strokeWidth={1.5}
            />
          </div>
          <h3 className="font-display text-lg font-light text-gray-900 mb-1">
            No orders yet
          </h3>
          <p className="text-gray-500 font-light text-sm mb-6">
            Start exploring our fragrance collection
          </p>
          <button className="bg-gray-900 text-white px-6 py-2 text-sm font-medium rounded-sm hover:bg-gray-800 transition-colors">
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-gray-200 rounded-sm hover:shadow-sm transition-shadow duration-200"
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 bg-gray-900 rounded-sm flex items-center justify-center">
                      <Package
                        className="w-4 h-4 text-white"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-display text-lg font-light text-gray-900">
                          Order #{order.id}
                        </h3>
                        <p className="text-xs text-gray-500 font-light uppercase tracking-wider">
                          {formatDate(order.created_at)}
                        </p>
                      </div>
                      <span className="text-xl uppercase">
                        {getStatusBadge(order.status)}
                      </span>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-3 mb-4">
                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
                        >
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-gray-900 truncate">
                              {item.brand} {item.name}
                            </h4>
                            <p className="text-xs text-gray-500 font-light">
                              Quantity: {item.quantity}
                            </p>
                          </div>
                          <div className="text-right ml-4">
                            <p className="text-xl text-gray-900 font-price">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Summary */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-2">
                        <ShoppingBag
                          className="w-4 h-4 text-gray-400"
                          strokeWidth={1.5}
                        />
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                            Items
                          </p>
                          <p className="text-sm font-light text-gray-900">
                            {order.items.reduce(
                              (acc, current) => current.quantity + acc,
                              0
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Package
                          className="w-4 h-4 text-gray-400"
                          strokeWidth={1.5}
                        />
                        <div className="min-w-0">
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                            Email
                          </p>
                          <p className="text-sm font-light text-gray-900 truncate">
                            {order.email}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <DollarSign
                          className="w-4 h-4 text-gray-400"
                          strokeWidth={1.5}
                        />
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                            Total
                          </p>
                          <p className="text-xl font-price font-medium text-gray-900">
                            ${order.total_amount.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
