import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  RefreshCw,
  Search,
  User as UserIcon,
  Mail,
  Phone,
  Calendar,
  ShoppingBag,
  CalendarCheck,
  ShieldCheck,
  UserX,
  UserCheck,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import { adminService } from '../../services/adminService';
import { formatFecha } from '../../utils/formatDate';
import type { Usuario } from '../../types';

interface UsuarioConCount extends Usuario {
  _count?: {
    pedidos: number;
    reservas: number;
  };
}

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState<UsuarioConCount[]>([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [actualizando, setActualizando] = useState<string | null>(null);

  const cargar = async () => {
    setCargando(true);
    try {
      const data = await adminService.listarUsuarios();
      setUsuarios(data);
    } catch (err) {
      toast.error('Error al cargar usuarios');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleToggleActivo = async (id: string, nombre: string, activo: boolean) => {
    const accion = activo ? 'desactivar' : 'activar';
    if (!confirm(`¿${accion.charAt(0).toUpperCase() + accion.slice(1)} a ${nombre}?`)) {
      return;
    }
    setActualizando(id);
    try {
      await adminService.toggleActivoUsuario(id);
      toast.success(`Usuario ${activo ? 'desactivado' : 'activado'}`);
      await cargar();
    } catch (err) {
      toast.error('Error al actualizar usuario');
    } finally {
      setActualizando(null);
    }
  };

  const filtrados = usuarios.filter(
    (u) =>
      u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  const stats = {
    total: usuarios.length,
    clientes: usuarios.filter((u) => u.rol === 'cliente').length,
    admins: usuarios.filter((u) => u.rol === 'admin').length,
    activos: usuarios.filter((u) => u.activo).length,
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-marron-oscuro mb-1">
            Usuarios
          </h1>
          <p className="text-marron/60 text-sm">
            {stats.total} usuario{stats.total !== 1 ? 's' : ''} registrado{stats.total !== 1 ? 's' : ''}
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

      {/* Stats rápidas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Card padding="md">
          <p className="text-xs font-bold text-marron/50 uppercase tracking-wider mb-1">
            Total
          </p>
          <p className="text-2xl font-bold text-marron-oscuro">
            {stats.total}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-xs font-bold text-marron/50 uppercase tracking-wider mb-1">
            Clientes
          </p>
          <p className="text-2xl font-bold text-blue-600">{stats.clientes}</p>
        </Card>
        <Card padding="md">
          <p className="text-xs font-bold text-marron/50 uppercase tracking-wider mb-1">
            Admins
          </p>
          <p className="text-2xl font-bold text-rojo">{stats.admins}</p>
        </Card>
        <Card padding="md">
          <p className="text-xs font-bold text-marron/50 uppercase tracking-wider mb-1">
            Activos
          </p>
          <p className="text-2xl font-bold text-green-600">{stats.activos}</p>
        </Card>
      </div>

      {/* Búsqueda */}
      <div className="mb-6">
        <Input
          placeholder="Buscar por nombre o email..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          iconoIzquierda={<Search className="w-4 h-4" />}
        />
      </div>

      {/* Lista */}
      {cargando ? (
        <div className="py-12">
          <Spinner size="lg" texto="Cargando usuarios..." />
        </div>
      ) : filtrados.length === 0 ? (
        <Card padding="lg" className="text-center py-12">
          <Users className="w-12 h-12 mx-auto text-marron/30 mb-3" />
          <p className="font-bold text-marron-oscuro mb-1">
            No hay usuarios
          </p>
          <p className="text-sm text-marron/60">
            {busqueda
              ? 'No se encontraron usuarios con esa búsqueda'
              : 'Aún no hay usuarios registrados'}
          </p>
        </Card>
      ) : (
        <div className="grid gap-3">
          {filtrados.map((user, i) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
            >
              <Card padding="md" className={!user.activo ? 'opacity-60' : ''}>
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  {/* Avatar */}
                  <div
                    className={[
                      'w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold shrink-0',
                      user.rol === 'admin'
                        ? 'bg-gradient-to-br from-rojo to-naranja text-crema'
                        : 'bg-crema/60 text-marron-oscuro',
                    ].join(' ')}
                  >
                    {user.nombre.charAt(0).toUpperCase()}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <p className="font-bold text-marron-oscuro">
                        {user.nombre}
                      </p>
                      {user.rol === 'admin' && (
                        <Badge variant="rojo">
                          <ShieldCheck className="w-3 h-3 mr-1 inline" />
                          Admin
                        </Badge>
                      )}
                      {!user.activo && <Badge variant="danger">Inactivo</Badge>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-marron/60">
                      <span className="flex items-center gap-1.5 truncate">
                        <Mail className="w-3 h-3 shrink-0" />
                        <span className="truncate">{user.email}</span>
                      </span>
                      {user.telefono && (
                        <span className="flex items-center gap-1.5">
                          <Phone className="w-3 h-3" />
                          {user.telefono}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        Desde {formatFecha(user.fechaRegistro)}
                      </span>
                    </div>

                    {user._count && (
                      <div className="flex gap-3 mt-3 text-xs">
                        <span className="flex items-center gap-1 bg-crema/40 rounded-lg px-2.5 py-1 font-bold text-marron-oscuro">
                          <ShoppingBag className="w-3 h-3" />
                          {user._count.pedidos} pedidos
                        </span>
                        <span className="flex items-center gap-1 bg-crema/40 rounded-lg px-2.5 py-1 font-bold text-marron-oscuro">
                          <CalendarCheck className="w-3 h-3" />
                          {user._count.reservas} reservas
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Acciones */}
                  {user.rol !== 'admin' && (
                    <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                      <Button
                        size="sm"
                        variant={user.activo ? 'outline' : 'primary'}
                        onClick={() =>
                          handleToggleActivo(user.id, user.nombre, user.activo)
                        }
                        disabled={actualizando === user.id}
                        iconoIzquierda={
                          user.activo ? (
                            <UserX className="w-3.5 h-3.5" />
                          ) : (
                            <UserCheck className="w-3.5 h-3.5" />
                          )
                        }
                        className={
                          user.activo
                            ? 'border-red-300 text-red-600 hover:bg-red-50'
                            : ''
                        }
                      >
                        {user.activo ? 'Desactivar' : 'Activar'}
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
