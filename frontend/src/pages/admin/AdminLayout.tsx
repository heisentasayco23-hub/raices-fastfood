import { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  CalendarCheck,
  Users,
  Tag,
  Home,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '../../store/useAuthStore';

const links = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/pedidos', icon: ShoppingBag, label: 'Pedidos' },
  { to: '/admin/reservas', icon: CalendarCheck, label: 'Reservas' },
  { to: '/admin/productos', icon: Package, label: 'Productos' },
  { to: '/admin/promociones', icon: Tag, label: 'Promociones' },
  { to: '/admin/usuarios', icon: Users, label: 'Usuarios' },
];

export default function AdminLayout() {
  const [sidebarAbierto, setSidebarAbierto] = useState(false);
  const navigate = useNavigate();
  const { usuario, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    toast.success('Sesión cerrada');
    navigate('/');
  };

  const NavItems = () => (
    <>
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={() => setSidebarAbierto(false)}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all',
                isActive
                  ? 'bg-rojo text-crema shadow-lg shadow-rojo/30'
                  : 'text-crema/70 hover:bg-crema/10 hover:text-crema',
              ].join(' ')
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            {link.label}
          </NavLink>
        );
      })}
    </>
  );

  return (
    <div className="min-h-screen bg-crema flex">
      {/* Sidebar desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-marron-oscuro border-r border-marron/20 sticky top-0 h-screen">
        <Link
          to="/admin"
          className="flex items-center gap-3 px-6 py-5 border-b border-crema/10"
        >
          <img
            src="/imagenes/logo/logo-raices.png"
            alt="Raíces"
            className="h-10 w-10 object-contain brightness-0 invert"
          />
          <div>
            <p className="font-bold text-crema text-sm leading-tight">
              Raíces
            </p>
            <p className="text-[10px] text-crema/50 leading-tight">
              Panel Admin
            </p>
          </div>
        </Link>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <NavItems />
        </nav>

        <div className="p-4 border-t border-crema/10 space-y-2">
          <div className="px-3 py-2">
            <p className="text-xs text-crema/50">Sesión activa</p>
            <p className="text-sm font-bold text-crema truncate">
              {usuario?.nombre}
            </p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-crema/70 hover:bg-crema/10 hover:text-crema transition-colors"
          >
            <Home className="w-4 h-4" />
            Volver al sitio
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rojo hover:bg-rojo/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Sidebar móvil */}
      <AnimatePresence>
        {sidebarAbierto && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarAbierto(false)}
              className="lg:hidden fixed inset-0 bg-marron-oscuro/60 z-40"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', duration: 0.3 }}
              className="lg:hidden fixed inset-y-0 left-0 w-64 bg-marron-oscuro z-50 flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-crema/10">
                <p className="font-bold text-crema">Panel Admin</p>
                <button
                  onClick={() => setSidebarAbierto(false)}
                  className="p-1.5 rounded-lg text-crema/70 hover:bg-crema/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                <NavItems />
              </nav>
              <div className="p-4 border-t border-crema/10">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rojo hover:bg-rojo/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Cerrar sesión
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Contenido */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Barra superior móvil */}
        <header className="lg:hidden sticky top-0 z-30 bg-marron-oscuro text-crema px-4 h-14 flex items-center justify-between">
          <button
            onClick={() => setSidebarAbierto(true)}
            className="p-2 rounded-lg hover:bg-crema/10"
            aria-label="Menú"
          >
            <Menu className="w-6 h-6" />
          </button>
          <p className="font-bold text-sm">Raíces Admin</p>
          <div className="w-10" />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
