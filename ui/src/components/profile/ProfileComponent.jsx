import { useState, useEffect } from "react";
import { getMyOrders } from "../../api/orders";
import { fetchUser } from "../../api/user";

import ProfileRecommendations from "./ProfileRecommendations";
import ProfileOrder from "./ProfileOrder";
import ProfileInfo from "./ProfileInfo";
import Loading from "../layouts/Loading";

export default function ProfileComponent() {
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfileData() {
      try {
        const [orderRes, userRes] = await Promise.all([
          getMyOrders(),
          fetchUser(),
        ]);
        setOrders(orderRes.data.orders || []);
        setUser(userRes.user || {});
      } catch (err) {
        setError("No se pudieron cargar los datos. Intenta más tarde.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadProfileData();
  }, []);

  if (loading) return <Loading />;
  if (error) return <div className="text-red-500 text-center">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">
      <ProfileInfo user={user} />
      <ProfileRecommendations recommendations={user?.PerfumeRecommendations} />
      <ProfileOrder orders={orders} />
    </div>
  );
}
