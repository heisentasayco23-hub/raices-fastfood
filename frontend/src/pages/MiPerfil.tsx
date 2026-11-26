import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Mail, Phone, Calendar, ShoppingBag, CalendarCheck,
  LogOut, Clock, XCircle, AlertCircle, MapPin, Users,
  Edit, CreditCard, Save, X
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Spinner from '../components/ui/Spinner';
import Input from '../components/ui/Input';
import { useAuthStore } from '../store/useAuthStore';
import { usePedidosStore } from '../store/usePedidosStore';
import { useReservasStore } from '../store/useReservasStore';
import { formatCurrency } from '../utils/formatCurrency';
import { formatFecha } from '../utils/formatDate';
import type { EstadoPedido, EstadoReserva } from '../types';
import { usuarioService } from '../services/usuarioService';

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
  const { pedidos, cargando: cargandoPedidos, cargarMisPedidos } = usePedidosStore();
  const { reservas, cargando: cargandoReservas, cargarMisReservas, cancelarReserva } = useReservasStore();

  const [tabActiva, setTabActiva] = useState<'pedidos' | 'reservas'>('pedidos');

  // Estados para el Modal de Edición
  const [modalEditarAbierto, setModalEditarAbierto] = useState(false);
  const [editNombre, setEditNombre] = useState('');
  const [editTelefono, setEditTelefono] = useState('');
  const [editDni, setEditDni] = useState('');
  const [guardando, setGuardando] = useState(false);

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

  const handleAbrirModal = () => {
    if (usuario) {
      setEditNombre(usuario.nombre || '');
      setEditTelefono(usuario.telefono || '');
      setEditDni(usuario.dni || '');
    }
    setModalEditarAbierto(true);
  };

  const handleGuardarPerfil = async () => {
    setGuardando(true);
    try {
      await usuarioService.actualizarPerfil({
        nombre: editNombre,
        telefono: editTelefono,
        dni: editDni,
      });
      await actualizarPerfil();
      toast.success('Perfil actualizado correctamente');
      setModalEditarAbierto(false);
    } catch {
      toast.error('Error al actualizar el perfil');
    } finally {
      setGuardando(false);
    }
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
      {/* Header del Perfil */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card padding="lg" className="mb-6 shadow-xl border-marron/10 bg-white">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rojo to-naranja flex items-center justify-center text-crema text-4xl font-bold shadow-lg shrink-0">
              {usuario.nombre.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1 min-w-0 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-marron-oscuro mb-1 truncate">
                    {usuario.nombre}
                  </h1>
                  {usuario.rol === 'admin' && (
                    <Badge variant="rojo" className="mb-2">Administrador</Badge>
                  )}
                </div>
                <div className="flex flex-wrap justify-center sm:justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={handleAbrirModal} iconoIzquierda={<Edit className="w-4 h-4" />}>
                    Editar Perfil
                  </Button>
                  {usuario.rol === 'admin' && (
                    <Button variant="primary" size="sm" onClick={() => navigate('/admin')}>
                      Panel Admin
                    </Button>
                  )}
                  <Button variant="danger" size="sm" onClick={handleLogout} iconoIzquierda={<LogOut className="w-4 h-4" />}>
                    Salir
                  </Button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-marron/70 mt-4">
                <span className="flex items-center justify-center sm:justify-start gap-2">
                  <Mail className="w-4 h-4 text-rojo" /> {usuario.email}
                </span>
                <span className="flex items-center justify-center sm:justify-start gap-2">
                  <Phone className="w-4 h-4 text-rojo" /> {usuario.telefono || 'Sin teléfono'}
                </span>
                <span className="flex items-center justify-center sm:justify-start gap-2">
                  <CreditCard className="w-4 h-4 text-rojo" /> DNI: {usuario.dni || 'No registrado'}
                </span>
                <span className="flex items-center justify-center sm:justify-start gap-2">
                  <Calendar className="w-4 h-4 text-rojo" /> Desde {formatFecha(usuario.fechaRegistro)}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTabActiva('pedidos')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
            tabActiva === 'pedidos' ? 'bg-rojo text-crema shadow-lg shadow-rojo/30' : 'bg-white text-marron-oscuro border border-marron/10 hover:border-rojo/30'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          Mis Pedidos
          {pedidos.length > 0 && <span className="bg-white/30 px-1.5 rounded-full text-xs">{pedidos.length}</span>}
        </button>
        <button
          onClick={() => setTabActiva('reservas')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
            tabActiva === 'reservas' ? 'bg-rojo text-crema shadow-lg shadow-rojo/30' : 'bg-white text-marron-oscuro border border-marron/10 hover:border-rojo/30'
          }`}
        >
          <CalendarCheck className="w-4 h-4" />
          Mis Reservas
          {reservas.length > 0 && <span className="bg-white/30 px-1.5 rounded-full text-xs">{reservas.length}</span>}
        </button>
      </div>

      {/* Contenido de las Tabs */}
      <AnimatePresence mode="wait">
        {tabActiva === 'pedidos' && (
          <motion.div key="pedidos" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
            {cargandoPedidos ? (
              <div className="py-12"><Spinner texto="Cargando pedidos..." /></div>
            ) : pedidos.length === 0 ? (
              <Card padding="lg" className="text-center py-16">
                <ShoppingBag className="w-16 h-16 mx-auto text-marron/20 mb-4" />
                <p className="font-bold text-marron-oscuro text-lg mb-2">Aún no tienes pedidos</p>
                <p className="text-sm text-marron/60 mb-6">Tus pedidos de los últimos 30 días aparecerán aquí</p>
                <Button onClick={() => navigate('/menu')}>Ver Menú</Button>
              </Card>
            ) : (
              pedidos.map((pedido) => (
                <Card key={pedido.id} padding="lg" className="hover:border-rojo/30 transition-colors">
                  <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
                    <div>
                      <p className="font-bold text-marron-oscuro text-lg">{pedido.codigo}</p>
                      <p className="text-xs text-marron/60 flex items-center gap-1.5 mt-1">
                        <Clock className="w-3.5 h-3.5" /> {formatFecha(pedido.fechaPedido)} a las {new Date(pedido.fechaPedido).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <div className="flex sm:flex-col items-start sm:items-end gap-2">
                      <Badge variant={estadoPedidoVariante[pedido.estado]}>{estadoPedidoLabel[pedido.estado]}</Badge>
                      <p className="text-lg font-bold text-rojo">{formatCurrency(Number(pedido.total))}</p>
                    </div>
                  </div>

                  <div className="bg-crema/20 rounded-xl p-4 space-y-2 mb-4 text-sm">
                    {pedido.detalles.map((d) => (
                      <div key={d.id} className="flex justify-between text-marron/70">
                        <span>{d.cantidad}× {d.nombreProducto}</span>
                        <span className="font-semibold text-marron-oscuro">{formatCurrency(Number(d.subtotal))}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 text-xs text-marron/60">
                    {pedido.tipo === 'delivery' && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Delivery</span>}
                    {pedido.tipo === 'llevar' && <span className="flex items-center gap-1"><ShoppingBag className="w-3.5 h-3.5" /> Para llevar</span>}
                    {pedido.tipo === 'mesa' && <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Mesa {pedido.mesa}</span>}
                    <span className="text-marron/30">•</span>
                    <span className="uppercase">{pedido.metodoPago}</span>
                  </div>
                </Card>
              ))
            )}
          </motion.div>
        )}

        {tabActiva === 'reservas' && (
          <motion.div key="reservas" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
            {cargandoReservas ? (
              <div className="py-12"><Spinner texto="Cargando reservas..." /></div>
            ) : reservas.length === 0 ? (
              <Card padding="lg" className="text-center py-16">
                <CalendarCheck className="w-16 h-16 mx-auto text-marron/20 mb-4" />
                <p className="font-bold text-marron-oscuro text-lg mb-2">Aún no tienes reservas</p>
                <p className="text-sm text-marron/60 mb-6">Reserva tu mesa y aparecerá aquí</p>
                <Button onClick={() => navigate('/reservas')}>Hacer una reserva</Button>
              </Card>
            ) : (
              reservas.map((reserva) => {
                const puedeCancelar = reserva.estado === 'pendiente' || reserva.estado === 'confirmada';
                return (
                  <Card key={reserva.id} padding="lg" className="hover:border-rojo/30 transition-colors">
                    <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
                      <div>
                        <p className="font-bold text-marron-oscuro text-lg">{reserva.codigo}</p>
                        <p className="text-xs text-marron/60 mt-1">Creada el {formatFecha(reserva.fechaCreacion)}</p>
                      </div>
                      <Badge variant={estadoReservaVariante[reserva.estado]}>{estadoReservaLabel[reserva.estado]}</Badge>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                      <div className="bg-crema/30 rounded-xl p-3 text-center">
                        <p className="text-[0.65rem] font-bold text-marron/50 uppercase mb-1">Fecha</p>
                        <p className="text-sm font-bold text-marron-oscuro">{formatFecha(reserva.fecha)}</p>
                      </div>
                      <div className="bg-crema/30 rounded-xl p-3 text-center">
                        <p className="text-[0.65rem] font-bold text-marron/50 uppercase mb-1">Hora</p>
                        <p className="text-sm font-bold text-marron-oscuro">{reserva.hora}</p>
                      </div>
                      <div className="bg-crema/30 rounded-xl p-3 text-center">
                        <p className="text-[0.65rem] font-bold text-marron/50 uppercase mb-1">Personas</p>
                        <p className="text-sm font-bold text-marron-oscuro">{reserva.personas}</p>
                      </div>
                      <div className="bg-crema/30 rounded-xl p-3 text-center">
                        <p className="text-[0.65rem] font-bold text-marron/50 uppercase mb-1">Mesa</p>
                        <p className="text-sm font-bold text-marron-oscuro">{reserva.mesa?.numero || 'Por asignar'}</p>
                      </div>
                    </div>

                    {reserva.notas && <p className="text-sm text-marron/60 italic mb-4 bg-white p-3 rounded-lg border border-marron/5">"{reserva.notas}"</p>}

                    {puedeCancelar && (
                      <div className="pt-4 border-t border-marron/10 flex justify-end">
                        <Button variant="outline" size="sm" onClick={() => handleCancelarReserva(reserva.id)} className="border-red-200 text-red-600 hover:bg-red-50" iconoIzquierda={<XCircle className="w-4 h-4" />}>
                          Cancelar reserva
                        </Button>
                      </div>
                    )}
                  </Card>
                );
              })
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL PARA EDITAR PERFIL */}
      <AnimatePresence>
        {modalEditarAbierto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalEditarAbierto(false)} className="absolute inset-0 bg-marron-oscuro/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-marron-oscuro">Editar Perfil</h2>
                <button onClick={() => setModalEditarAbierto(false)} className="p-2 text-marron/50 hover:text-rojo bg-crema/30 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <Input label="Nombre completo" value={editNombre} onChange={(e) => setEditNombre(e.target.value)} iconoIzquierda={<User className="w-4 h-4" />} />
                <Input label="Teléfono / WhatsApp" value={editTelefono} onChange={(e) => setEditTelefono(e.target.value)} iconoIzquierda={<Phone className="w-4 h-4" />} placeholder="+51 999 999 999" />
                <Input label="DNI" value={editDni} onChange={(e) => setEditDni(e.target.value.replace(/\D/g, '').slice(0, 8))} iconoIzquierda={<CreditCard className="w-4 h-4" />} placeholder="8 dígitos" maxLength={8} />

                {/* Uso del AlertCircle para no eliminarlo */}
                <div className="flex items-start gap-2 text-xs text-marron/60 bg-yellow-50 p-3 rounded-lg border border-yellow-100">
                  <AlertCircle className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
                  <p>Agregar tu DNI nos ayuda a agilizar la facturación y validar tu identidad en futuras compras.</p>
                </div>

                <div className="pt-4 flex gap-3">
                  <Button variant="outline" onClick={() => setModalEditarAbierto(false)} className="flex-1">Cancelar</Button>
                  <Button onClick={handleGuardarPerfil} cargando={guardando} className="flex-1" iconoIzquierda={<Save className="w-4 h-4" />}>Guardar</Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
