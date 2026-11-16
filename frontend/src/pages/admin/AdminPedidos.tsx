import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  Clock,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  MapPin,
  Users,
  User,
  Phone,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Spinner from '../../components/ui/Spinner';
import { adminService } from '../../services/adminService';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatFechaHora } from '../../utils/formatDate';
import type { Pedido, EstadoPedido } from '../../types';

const estadosDisponibles: Array<{ value: EstadoPedido; label: string }> = [
  { value: 'pendiente', label: 'Pendiente' },
  { value: 'confirmado', label: 'Confirmado' },
  { value: 'en_preparacion', label: 'En preparación' },
  { value: 'listo', label: 'Listo' },
  { value: 'en_camino', label: 'En camino' },
  { value: 'entregado', label: 'Entregado' },
  { value: 'cancelado', label: 'Cancelado' },
];

const estadoVariante: Record<EstadoPedido, 'default' | 'success' | 'warning' | 'danger' | 'info' | 'rojo'> = {
  pendiente: 'warning',
  confirmado: 'info',
  en_preparacion: 'rojo',
  listo: 'info',
  en_camino: 'info',
  entregado: 'success',
  cancelado: 'danger',
};

const estadoLabel: Record<EstadoPedido, string> = {
  pendiente: 'Pendiente',
  confirmado: 'Confirmado',
  en_preparacion: 'En preparación',
  listo: 'Listo',
  en_camino: 'En camino',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
};

