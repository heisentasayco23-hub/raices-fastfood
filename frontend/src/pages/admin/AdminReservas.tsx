import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarCheck,
  Clock,
  RefreshCw,
  User,
  Phone,
  Mail,
  Users,
  Calendar,
  CheckCircle2,
  XCircle,
  Check,
  Ban,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Spinner from '../../components/ui/Spinner';
import { adminService } from '../../services/adminService';
import { formatFecha, formatFechaHora } from '../../utils/formatDate';
import type { Reserva, EstadoReserva } from '../../types';

const estadosDisponibles: Array<{
  value: EstadoReserva;
  label: string;
  icon: typeof Check;
  color: string;
}> = [
  { value: 'pendiente', label: 'Pendiente', icon: Clock, color: 'text-yellow-600' },
  { value: 'confirmada', label: 'Confirmar', icon: Check, color: 'text-green-600' },
  { value: 'completada', label: 'Completar', icon: CheckCircle2, color: 'text-blue-600' },
  { value: 'cancelada', label: 'Cancelar', icon: XCircle, color: 'text-red-600' },
  { value: 'no_asistio', label: 'No asistió', icon: Ban, color: 'text-red-600' },
];

const estadoVariante: Record<EstadoReserva, 'default' | 'success' | 'warning' | 'danger' | 'info' | 'rojo'> = {
  pendiente: 'warning',
  confirmada: 'success',
  cancelada: 'danger',
  completada: 'info',
  no_asistio: 'danger',
};

const estadoLabel: Record<EstadoReserva, string> = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  cancelada: 'Cancelada',
  completada: 'Completada',
  no_asistio: 'No asistió',
};

export default function AdminReservas() {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [cargando, setCargando] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState<string>('');
  const [actualizando, setActualizando] = useState<string | null>(null);

  const cargar = async () => {
    setCargando(true);
    try {
      const data = await adminService.listarReservas(
        filtroEstado ? { estado: filtroEstado } : undefined
      );
      setReservas(data);
    } catch (err) {
      toast.error('Error al cargar reservas');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroEstado]);

  const handleCambiarEstado = async (id: string, estado: EstadoReserva) => {
    setActualizando(id);
    try {
      await adminService.actualizarEstadoReserva(id, estado);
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
            Reservas
          </h1>
          <p className="text-marron/60 text-sm">
            {reservas.length} reserva{reservas.length !== 1 ? 's' : ''} en total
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
            Todas
          </button>
          {Object.entries(estadoLabel).map(([value, label]) => (
            <button
              key={value}
              onClick={() => setFiltroEstado(value)}
              className={[
                'px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                filtroEstado === value
                  ? 'bg-rojo text-crema'
                  : 'bg-crema/40 text-marron-oscuro hover:bg-crema/70',
              ].join(' ')}
            >
              {label}
            </button>
          ))}
        </div>
      </Card>

      {/* Lista */}
      {cargando ? (
        <div className="py-12">
          <Spinner size="lg" texto="Cargando reservas..." />
        </div>
      ) : reservas.length === 0 ? (
        <Card padding="lg" className="text-center py-12">
          <CalendarCheck className="w-12 h-12 mx-auto text-marron/30 mb-3" />
          <p className="font-bold text-marron-oscuro mb-1">
            No hay reservas
          </p>
          <p className="text-sm text-marron/60">
            {filtroEstado
              ? 'No hay reservas con ese estado'
              : 'Aún no hay reservas registradas'}
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {reservas.map((reserva, i) => (
            <motion.div
              key={reserva.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
            >
              <Card padding="lg">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-marron-oscuro">
                        {reserva.codigo}
                      </p>
                      <Badge variant={estadoVariante[reserva.estado]}>
                        {estadoLabel[reserva.estado]}
                      </Badge>
                      {reserva.esEventoPrivado && (
                        <Badge variant="rojo">
                          {reserva.tipoEvento || 'Evento privado'}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-marron/50">
                      Creada el {formatFechaHora(reserva.fechaCreacion)}
                    </p>
                  </div>
                </div>

                {/* Info del cliente */}
                <div className="grid sm:grid-cols-3 gap-3 mb-4">
                  <div className="bg-crema/40 rounded-xl p-3">
                    <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider mb-1">
                      Cliente
                    </p>
                    <p className="text-sm font-bold text-marron-oscuro flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {reserva.nombre}
                    </p>
                  </div>
                  <div className="bg-crema/40 rounded-xl p-3">
                    <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider mb-1">
                      Contacto
                    </p>
                    <div className="space-y-0.5">
                      <p className="text-xs text-marron/70 flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {reserva.telefono}
                      </p>
                      <p className="text-xs text-marron/70 flex items-center gap-1 truncate">
                        <Mail className="w-3 h-3 shrink-0" />
                        <span className="truncate">{reserva.email}</span>
                      </p>
                    </div>
                  </div>
                  <div className="bg-crema/40 rounded-xl p-3">
                    <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider mb-1">
                      Mesa asignada
                    </p>
                    <p className="text-sm font-bold text-marron-oscuro">
                      {reserva.mesa
                        ? `${reserva.mesa.numero} · ${reserva.mesa.zona}`
                        : 'Por asignar'}
                    </p>
                  </div>
                </div>

                {/* Datos de la reserva */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div>
                    <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider mb-1">
                      Fecha
                    </p>
                    <p className="text-sm font-bold text-marron-oscuro flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-rojo" />
                      {formatFecha(reserva.fecha)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider mb-1">
                      Hora
                    </p>
                    <p className="text-sm font-bold text-marron-oscuro flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-rojo" />
                      {reserva.hora}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-marron/50 uppercase tracking-wider mb-1">
                      Personas
                    </p>
                    <p className="text-sm font-bold text-marron-oscuro flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-rojo" />
                      {reserva.personas}
                    </p>
                  </div>
                </div>

                {reserva.notas && (
                  <div className="text-xs text-marron/60 italic mb-4 bg-yellow-50 rounded-lg p-3">
                    "{reserva.notas}"
                  </div>
                )}

                {/* Acciones */}
                <div className="pt-4 border-t border-marron/10">
                  <p className="text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
                    Cambiar estado
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {estadosDisponibles.map((e) => {
                      const Icon = e.icon;
                      return (
                        <button
                          key={e.value}
                          disabled={
                            actualizando === reserva.id ||
                            reserva.estado === e.value
                          }
                          onClick={() =>
                            handleCambiarEstado(reserva.id, e.value)
                          }
                          className={[
                            'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed',
                            reserva.estado === e.value
                              ? 'bg-marron-oscuro text-crema'
                              : `bg-crema/40 hover:bg-marron-oscuro hover:text-crema ${e.color}`,
                          ].join(' ')}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          {e.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
