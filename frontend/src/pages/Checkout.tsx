import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Trash2, Plus, Minus, ShoppingBag, Truck, Store,
  MapPin, AlertCircle, CheckCircle2, CreditCard, Smartphone, Banknote,
  User, FileText, MessageSquare
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useCarritoStore } from '../store/useCarritoStore';
import { useAuthStore } from '../store/useAuthStore';
import { pedidoService } from '../services/pedidoService';
import { formatCurrency } from '../utils/formatCurrency';
import { DELIVERY } from '../utils/constantes';
import type { TipoPedido, MetodoPago } from '../types';

interface AxiosErrorResponse {
  response?: { data?: { error?: string } };
}

const tiposPedido = [
  { value: 'delivery' as TipoPedido, label: 'Delivery', icon: Truck, descripcion: 'A tu domicilio' },
  { value: 'llevar' as TipoPedido, label: 'Para Llevar', icon: ShoppingBag, descripcion: 'Recojo en local' },
  { value: 'mesa' as TipoPedido, label: 'En Mesa', icon: Store, descripcion: 'Consumo en local' },
];

const metodosPago = [
  { value: 'efectivo' as MetodoPago, label: 'Efectivo', icon: Banknote },
  { value: 'yape' as MetodoPago, label: 'Yape', icon: Smartphone },
  { value: 'transferencia' as MetodoPago, label: 'Transferencia', icon: CreditCard },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { usuario } = useAuthStore();
  const {
    items, tipoPedido, notasGenerales, setTipoPedido, setNotasGenerales,
    actualizarCantidad, quitar, subtotal, vaciar,
  } = useCarritoStore();

  // Estados de contacto
  const [nombreCliente, setNombreCliente] = useState(usuario?.nombre || '');
  const [telefonoContacto, setTelefonoContacto] = useState(usuario?.telefono || '');

  // Estados del pedido
  const [direccion, setDireccion] = useState('');
  const [referencia, setReferencia] = useState('');
  const [mesa, setMesa] = useState('');

  // Facturación y Pago
  const [tipoComprobante, setTipoComprobante] = useState<'boleta' | 'factura'>('boleta');
  const [ruc, setRuc] = useState('');
  const [razonSocial, setRazonSocial] = useState('');
  const [metodoPago, setMetodoPago] = useState<MetodoPago>('efectivo');

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState<{ codigo: string; total: number } | null>(null);

  const subtotalNum = subtotal();
  const costoDelivery = tipoPedido === 'delivery' ? 5 : 0;
  const total = subtotalNum + costoDelivery;
  const cumpleMinimo = subtotalNum >= DELIVERY.minimo;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) return setError('Tu carrito está vacío');
    if (!cumpleMinimo) return setError(`El pedido mínimo es ${formatCurrency(DELIVERY.minimo)}`);
    if (!nombreCliente.trim() || !telefonoContacto.trim()) return setError('Completa tus datos de contacto');

    if (tipoPedido === 'delivery' && !direccion.trim()) return setError('Ingresa una dirección para el delivery');
    if (tipoPedido === 'mesa' && !mesa.trim()) return setError('Ingresa el número de mesa');
    if (tipoComprobante === 'factura' && (!ruc.trim() || !razonSocial.trim())) return setError('Completa los datos de facturación');

    setEnviando(true);
    try {
      const response = await pedidoService.crear({
        tipo: tipoPedido,
        items: items.map((i) => ({ productoId: i.producto.id, cantidad: i.cantidad, notas: i.notas })),
        nombreCliente,
        telefonoContacto,
        direccion: tipoPedido === 'delivery' ? direccion : undefined,
        referencia: tipoPedido === 'delivery' ? referencia : undefined,
        mesa: tipoPedido === 'mesa' ? mesa : undefined,
        notas: notasGenerales || undefined,
        metodoPago,
        tipoComprobante,
        ruc: tipoComprobante === 'factura' ? ruc : undefined,
        razonSocial: tipoComprobante === 'factura' ? razonSocial : undefined,
      });

      setExito({ codigo: response.pedido.codigo, total: Number(response.pedido.total) });
      vaciar();
      toast.success('¡Pedido realizado!');
    } catch (err) {
      const error = err as AxiosErrorResponse;
      setError(error.response?.data?.error || 'Error al crear el pedido');
    } finally {
      setEnviando(false);
    }
  };

  if (exito) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <Card padding="lg" className="text-center">
            <CheckCircle2 className="w-20 h-20 mx-auto text-green-500 mb-6" />
            <h1 className="text-3xl font-bold text-marron-oscuro mb-3">¡Pedido Confirmado!</h1>
            <p className="text-marron/70 mb-2">Tu código es:</p>
            <p className="text-4xl font-bold text-rojo mb-6">{exito.codigo}</p>
            <p className="text-marron/70 mb-8">Total: <strong>{formatCurrency(exito.total)}</strong></p>
            <Button onClick={() => navigate('/')} className="w-full">Volver al inicio</Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <Card padding="lg">
          <ShoppingBag className="w-16 h-16 mx-auto text-marron/30 mb-4" />
          <h1 className="text-2xl font-bold text-marron-oscuro mb-2">Tu carrito está vacío</h1>
          <Link to="/menu"><Button className="mt-4">Ver Menú</Button></Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-marron-oscuro mb-8">Finalizar Pedido</h1>
      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 space-y-6">
            {/* Items */}
            <Card padding="lg">
              <h2 className="font-bold text-marron-oscuro mb-4 flex items-center gap-2"><ShoppingBag className="w-5 h-5 text-rojo" /> Productos</h2>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.producto.id} className="flex gap-3 py-3 border-b border-marron/10 last:border-0">
                    <div className="w-16 h-16 rounded-xl bg-crema/40 flex items-center justify-center overflow-hidden shrink-0">
                      {item.producto.imagen ? <img src={item.producto.imagen} className="w-full h-full object-cover" /> : <span>🍔</span>}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm">{item.producto.nombre}</p>
                      <p className="text-sm text-rojo font-bold">{formatCurrency(Number(item.producto.precio))}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button type="button" onClick={() => quitar(item.producto.id)} className="text-marron/40 hover:text-rojo"><Trash2 className="w-4 h-4" /></button>
                      <div className="flex items-center gap-1 bg-crema/40 rounded-lg p-0.5">
                        <button type="button" onClick={() => actualizarCantidad(item.producto.id, item.cantidad - 1)} className="p-1"><Minus className="w-3 h-3" /></button>
                        <span className="w-6 text-center text-sm font-bold">{item.cantidad}</span>
                        <button type="button" onClick={() => actualizarCantidad(item.producto.id, item.cantidad + 1)} className="p-1"><Plus className="w-3 h-3" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Datos de Contacto */}
            <Card padding="lg">
              <h2 className="font-bold text-marron-oscuro mb-4 flex items-center gap-2"><User className="w-5 h-5 text-rojo" /> Datos de Contacto</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Nombre completo" value={nombreCliente} onChange={(e) => setNombreCliente(e.target.value)} required placeholder="Tu nombre" />
                <Input label="Teléfono / WhatsApp" value={telefonoContacto} onChange={(e) => setTelefonoContacto(e.target.value)} required placeholder="+51 999 999 999" />
              </div>
            </Card>

            {/* Tipo de pedido */}
            <Card padding="lg">
              <h2 className="font-bold text-marron-oscuro mb-4">¿Cómo quieres tu pedido?</h2>
              <div className="grid grid-cols-3 gap-3">
                {tiposPedido.map((t) => {
                  const Icon = t.icon;
                  return (
                    <button key={t.value} type="button" onClick={() => setTipoPedido(t.value)} className={`p-4 rounded-2xl border-2 text-left transition-all ${tipoPedido === t.value ? 'border-rojo bg-rojo/5' : 'border-marron/10'}`}>
                      <Icon className={`w-5 h-5 mb-2 ${tipoPedido === t.value ? 'text-rojo' : 'text-marron/50'}`} />
                      <p className={`font-bold text-sm ${tipoPedido === t.value ? 'text-rojo' : 'text-marron-oscuro'}`}>{t.label}</p>
                      <p className="text-xs text-marron/50 mt-0.5">{t.descripcion}</p>
                    </button>
                  );
                })}
              </div>

              {tipoPedido === 'delivery' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-5 space-y-4">
                  <Input label="Dirección exacta" value={direccion} onChange={(e) => setDireccion(e.target.value)} placeholder="Av. Ejemplo 123" iconoIzquierda={<MapPin className="w-4 h-4" />} />
                  <Input label="Referencia visual" value={referencia} onChange={(e) => setReferencia(e.target.value)} placeholder="Ej: Casa con reja verde, 2do piso." />
                </motion.div>
              )}

              {tipoPedido === 'mesa' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-5">
                  <Input label="Número de mesa" value={mesa} onChange={(e) => setMesa(e.target.value)} placeholder="Ej: M01, T02" />
                </motion.div>
              )}

              {/* Notas del pedido (Soluciona el error de la variable) */}
              <div className="mt-5 pt-5 border-t border-marron/10">
                <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
                  Notas generales del pedido (Opcional)
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-4 w-4 h-4 text-marron/50" />
                  <textarea
                    value={notasGenerales}
                    onChange={(e) => setNotasGenerales(e.target.value)}
                    rows={2}
                    placeholder="Ej: Sin cebolla, salsa extra, etc."
                    className="w-full pl-10 pr-3 py-3 bg-crema/30 border border-marron/15 rounded-xl text-sm text-marron-oscuro placeholder:text-marron/40 focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 focus:bg-white transition-all resize-none"
                  />
                </div>
              </div>
            </Card>

            {/* Facturación */}
            <Card padding="lg">
              <h2 className="font-bold text-marron-oscuro mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-rojo" /> Comprobante de pago</h2>
              <div className="flex gap-4 mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" checked={tipoComprobante === 'boleta'} onChange={() => setTipoComprobante('boleta')} className="w-4 h-4 text-rojo" />
                  <span className="text-sm font-semibold">Boleta simple</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" checked={tipoComprobante === 'factura'} onChange={() => setTipoComprobante('factura')} className="w-4 h-4 text-rojo" />
                  <span className="text-sm font-semibold">Factura (RUC)</span>
                </label>
              </div>
              {tipoComprobante === 'factura' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="grid sm:grid-cols-2 gap-4">
                  <Input label="RUC" value={ruc} onChange={(e) => setRuc(e.target.value)} placeholder="20123456789" />
                  <Input label="Razón Social" value={razonSocial} onChange={(e) => setRazonSocial(e.target.value)} placeholder="Nombre de la empresa" />
                </motion.div>
              )}
            </Card>

          </div>

          {/* Resumen lateral */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-4">
              <Card padding="lg">
                <h2 className="font-bold text-marron-oscuro mb-4">Resumen</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-marron/70"><span>Subtotal</span><span>{formatCurrency(subtotalNum)}</span></div>
                  {tipoPedido === 'delivery' && (
                    <div className="flex justify-between text-marron/70"><span>Delivery</span><span>{formatCurrency(costoDelivery)}</span></div>
                  )}
                  <div className="pt-3 border-t border-marron/10 flex justify-between items-center">
                    <span className="font-bold text-marron-oscuro">Total</span>
                    <span className="text-2xl font-bold text-rojo">{formatCurrency(total)}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-3">Método de Pago</h3>
                  <div className="space-y-2">
                    {metodosPago.map((m) => {
                      const Icon = m.icon;
                      return (
                        <label key={m.value} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${metodoPago === m.value ? 'border-rojo bg-rojo/5' : 'border-marron/10'}`}>
                          <input type="radio" checked={metodoPago === m.value} onChange={() => setMetodoPago(m.value)} className="hidden" />
                          <Icon className={`w-5 h-5 ${metodoPago === m.value ? 'text-rojo' : 'text-marron/50'}`} />
                          <span className="font-bold text-sm">{m.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {error && <div className="mt-4 text-xs text-rojo bg-red-50 p-3 rounded-lg"><AlertCircle className="inline w-4 h-4 mr-1"/>{error}</div>}

                <Button type="submit" size="lg" disabled={enviando} isLoading={enviando} className="w-full mt-6 bg-rojo hover:bg-rojo-oscuro">
                  Confirmar Pedido
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
