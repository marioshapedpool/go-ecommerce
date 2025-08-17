export default function UserElement(user) {
  return (
    <div>
      <div
        key={user.id}
        className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
          <span className="text-sm text-gray-500">ID: {user.id}</span>
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <span className="font-medium mr-2">Email:</span>
            <span>{user.email || "Not provided"}</span>
          </div>

          <div className="flex items-center">
            <span className="font-medium mr-2">Age:</span>
            <span>{user.age} years old</span>
          </div>

          <div className="flex items-center">
            <span className="font-medium mr-2">Created:</span>
            <span>{new Date(user.created_at).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
