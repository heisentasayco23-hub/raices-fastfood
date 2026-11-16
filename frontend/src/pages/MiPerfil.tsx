import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  Calendar,
  ShoppingBag,
  CalendarCheck,
  LogOut,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  MapPin,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Spinner from '../components/ui/Spinner';
import { useAuthStore } from '../store/useAuthStore';
import { usePedidosStore } from '../store/usePedidosStore';
import { useReservasStore } from '../store/useReservasStore';
import { formatCurrency } from '../utils/formatCurrency';
import { formatFecha } from '../utils/formatDate';
import type { EstadoPedido, EstadoReserva } from '../types';

const estadoPedidoVariante: Record<EstadoPedido, 'default' | 'success' | 'warning' | 'danger' | 'info' | 'rojo'> = {
  pendiente: 'warning',
  confirmado: 'info',
  en_preparacion: 'rojo',
  listo: 'info',
  en_camino: 'info',
  entregado: 'success',
  cancelado: 'danger',
};

const estadoReservaVariante: Record<EstadoReserva, 'default' | 'success' | 'warning' | 'danger' | 'info' | 'rojo'> = {
  pendiente: 'warning',
  confirmada: 'success',
  cancelada: 'danger',
  completada: 'info',
  no_asistio: 'danger',
};

const estadoPedidoLabel: Record<EstadoPedido, string> = {
  pendiente: 'Pendiente',
  confirmado: 'Confirmado',
  en_preparacion: 'En preparación',
  listo: 'Listo',
  en_camino: 'En camino',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
};

const estadoReservaLabel: Record<EstadoReserva, string> = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  cancelada: 'Cancelada',
  completada: 'Completada',
  no_asistio: 'No asistió',
};

