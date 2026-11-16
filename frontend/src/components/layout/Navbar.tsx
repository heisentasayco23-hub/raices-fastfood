import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, LogOut, ShoppingBag } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useCarritoStore } from '../../store/useCarritoStore';
import CarritoDrawer from '../cart/CarritoDrawer';
import ModalLogin from '../auth/ModalLogin';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerAbierto, setDrawerAbierto] = useState(false);
  const [modalLoginAbierto, setModalLoginAbierto] = useState(false);

  const navigate = useNavigate();
  const { usuario, logout } = useAuthStore();
  const items = useCarritoStore((state) => state.items);
  const cantidadCarrito = items.reduce((acc, item) => acc + item.cantidad, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const enlaces = [
    { to: '/', label: 'Inicio' },
    { to: '/menu', label: 'Menú' },
    { to: '/reservas', label: 'Reservas' },
    { to: '/contacto', label: 'Contacto' },
  ];

  const handleCerrarSesion = () => {
    logout();
    navigate('/');
  };

  const handleAbrirCarrito = () => {
    if (!usuario) {
      setModalLoginAbierto(true);
    } else {
      setDrawerAbierto(true);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 bg-marron-oscuro ${
          scrolled
            ? 'shadow-lg py-1.5 lg:py-3 border-b border-naranja/30' // Ajuste: py-1.5 en móvil para que no ocupe espacio al scrollear
            : 'py-2.5 lg:py-4 border-b border-transparent'        // Ajuste: py-2.5 en móvil inicial
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group py-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="relative h-12 w-12 sm:h-16 sm:w-16 lg:h-20 lg:w-20 flex items-center justify-center overflow-visible -my-2 sm:-my-3" // Ajuste: h-12 en móvil
            >
              <img
                src="/imagenes/logo/logo-raices-claro.png"
                alt="Raíces Fast Food"
                className="w-full h-full object-contain drop-shadow-md scale-125"
              />
            </motion.div>
          </Link>

          {/* Navegación desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {enlaces.map((enlace) => (
              <NavLink
                key={enlace.to}
                to={enlace.to}
                end={enlace.to === '/'}
                className={({ isActive }) =>
                  `relative text-sm font-semibold tracking-wide transition-colors py-2 ${
                    isActive ? 'text-naranja' : 'text-crema/85 hover:text-naranja'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {enlace.label}
                    {isActive && (
                      <motion.div
                        layoutId="indicador-nav"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-naranja rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Acciones (Derecha) */}
          <div className="hidden lg:flex items-center gap-5">
            {/* BOTÓN DEL CARRITO */}
            <button
              onClick={handleAbrirCarrito}
              className="relative p-2 rounded-full hover:bg-crema/10 transition-colors group"
              aria-label="Ver carrito"
            >
              <ShoppingBag className="w-6 h-6 text-crema group-hover:text-naranja transition-colors" />
              <AnimatePresence>
                {cantidadCarrito > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 bg-rojo text-crema text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-marron-oscuro"
                  >
                    {cantidadCarrito > 9 ? '9+' : cantidadCarrito}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <div className="w-px h-6 bg-crema/20" />

            {/* Auth (Logueado o Invitado) */}
            {usuario ? (
              <div className="flex items-center gap-4">
                <Link
                  to="/mi-perfil"
                  className="flex items-center gap-2 text-crema text-sm font-semibold hover:text-naranja transition-colors"
                >
                  <User className="w-4 h-4" />
                  {usuario.nombre.split(' ')[0]}
                </Link>
                <button
                  onClick={handleCerrarSesion}
                  className="p-2 rounded-full hover:bg-crema/10 transition-colors"
                  title="Cerrar sesión"
                >
                  <LogOut className="w-4 h-4 text-crema hover:text-naranja transition-colors" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="text-xs font-bold text-crema hover:text-naranja transition-colors uppercase tracking-wider py-2"
                >
                  Ingresar
                </Link>
                <Link
                  to="/registro"
                  className="bg-rojo hover:bg-naranja text-crema text-xs font-bold px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-naranja/30 hover:-translate-y-0.5 uppercase tracking-wider"
                >
                  Regístrate
                </Link>
              </div>
            )}
          </div>

          {/* Acciones móvil */}
          <div className="lg:hidden flex items-center gap-3">
             <button
              onClick={handleAbrirCarrito}
              className="relative p-2 rounded-full hover:bg-crema/10 transition-colors"
            >
              <ShoppingBag className="w-5 h-5 text-crema" />
              {cantidadCarrito > 0 && (
                <span className="absolute top-0 right-0 bg-rojo text-crema text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cantidadCarrito > 9 ? '9+' : cantidadCarrito}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <CarritoDrawer
        abierto={drawerAbierto}
        onCerrar={() => setDrawerAbierto(false)}
      />

      <ModalLogin
        abierto={modalLoginAbierto}
        onCerrar={() => setModalLoginAbierto(false)}
      />
    </>
  );
}
