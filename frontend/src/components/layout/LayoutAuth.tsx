import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { NEGOCIO } from '../../utils/constantes';

export default function LayoutAuth() {
  const location = useLocation();
  const esLogin = location.pathname.includes('login');

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 relative bg-marron-oscuro"
      style={{
        backgroundImage: 'url(/imagenes/hero/auth-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay oscuro exterior */}
      <div className="absolute inset-0 bg-marron-oscuro/80 backdrop-blur-sm" />

      {/* Tarjeta flotante */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-5xl bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden grid lg:grid-cols-2 min-h-[600px]"
      >
        {/* ============ PANEL IZQUIERDO: Propuesta de Valor ============ */}
        <div className="relative hidden lg:flex flex-col justify-between p-10 xl:p-14 bg-linear-to-br from-rojo via-rojo-oscuro to-marron-oscuro overflow-hidden">
          {/* Blobs difusos */}
          <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-naranja/40 blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-rojo/50 blur-3xl" />
          <div className="absolute top-0 right-1/3 w-64 h-64 rounded-full bg-marron/40 blur-3xl" />

          {/* Contenido */}
          <div className="relative z-10 flex flex-col h-full">
            {/* Logo claro */}
            <Link to="/" className="flex items-center gap-4 w-fit group">
              <img
                src="/imagenes/logo/logo-raices-claro.png"
                alt="Raíces Fast Food"
                className="h-30 w-30 object-contain group-hover:scale-105 transition-transform filter drop-shadow-md"
              />
              <div>
                <p className="font-bold text-crema text-xl leading-tight">Raíces</p>
                <p className="text-xs tracking-wider uppercase text-crema/70 font-medium">Fast Food</p>
              </div>
            </Link>

            {/* Mensaje */}
            <div className="mt-auto mb-auto py-10">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-crema bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full mb-4 border border-white/30 shadow-sm">
                {esLogin ? 'Comida Rápida & Tradición' : 'Experiencia Raíces'}
              </span>

              <h1 className="text-3xl xl:text-4xl font-bold text-crema leading-tight">
                {esLogin ? (
                  <>El sabor de siempre,<br />a un solo clic.</>
                ) : (
                  <>Sabor auténtico,<br />servicio al instante.</>
                )}
              </h1>

              <p className="text-crema/80 text-sm mt-4 max-w-xs leading-relaxed">
                {esLogin
                  ? 'Accede a tu cuenta para ordenar rápidamente, guardar tus favoritos y disfrutar de promociones exclusivas.'
                  : 'Crea tu cuenta en segundos para realizar pedidos en línea y recibir ofertas especiales hechas para ti.'}
              </p>
            </div>

            {/* Footer */}
            <p className="text-crema/50 text-xs">
              © {new Date().getFullYear()} {NEGOCIO.nombreCompleto} · {NEGOCIO.ciudad}
            </p>
          </div>
        </div>

        {/* ============ PANEL DERECHO: Formulario ============ */}
        <div className="relative flex flex-col bg-white">
          <div className="hidden lg:block absolute top-6 right-8 z-10">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-marron/50 hover:text-rojo transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              Volver a la tienda
            </Link>
          </div>

          <div className="lg:hidden flex items-center justify-between px-6 pt-6">
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src="/imagenes/logo/logo-raices.png"
                alt="Raíces"
                className="h-15 w-15 object-contain"
              />
              <span className="font-bold text-marron-oscuro text-base">Raíces</span>
            </Link>
            <Link
              to="/"
              className="text-xs font-semibold text-marron/50 hover:text-rojo transition-colors"
            >
              Volver
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-center px-6 sm:px-10 lg:px-14 py-10">
            <Outlet />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
