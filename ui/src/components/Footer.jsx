import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Shield,
  Truck,
  CreditCard,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700 font-body">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand + Description */}
          <div className="space-y-4">
            <h3 className="text-2xl font-title text-gray-900">
              FragranceStore
            </h3>
            <p className="text-sm leading-relaxed font-light">
              Fragancias exclusivas que elevan tu esencia. Calidad garantizada y
              experiencias sensoriales únicas.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-500 hover:text-orange-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Enlaces Rápidos */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 font-title">
              Enlaces
            </h4>
            <nav className="flex flex-col space-y-2 text-sm font-light">
              <Link
                to="/products"
                className="hover:text-orange-600 transition-colors"
              >
                Productos
              </Link>
              <Link
                to="/profile"
                className="hover:text-orange-600 transition-colors"
              >
                Mi Perfil
              </Link>
              <Link
                to="/orders"
                className="hover:text-orange-600 transition-colors"
              >
                Mis Pedidos
              </Link>
              <Link
                to="/returns"
                className="hover:text-orange-600 transition-colors"
              >
                Devoluciones
              </Link>
            </nav>
          </div>

          {/* Atención al Cliente */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 font-title">
              Atención al Cliente
            </h4>
            <div className="space-y-3 text-sm font-light">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-600" />
                <span>+52 222 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-600" />
                <span>info@fragrancestore.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-600 mt-0.5" />
                <span>Puebla, Puebla, México</span>
              </div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg font-light text-xs text-gray-600">
              <p>
                <strong>Horarios:</strong>
                <br />
                Lun - Vie: 9:00 - 20:00
                <br />
                Sáb - Dom: 10:00 - 18:00
              </p>
            </div>
          </div>

          {/* Seguridad y Pago */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 font-title">
              Seguridad y Pago
            </h4>
            <div className="space-y-3 text-sm font-light">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-orange-600" />
                <span>Mercado Pago</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-orange-600" />
                <span>Compra 100% Segura</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-orange-600" />
                <span>Envío Gratis +$999</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row font-light items-center justify-between text-sm text-gray-500">
          <span>© 2025 FragranceStore. Todos los derechos reservados.</span>
          <div className="flex space-x-6 mt-4 md:mt-0 font-light">
            <Link to="/privacy" className="hover:text-orange-600">
              Privacidad
            </Link>
            <Link to="/terms" className="hover:text-orange-600">
              Términos
            </Link>
            <Link to="/cookies" className="hover:text-orange-600">
              Cookies
            </Link>
            <Link to="/shipping" className="hover:text-orange-600">
              Envíos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
