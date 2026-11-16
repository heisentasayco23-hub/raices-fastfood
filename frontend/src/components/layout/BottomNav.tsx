import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  UtensilsCrossed,
  Calendar,
  User,
  ShoppingBag,
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useCarritoStore } from '../../store/useCarritoStore';

export default function BottomNav() {
  const { usuario } = useAuthStore();
  const items = useCarritoStore((state) => state.items);
  const cantidadCarrito = items.reduce((acc, item) => acc + item.cantidad, 0);

  const enlaces = [
    { to: '/', icon: Home, label: 'Inicio' },
    { to: '/menu', icon: UtensilsCrossed, label: 'Menú' },
    {
      to: '/checkout',
      icon: ShoppingBag,
      label: 'Carrito',
      badge: cantidadCarrito,
    },
    { to: '/reservas', icon: Calendar, label: 'Reservas' },
    {
      to: usuario ? '/mi-perfil' : '/login',
      icon: User,
      label: usuario ? 'Perfil' : 'Ingresar',
    },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-marron/10 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-around px-2 py-2 max-w-md mx-auto">
        {enlaces.map((enlace) => {
          const Icon = enlace.icon;
          return (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              end={enlace.to === '/'}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-3 rounded-xl transition-all ${
                  isActive ? 'text-rojo' : 'text-marron/60'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <Icon
                      className="w-5 h-5"
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    {enlace.badge !== undefined && enlace.badge > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1.5 -right-2 bg-rojo text-crema text-[0.55rem] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                      >
                        {enlace.badge > 9 ? '9+' : enlace.badge}
                      </motion.span>
                    )}
                  </div>
                  <span
                    className={`text-[0.6rem] font-semibold ${
                      isActive ? 'text-rojo' : 'text-marron/60'
                    }`}
                  >
                    {enlace.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="indicador-movil"
                      className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-rojo rounded-full"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
