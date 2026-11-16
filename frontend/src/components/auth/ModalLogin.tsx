import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, X } from 'lucide-react';

interface ModalLoginProps {
  abierto: boolean;
  onCerrar: () => void;
}

export default function ModalLogin({ abierto, onCerrar }: ModalLoginProps) {
  return (
    <AnimatePresence>
      {abierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Fondo oscuro con blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCerrar}
            className="absolute inset-0 bg-marron-oscuro/70 backdrop-blur-sm"
          />

          {/* Ventana Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden p-6 sm:p-8 text-center border border-marron/10"
          >
            {/* Botón Cerrar */}
            <button
              onClick={onCerrar}
              className="absolute top-5 right-5 p-2 text-marron/40 hover:text-rojo bg-crema/30 hover:bg-rojo/10 rounded-full transition-all duration-300"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Icono Animado (Candado) */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.1 }}
              className="w-20 h-20 bg-rojo/10 text-rojo rounded-full flex items-center justify-center mx-auto mb-6 mt-2 shadow-inner shadow-rojo/20"
            >
              <Lock className="w-9 h-9" />
            </motion.div>

            {/* Título y Descripción */}
            <h2 className="text-2xl sm:text-3xl font-bold text-marron-oscuro mb-3 font-titulo">
              Ingresa a tu cuenta para continuar
            </h2>
            <p className="text-sm text-marron/60 mb-8 max-w-xs mx-auto leading-relaxed">
              Para que puedas ver tu carrito, guardar tus favoritos y realizar pedidos.
            </p>

            {/* Botones personalizados sin conflictos de clases */}
            <div className="flex flex-col gap-3">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/login" onClick={onCerrar}>
                  <button className="w-full flex items-center justify-center bg-rojo hover:bg-rojo-oscuro text-crema font-bold uppercase tracking-wide py-3.5 rounded-xl shadow-lg shadow-rojo/30 transition-all duration-200">
                    Ingresar
                  </button>
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/registro" onClick={onCerrar}>
                  <button className="w-full flex items-center justify-center bg-transparent text-marron-oscuro border-2 border-marron/20 hover:bg-marron/5 hover:border-marron/40 hover:text-marron-oscuro font-bold uppercase tracking-wide py-3.5 rounded-xl transition-all duration-200">
                    Regístrate gratis
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