export default function AdminPedidos() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [cargando, setCargando] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState<string>('');
  const [expandido, setExpandido] = useState<string | null>(null);
  const [actualizando, setActualizando] = useState<string | null>(null);

  const cargar = async () => {
    setCargando(true);
    try {
      const data = await adminService.listarPedidos(
        filtroEstado ? { estado: filtroEstado } : undefined
      );
      setPedidos(data);
    } catch (err) {
      toast.error('Error al cargar pedidos');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroEstado]);

  const handleCambiarEstado = async (id: string, estado: EstadoPedido) => {
    setActualizando(id);
    try {
      await adminService.actualizarEstadoPedido(id, estado);
      toast.success('Estado actualizado');
      await cargar();
    } catch (err) {
      toast.error('Error al actualizar');
    } finally {
      setActualizando(null);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-marron-oscuro mb-1">
            Pedidos
          </h1>
          <p className="text-marron/60 text-sm">
            {pedidos.length} pedido{pedidos.length !== 1 ? 's' : ''} en total
          </p>
        </div>
        <Button
          variant="outline"
          onClick={cargar}
          iconoIzquierda={<RefreshCw className="w-4 h-4" />}
        >
          Actualizar
        </Button>
      </div>

      {/* Filtros */}
      <Card padding="md" className="mb-6">
        <p className="text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-3">
          Filtrar por estado
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFiltroEstado('')}
            className={[
              'px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
              !filtroEstado
                ? 'bg-rojo text-crema'
                : 'bg-crema/40 text-marron-oscuro hover:bg-crema/70',
            ].join(' ')}
          >
            Todos
          </button>
          {estadosDisponibles.map((e) => (
            <button
              key={e.value}
              onClick={() => setFiltroEstado(e.value)}
              className={[
                'px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                filtroEstado === e.value
                  ? 'bg-rojo text-crema'
                  : 'bg-crema/40 text-marron-oscuro hover:bg-crema/70',
              ].join(' ')}
            >
              {e.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Lista */}
      {cargando ? (
        <div className="py-12">
          <Spinner size="lg" texto="Cargando pedidos..." />
        </div>
      ) : pedidos.length === 0 ? (
        <Card padding="lg" className="text-center py-12">
          <ShoppingBag className="w-12 h-12 mx-auto text-marron/30 mb-3" />
          <p className="font-bold text-marron-oscuro mb-1">
            No hay pedidos
          </p>
          <p className="text-sm text-marron/60">
            {filtroEstado
              ? 'No hay pedidos con ese estado'
              : 'Aún no hay pedidos registrados'}
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {pedidos.map((pedido, i) => {
            const abierto = expandido === pedido.id;
            return (
              <motion.div
                key={pedido.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
              >
                <Card padding="lg">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-bold text-marron-oscuro">
                          {pedido.codigo}
                        </p>
                        <Badge variant={estadoVariante[pedido.estado]}>
                          {estadoLabel[pedido.estado]}
                        </Badge>
                      </div>
                      <p className="text-xs text-marron/50 flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        {formatFechaHora(pedido.fechaPedido)}
                      </p>
                    </div>
                    <p className="text-xl font-bold text-rojo">
                      {formatCurrency(Number(pedido.total))}
                    </p>
                  </div>

                  {/* Info cliente */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-marron/60 mb-3">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3 h-3" />
                      {pedido.usuario?.nombre}
                    </span>
                    {pedido.usuario?.telefono && (
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-3 h-3" />
                        {pedido.usuario.telefono}
                      </span>
                    )}
                    {pedido.tipo === 'delivery' && (
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3 h-3" />
                        Delivery
                      </span>
                    )}
                    {pedido.tipo === 'mesa' && (
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3 h-3" />
                        Mesa {pedido.mesa}
                      </span>
                    )}
                    <span className="text-marron/40">•</span>
                    <span className="capitalize">{pedido.metodoPago}</span>
                  </div>

                  {/* Toggle detalles */}
                  <button
                    onClick={() => setExpandido(abierto ? null : pedido.id)}
                    className="flex items-center gap-1 text-xs font-bold text-rojo hover:underline"
                  >
                    {abierto ? (
                      <>
                        <ChevronUp className="w-3 h-3" />
                        Ocultar detalles
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3 h-3" />
                        Ver detalles
                      </>
                    )}
                  </button>

                  {abierto && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 pt-4 border-t border-marron/10"
                    >
                      {/* Detalles */}
                      <div className="space-y-2 mb-4">
                        {pedido.detalles.map((d) => (
                          <div
                            key={d.id}
                            className="flex justify-between text-sm"
                          >
                            <span className="text-marron/70">
                              {d.cantidad}× {d.nombreProducto}
                            </span>
                            <span className="font-semibold text-marron-oscuro">
                              {formatCurrency(Number(d.subtotal))}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Dirección si delivery */}
                      {pedido.direccion && (
                        <div className="text-xs text-marron/60 mb-3 bg-crema/40 rounded-lg p-3">
                          <p className="font-bold text-marron-oscuro mb-1">
                            Dirección:
                          </p>
                          <p>{pedido.direccion}</p>
                          {pedido.referencia && (
                            <p className="italic">Ref: {pedido.referencia}</p>
                          )}
                        </div>
                      )}

                      {/* Notas */}
                      {pedido.notas && (
                        <div className="text-xs text-marron/60 mb-3 bg-yellow-50 rounded-lg p-3">
                          <p className="font-bold text-marron-oscuro mb-1">
                            Notas:
                          </p>
                          <p className="italic">"{pedido.notas}"</p>
                        </div>
                      )}

                      {/* Selector de estado */}
                      <div>
                        <p className="text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
                          Cambiar estado
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {estadosDisponibles.map((e) => (
                            <button
                              key={e.value}
                              disabled={
                                actualizando === pedido.id ||
                                pedido.estado === e.value
                              }
                              onClick={() =>
                                handleCambiarEstado(pedido.id, e.value)
                              }
                              className={[
                                'px-3 py-1.5 rounded-lg text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed',
                                pedido.estado === e.value
                                  ? 'bg-marron-oscuro text-crema'
                                  : 'bg-crema/40 text-marron-oscuro hover:bg-rojo hover:text-crema',
                              ].join(' ')}
                            >
                              {e.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
