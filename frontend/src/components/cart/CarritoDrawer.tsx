import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCarritoStore } from '../../store/useCarritoStore';
import { formatCurrency } from '../../utils/formatCurrency';
import Button from '../ui/Button';

interface CarritoDrawerProps {
  abierto: boolean;
  onCerrar: () => void;
}

export default function CarritoDrawer({ abierto, onCerrar }: CarritoDrawerProps) {
  const { items, actualizarCantidad, quitar, subtotal } = useCarritoStore();
  const total = subtotal();

  return (
    <AnimatePresence>
      {abierto && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Fondo oscuro */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCerrar}
            className="absolute inset-0 bg-marron-oscuro/60 backdrop-blur-sm"
          />

          {/* Panel lateral deslizante */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-marron/10 bg-crema/10">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-rojo" />
                <h2 className="text-xl font-bold text-marron-oscuro">
                  Tu Pedido
                </h2>
              </div>
              <button
                onClick={onCerrar}
                className="p-2 text-marron/50 hover:text-rojo bg-white hover:bg-rojo/10 rounded-full shadow-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lista de productos */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-20 opacity-60">
                  <ShoppingBag className="w-16 h-16 mx-auto text-marron/30 mb-4" />
                  <p className="font-bold text-marron-oscuro mb-1">Tu bolsa está vacía</p>
                  <p className="text-sm text-marron/60 mb-6">Agrega productos del menú para comenzar.</p>
                  <Button onClick={onCerrar}>Ver Menú</Button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    layout
                    key={item.producto.id}
                    className="flex gap-4 p-3 bg-white border border-marron/10 rounded-2xl shadow-sm"
                  >
                    {/* Imagen */}
                    <div className="w-20 h-20 bg-crema/30 rounded-xl overflow-hidden shrink-0">
                      <img
                        src={item.producto.imagen || '/imagenes/logo/logo-raices.png'}
                        alt={item.producto.nombre}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-bold text-marron-oscuro text-sm leading-tight line-clamp-2">
                            {item.producto.nombre}
                          </h3>
                          <button
                            onClick={() => quitar(item.producto.id)}
                            className="text-marron/30 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-rojo font-bold text-sm mt-1">
                          {formatCurrency(Number(item.producto.precio))}
                        </p>
                      </div>

                      {/* Controles */}
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-3 bg-crema/40 rounded-lg p-1">
                          <button
                            onClick={() => actualizarCantidad(item.producto.id, item.cantidad - 1)}
                            className="p-1 hover:bg-white rounded-md transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5 text-marron-oscuro" />
                          </button>
                          <span className="text-sm font-bold text-marron-oscuro w-4 text-center">
                            {item.cantidad}
                          </span>
                          <button
                            onClick={() => actualizarCantidad(item.producto.id, item.cantidad + 1)}
                            className="p-1 hover:bg-white rounded-md transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5 text-marron-oscuro" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer con Total */}
            {items.length > 0 && (
              <div className="p-6 border-t border-marron/10 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-marron/70 font-medium">Subtotal</span>
                  <span className="text-2xl font-bold text-rojo">{formatCurrency(total)}</span>
                </div>

                <Link to="/checkout" onClick={onCerrar}>
                  <Button className="w-full bg-rojo hover:bg-rojo-oscuro py-4 shadow-lg shadow-rojo/30">
                    Ir a pagar
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
