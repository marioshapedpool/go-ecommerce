import { useState, useEffect } from "react";
import axios from "axios";
import UserElement from "./UserElement";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get("/api/v1/users");
        setUsers(response.data.users);
        setError(null);
      } catch (err) {
        setError("Failed to fetch users: " + err.message);
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-gray-600">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl text-gray-800 text-center mb-8">Users List</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <UserElement user={user} />
        ))}
      </div>

      {users.length === 0 && (
        <div className="text-center text-gray-600 mt-8">No users found.</div>
      )}
    </div>
  );
}
