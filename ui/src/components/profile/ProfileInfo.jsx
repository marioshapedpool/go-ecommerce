import {
  User,
  Mail,
  Calendar,
  Cake,
  Edit3,
  Crown,
  Shield,
  Star,
} from "lucide-react";
import { useState } from "react";

export default function ProfileInfo({ user }) {
  const [isHovered, setIsHovered] = useState(false);

  if (!user) {
    return (
      <div className="bg-white rounded-2xl shadow border p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-48"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(user.birthday).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const today = new Date();
  const nextBirthday = new Date(
    today.getFullYear(),
    new Date(user.birthday).getMonth(),
    new Date(user.birthday).getDate()
  );
  if (nextBirthday < today) nextBirthday.setFullYear(today.getFullYear() + 1);
  const daysUntilBirthday = Math.ceil(
    (nextBirthday - today) / (1000 * 60 * 60 * 24)
  );

  const getRoleConfig = (role) => {
    switch (role?.toLowerCase()) {
      case "admin":
        return { icon: Crown, badge: "Administrador", accent: "text-red-600" };
      case "premium":
        return { icon: Star, badge: "Premium", accent: "text-yellow-500" };
      case "moderator":
        return { icon: Shield, badge: "Moderador", accent: "text-purple-600" };
      default:
        return { icon: User, badge: "Usuario", accent: "text-gray-600" };
    }
  };

  const roleConfig = getRoleConfig(user.role);
  const RoleIcon = roleConfig.icon;

  const getInitials = (name) =>
    name
      ?.split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  return (
    <div
      className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-title text-xl border border-gray-300">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                getInitials(user.name)
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow ring-1 ring-gray-200">
              <RoleIcon className={`w-4 h-4 ${roleConfig.accent}`} />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-title text-gray-900">{user.name}</h2>
            <p className="text-sm font-body text-gray-500 flex items-center gap-2">
              <span className="text-orange-500 font-medium">
                {roleConfig.badge}
              </span>
              <span className="text-gray-400">•</span> {user.age} años
            </p>
          </div>
        </div>

        <button
          className={`p-2 rounded-full hover:bg-gray-100 transition ${
            isHovered ? "scale-110" : ""
          }`}
        >
          <Edit3 className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Info */}
      <div className="p-6 space-y-5 font-body">
        <div className="flex items-start gap-4">
          <Mail className="w-5 h-5 text-gray-400 mt-1" />
          <div>
            <p className="text-sm text-gray-500">Correo electrónico</p>
            <p className="text-gray-800 font-medium">{user.email}</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <Calendar className="w-5 h-5 text-gray-400 mt-1" />
          <div>
            <p className="text-sm text-gray-500">Fecha de nacimiento</p>
            <p className="text-gray-800 font-medium">{formattedDate}</p>
          </div>
        </div>

        {daysUntilBirthday <= 30 && (
          <div className="flex items-start gap-4 bg-orange-50 border border-orange-100 rounded-lg p-4">
            <Cake className="w-5 h-5 text-orange-500 mt-1" />
            <div>
              <p className="text-sm text-orange-500 font-medium">
                🎉 Próximo cumpleaños
              </p>
              <p className="text-orange-700 font-semibold">
                {daysUntilBirthday === 0
                  ? "¡Hoy es tu cumpleaños!"
                  : daysUntilBirthday === 1
                  ? "¡Mañana es tu cumpleaños!"
                  : `En ${daysUntilBirthday} días`}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
