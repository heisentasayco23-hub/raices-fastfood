import { useState, type FormEvent, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Utensils,
  Truck,
  Store,
  MapPin,
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Banknote,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import { useCarritoStore } from '../store/useCarritoStore';
import { useAuthStore } from '../store/useAuthStore';
import { pedidoService } from '../services/pedidoService';
import { formatCurrency } from '../utils/formatCurrency';
import { DELIVERY } from '../utils/constantes';
import type { TipoPedido, MetodoPago } from '../types';

interface AxiosErrorResponse {
  response?: { data?: { error?: string } };
}

const tiposPedido: Array<{
  value: TipoPedido;
  label: string;
  icon: typeof Truck;
  descripcion: string;
}> = [
  { value: 'llevar', label: 'Para Llevar', icon: ShoppingBag, descripcion: 'Recojo en local' },
  { value: 'delivery', label: 'Delivery', icon: Truck, descripcion: `Solo ${DELIVERY.zonas.join(', ')}` },
  { value: 'mesa', label: 'En Mesa', icon: Store, descripcion: 'Consumo en el local' },
];

const metodosPago: Array<{
  value: MetodoPago;
  label: string;
  icon: typeof CreditCard;
}> = [
  { value: 'efectivo', label: 'Efectivo', icon: Banknote },
  { value: 'yape', label: 'Yape', icon: Smartphone },
  { value: 'transferencia', label: 'Transferencia', icon: CreditCard },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { isAuthenticated, usuario } = useAuthStore();
  const {
    items,
    tipoPedido,
    notasGenerales,
    setTipoPedido,
    setNotasGenerales,
    actualizarCantidad,
    quitar,
    subtotal,
    vaciar,
  } = useCarritoStore();

  const [direccion, setDireccion] = useState('');
  const [referencia, setReferencia] = useState('');
  const [mesa, setMesa] = useState('');
  const [metodoPago, setMetodoPago] = useState<MetodoPago>('efectivo');
  const [codigoPromo, setCodigoPromo] = useState('');

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState<{ codigo: string; total: number } | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Debes iniciar sesión');
      navigate('/login', { state: { from: '/checkout' } });
    }
  }, [isAuthenticated, navigate]);

  const subtotalNum = subtotal();
  const costoDelivery = tipoPedido === 'delivery' ? 0 : 0;
  const total = subtotalNum + costoDelivery;
  const cumpleMinimo = subtotalNum >= DELIVERY.minimo;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError('Tu carrito está vacío');
      return;
    }

    if (!cumpleMinimo) {
      setError(`El pedido mínimo es ${formatCurrency(DELIVERY.minimo)}`);
      return;
    }

    if (tipoPedido === 'delivery' && !direccion.trim()) {
      setError('Ingresa una dirección para el delivery');
      return;
    }

    if (tipoPedido === 'mesa' && !mesa.trim()) {
      setError('Ingresa el número de mesa');
      return;
    }

    setEnviando(true);
    try {
      const response = await pedidoService.crear({
        tipo: tipoPedido,
        items: items.map((i) => ({
          productoId: i.producto.id,
          cantidad: i.cantidad,
          notas: i.notas,
        })),
        direccion: tipoPedido === 'delivery' ? direccion : undefined,
        referencia: tipoPedido === 'delivery' ? referencia : undefined,
        mesa: tipoPedido === 'mesa' ? mesa : undefined,
        notas: notasGenerales || undefined,
        metodoPago,
        codigoPromo: codigoPromo || undefined,
      });

      setExito({
        codigo: response.pedido.codigo,
        total: Number(response.pedido.total),
      });
      vaciar();
      toast.success('¡Pedido realizado!');
    } catch (err) {
      const error = err as AxiosErrorResponse;
      const mensaje = error.response?.data?.error || 'Error al crear el pedido';
      setError(mensaje);
      toast.error(mensaje);
    } finally {
      setEnviando(false);
    }
  };

  // Pantalla de éxito
  if (exito) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card padding="lg" className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-marron-oscuro mb-3">
              ¡Pedido confirmado!
            </h1>
            <p className="text-marron/70 mb-2">
              Tu código de pedido es:
            </p>
            <p className="text-3xl font-bold text-rojo mb-4">{exito.codigo}</p>
            <p className="text-marron/70 mb-6">
              Total a pagar: <strong>{formatCurrency(exito.total)}</strong>
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button onClick={() => navigate('/mi-perfil')}>
                Ver mis pedidos
              </Button>
              <Button variant="outline" onClick={() => navigate('/menu')}>
                Seguir comprando
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  // Carrito vacío
  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <Card padding="lg" className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-2xl font-bold text-marron-oscuro mb-2">
            Tu carrito está vacío
          </h1>
          <p className="text-marron/60 mb-6">
            Agrega productos del menú para comenzar
          </p>
          <Link to="/menu">
            <Button size="lg" iconoIzquierda={<Utensils className="w-4 h-4" />}>
              Ver Menú
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-marron-oscuro mb-8">
        Finalizar Pedido
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Columna principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Items del carrito */}
            <Card padding="lg">
              <h2 className="font-bold text-marron-oscuro mb-4 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-rojo" />
                Productos ({items.length})
              </h2>
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.producto.id}
                    className="flex gap-3 py-3 border-b border-marron/10 last:border-0"
                  >
                    <div className="w-16 h-16 rounded-xl bg-crema/40 flex items-center justify-center overflow-hidden shrink-0">
                      {item.producto.imagen ? (
                        <img
                          src={item.producto.imagen}
                          alt={item.producto.nombre}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl">🍔</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-marron-oscuro line-clamp-1">
                        {item.producto.nombre}
                      </p>
                      <p className="text-sm text-rojo font-bold mt-1">
                        {formatCurrency(Number(item.producto.precio))}
                      </p>
                      {item.notas && (
                        <p className="text-xs text-marron/50 mt-1 italic">
                          "{item.notas}"
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        onClick={() => quitar(item.producto.id)}
                        className="p-1.5 text-marron/40 hover:text-rojo transition-colors"
                        aria-label="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="flex items-center gap-1 bg-crema/40 rounded-lg p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            actualizarCantidad(
                              item.producto.id,
                              item.cantidad - 1
                            )
                          }
                          className="p-1.5 rounded-md hover:bg-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold">
                          {item.cantidad}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            actualizarCantidad(
                              item.producto.id,
                              item.cantidad + 1
                            )
                          }
                          className="p-1.5 rounded-md hover:bg-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Tipo de pedido */}
            <Card padding="lg">
              <h2 className="font-bold text-marron-oscuro mb-4">
                ¿Cómo quieres tu pedido?
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {tiposPedido.map((t) => {
                  const Icon = t.icon;
                  const activo = tipoPedido === t.value;
                  return (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setTipoPedido(t.value)}
                      className={[
                        'p-4 rounded-2xl border-2 text-left transition-all',
                        activo
                          ? 'border-rojo bg-rojo/5'
                          : 'border-marron/10 hover:border-rojo/30 bg-white',
                      ].join(' ')}
                    >
                      <Icon
                        className={`w-5 h-5 mb-2 ${activo ? 'text-rojo' : 'text-marron/50'}`}
                      />
                      <p
                        className={`font-bold text-sm ${activo ? 'text-rojo' : 'text-marron-oscuro'}`}
                      >
                        {t.label}
                      </p>
                      <p className="text-xs text-marron/50 mt-0.5">
                        {t.descripcion}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Campos condicionales */}
              {tipoPedido === 'delivery' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-5 space-y-4"
                >
                  <Input
                    label="Dirección de entrega"
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    placeholder="Av. Ejemplo 123, Dpto 4"
                    iconoIzquierda={<MapPin className="w-4 h-4" />}
                  />
                  <Input
                    label="Referencia (opcional)"
                    value={referencia}
                    onChange={(e) => setReferencia(e.target.value)}
                    placeholder="Ej: Frente al parque"
                  />
                </motion.div>
              )}

              {tipoPedido === 'mesa' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-5"
                >
                  <Input
                    label="Número de mesa"
                    value={mesa}
                    onChange={(e) => setMesa(e.target.value)}
                    placeholder="Ej: M01, T02"
                  />
                </motion.div>
              )}
            </Card>

            {/* Método de pago */}
            <Card padding="lg">
              <h2 className="font-bold text-marron-oscuro mb-4">
                Método de pago
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {metodosPago.map((m) => {
                  const Icon = m.icon;
                  const activo = metodoPago === m.value;
                  return (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setMetodoPago(m.value)}
                      className={[
                        'p-4 rounded-2xl border-2 text-center transition-all',
                        activo
                          ? 'border-rojo bg-rojo/5'
                          : 'border-marron/10 hover:border-rojo/30 bg-white',
                      ].join(' ')}
                    >
                      <Icon
                        className={`w-6 h-6 mx-auto mb-2 ${activo ? 'text-rojo' : 'text-marron/50'}`}
                      />
                      <p
                        className={`font-bold text-sm ${activo ? 'text-rojo' : 'text-marron-oscuro'}`}
                      >
                        {m.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* Notas generales */}
            <Card padding="lg">
              <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
                Notas del pedido (opcional)
              </label>
              <textarea
                value={notasGenerales}
                onChange={(e) => setNotasGenerales(e.target.value)}
                rows={3}
                placeholder="Ej: Sin cebolla, salsa aparte, etc."
                className="w-full px-3.5 py-3 bg-crema/30 border border-marron/15 rounded-xl text-sm text-marron-oscuro placeholder:text-marron/40 focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 focus:bg-white transition-all resize-none"
              />
            </Card>
          </div>

          {/* Columna lateral - Resumen */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-4">
              <Card padding="lg">
                <h2 className="font-bold text-marron-oscuro mb-4">
                  Resumen del pedido
                </h2>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-marron/70">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotalNum)}</span>
                  </div>
                  {tipoPedido === 'delivery' && (
                    <div className="flex justify-between text-marron/70">
                      <span>Delivery</span>
                      <span>
                        {costoDelivery === 0 ? (
                          <Badge variant="success">Gratis</Badge>
                        ) : (
                          formatCurrency(costoDelivery)
                        )}
                      </span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-marron/10 flex justify-between items-center">
                    <span className="font-bold text-marron-oscuro">Total</span>
                    <span className="text-2xl font-bold text-rojo">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>

                {/* Código promo */}
                <div className="mt-4 pt-4 border-t border-marron/10">
                  <Input
                    label="Código promocional"
                    value={codigoPromo}
                    onChange={(e) => setCodigoPromo(e.target.value.toUpperCase())}
                    placeholder="Ej: RAICES10"
                  />
                </div>

                {/* Validación mínimo */}
                {!cumpleMinimo && (
                  <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-800">
                      Faltan{' '}
                      <strong>{formatCurrency(DELIVERY.minimo - subtotalNum)}</strong>{' '}
                      para el mínimo de {formatCurrency(DELIVERY.minimo)}
                    </p>
                  </div>
                )}

                {/* Error */}
                {error && (
                  <div className="mt-4 flex items-start gap-2 text-xs text-rojo bg-rojo/10 px-3 py-2.5 rounded-lg border border-rojo/20">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={enviando || !cumpleMinimo}
                  cargando={enviando}
                  className="w-full mt-5"
                >
                  Confirmar Pedido
                </Button>

                <p className="text-xs text-center text-marron/50 mt-3">
                  Al confirmar, aceptas nuestros términos y condiciones
                </p>
              </Card>

              {/* Info cliente */}
              {usuario && (
                <Card padding="md">
                  <p className="text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
                    Pedido a nombre de
                  </p>
                  <p className="font-bold text-marron-oscuro text-sm">
                    {usuario.nombre}
                  </p>
                  <p className="text-xs text-marron/60">{usuario.email}</p>
                </Card>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