export default function MiPerfil() {
  const navigate = useNavigate();
  const { usuario, logout, actualizarPerfil } = useAuthStore();
  const {
    pedidos,
    cargando: cargandoPedidos,
    cargarMisPedidos,
  } = usePedidosStore();
  const {
    reservas,
    cargando: cargandoReservas,
    cargarMisReservas,
    cancelarReserva,
  } = useReservasStore();

  const [tabActiva, setTabActiva] = useState<'pedidos' | 'reservas'>('pedidos');

  useEffect(() => {
    actualizarPerfil();
    cargarMisPedidos();
    cargarMisReservas();
  }, [actualizarPerfil, cargarMisPedidos, cargarMisReservas]);

  const handleLogout = () => {
    logout();
    toast.success('Sesión cerrada');
    navigate('/');
  };

  const handleCancelarReserva = async (id: string) => {
    if (!confirm('¿Estás seguro de cancelar esta reserva?')) return;
    const ok = await cancelarReserva(id);
    if (ok) {
      toast.success('Reserva cancelada');
    } else {
      toast.error('No se pudo cancelar. Verifica el tiempo mínimo (12h).');
    }
  };

  if (!usuario) {
    return (
      <div className="py-20">
        <Spinner size="lg" texto="Cargando perfil..." />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header perfil */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card padding="lg" className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-rojo to-naranja flex items-center justify-center text-crema text-3xl font-bold shrink-0">
              {usuario.nombre.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-marron-oscuro mb-1 truncate">
                {usuario.nombre}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-marron/70">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  {usuario.email}
                </span>
                {usuario.telefono && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    {usuario.telefono}
                  </span>
                )}
                {usuario.fechaRegistro && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    Desde {formatFecha(usuario.fechaRegistro)}
                  </span>
                )}
              </div>
              {usuario.rol === 'admin' && (
                <div className="mt-2">
                  <Badge variant="rojo">Administrador</Badge>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              {usuario.rol === 'admin' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/admin')}
                >
                  Panel Admin
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                iconoIzquierda={<LogOut className="w-4 h-4" />}
                className="text-rojo hover:bg-rojo/10"
              >
                Cerrar sesión
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTabActiva('pedidos')}
          className={[
            'flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all',
            tabActiva === 'pedidos'
              ? 'bg-rojo text-crema shadow-lg shadow-rojo/30'
              : 'bg-white text-marron-oscuro border border-marron/10 hover:border-rojo/30',
          ].join(' ')}
        >
          <ShoppingBag className="w-4 h-4" />
          Mis Pedidos
          {pedidos.length > 0 && (
            <span className="ml-1 bg-white/30 px-1.5 rounded-full text-xs">
              {pedidos.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setTabActiva('reservas')}
          className={[
            'flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all',
            tabActiva === 'reservas'
              ? 'bg-rojo text-crema shadow-lg shadow-rojo/30'
              : 'bg-white text-marron-oscuro border border-marron/10 hover:border-rojo/30',
          ].join(' ')}
        >
          <CalendarCheck className="w-4 h-4" />
          Mis Reservas
          {reservas.length > 0 && (
            <span className="ml-1 bg-white/30 px-1.5 rounded-full text-xs">
              {reservas.length}
            </span>
          )}
        </button>
      </div>

      {/* Tab Pedidos */}
      {tabActiva === 'pedidos' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          {cargandoPedidos ? (
            <div className="py-12">
              <Spinner texto="Cargando pedidos..." />
            </div>
          ) : pedidos.length === 0 ? (
            <Card padding="lg" className="text-center py-12">
              <ShoppingBag className="w-12 h-12 mx-auto text-marron/30 mb-3" />
              <p className="font-bold text-marron-oscuro mb-1">
                Aún no tienes pedidos
              </p>
              <p className="text-sm text-marron/60 mb-5">
                Tus pedidos de los últimos 30 días aparecerán aquí
              </p>
              <Button onClick={() => navigate('/menu')}>Ver Menú</Button>
            </Card>
          ) : (
            pedidos.map((pedido) => (
              <Card key={pedido.id} padding="lg" hover>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="font-bold text-marron-oscuro">
                      {pedido.codigo}
                    </p>
                    <p className="text-xs text-marron/50 flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {formatFecha(pedido.fechaPedido)}
                    </p>
                  </div>
                  <Badge variant={estadoPedidoVariante[pedido.estado]}>
                    {estadoPedidoLabel[pedido.estado]}
                  </Badge>
                </div>

                <div className="flex items-center gap-3 text-xs text-marron/60 mb-3">
                  {pedido.tipo === 'delivery' && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> Delivery
                    </span>
                  )}
                  {pedido.tipo === 'llevar' && (
                    <span className="flex items-center gap-1">
                      <ShoppingBag className="w-3 h-3" /> Para llevar
                    </span>
                  )}
                  {pedido.tipo === 'mesa' && (
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" /> Mesa {pedido.mesa}
                    </span>
                  )}
                  <span className="text-marron/40">•</span>
                  <span>{pedido.metodoPago}</span>
                </div>

                <div className="space-y-1 mb-3 text-sm">
                  {pedido.detalles.map((d) => (
                    <div key={d.id} className="flex justify-between text-marron/70">
                      <span>
                        {d.cantidad}× {d.nombreProducto}
                      </span>
                      <span className="font-semibold">
                        {formatCurrency(Number(d.subtotal))}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-marron/10 flex justify-between items-center">
                  <span className="text-sm text-marron/60">Total</span>
                  <span className="text-lg font-bold text-rojo">
                    {formatCurrency(Number(pedido.total))}
                  </span>
                </div>
              </Card>
            ))
          )}
        </motion.div>
      )}

      {/* Tab Reservas */}
      {tabActiva === 'reservas' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          {cargandoReservas ? (
            <div className="py-12">
              <Spinner texto="Cargando reservas..." />
            </div>
          ) : reservas.length === 0 ? (
            <Card padding="lg" className="text-center py-12">
              <CalendarCheck className="w-12 h-12 mx-auto text-marron/30 mb-3" />
              <p className="font-bold text-marron-oscuro mb-1">
                Aún no tienes reservas
              </p>
              <p className="text-sm text-marron/60 mb-5">
                Reserva tu mesa y aparecerá aquí
              </p>
              <Button onClick={() => navigate('/reservas')}>
                Hacer una reserva
              </Button>
            </Card>
          ) : (
            reservas.map((reserva) => {
              const puedeCancelar =
                reserva.estado === 'pendiente' || reserva.estado === 'confirmada';
              return (
                <Card key={reserva.id} padding="lg" hover>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="font-bold text-marron-oscuro">
                        {reserva.codigo}
                      </p>
                      <p className="text-xs text-marron/50 mt-0.5">
                        Creada el {formatFecha(reserva.fechaCreacion)}
                      </p>
                    </div>
                    <Badge variant={estadoReservaVariante[reserva.estado]}>
                      {estadoReservaLabel[reserva.estado]}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    <div className="bg-crema/40 rounded-xl p-3">
                      <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider">
                        Fecha
                      </p>
                      <p className="text-sm font-bold text-marron-oscuro mt-0.5">
                        {formatFecha(reserva.fecha)}
                      </p>
                    </div>
                    <div className="bg-crema/40 rounded-xl p-3">
                      <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider">
                        Hora
                      </p>
                      <p className="text-sm font-bold text-marron-oscuro mt-0.5">
                        {reserva.hora}
                      </p>
                    </div>
                    <div className="bg-crema/40 rounded-xl p-3">
                      <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider">
                        Personas
                      </p>
                      <p className="text-sm font-bold text-marron-oscuro mt-0.5">
                        {reserva.personas}
                      </p>
                    </div>
                    <div className="bg-crema/40 rounded-xl p-3">
                      <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider">
                        Mesa
                      </p>
                      <p className="text-sm font-bold text-marron-oscuro mt-0.5">
                        {reserva.mesa?.numero || 'Por asignar'}
                      </p>
                    </div>
                  </div>

                  {reserva.notas && (
                    <p className="text-xs text-marron/60 italic mb-3">
                      "{reserva.notas}"
                    </p>
                  )}

                  {reserva.estado === 'confirmada' && (
                    <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 rounded-lg px-3 py-2 mb-3">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Reserva confirmada por el local</span>
                    </div>
                  )}

                  {reserva.estado === 'pendiente' && (
                    <div className="flex items-center gap-2 text-xs text-yellow-800 bg-yellow-50 rounded-lg px-3 py-2 mb-3">
                      <AlertCircle className="w-4 h-4" />
                      <span>Esperando aprobación del administrador</span>
                    </div>
                  )}

                  {puedeCancelar && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCancelarReserva(reserva.id)}
                      className="border-rojo/30 text-rojo hover:bg-rojo/10"
                      iconoIzquierda={<XCircle className="w-4 h-4" />}
                    >
                      Cancelar reserva
                    </Button>
                  )}
                </Card>
              );
            })
          )}
        </motion.div>
      )}
    </div>
  );
}
