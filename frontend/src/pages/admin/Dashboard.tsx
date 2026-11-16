import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  CalendarCheck,
  Users,
  Package,
  TrendingUp,
  DollarSign,
  Clock,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import Badge from '../../components/ui/Badge';
import { adminService } from '../../services/adminService';
import { formatCurrency } from '../../utils/formatCurrency';

interface Estadisticas {
  totalPedidos: number;
  pedidosHoy: number;
  totalReservas: number;
  reservasPendientes: number;
  totalUsuarios: number;
  totalProductos: number;
  ventasHoy: number;
  ventasTotales: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Estadisticas | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await adminService.estadisticas();
        setStats(data);
      } catch (err) {
        console.error(err);
        setError('Error al cargar estadísticas');
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  if (cargando) {
    return (
      <div className="py-20">
        <Spinner size="lg" texto="Cargando dashboard..." />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <Card padding="lg" className="text-center py-12">
        <AlertCircle className="w-12 h-12 mx-auto text-rojo mb-3" />
        <p className="font-bold text-marron-oscuro mb-1">{error}</p>
      </Card>
    );
  }

  const cards = [
    {
      titulo: 'Ventas Hoy',
      valor: formatCurrency(stats.ventasHoy),
      icon: DollarSign,
      color: 'bg-green-100 text-green-600',
      subtitulo: `${stats.pedidosHoy} pedido${stats.pedidosHoy !== 1 ? 's' : ''}`,
    },
    {
      titulo: 'Ventas Totales',
      valor: formatCurrency(stats.ventasTotales),
      icon: TrendingUp,
      color: 'bg-blue-100 text-blue-600',
      subtitulo: `${stats.totalPedidos} pedidos acumulados`,
    },
    {
      titulo: 'Reservas Pendientes',
      valor: String(stats.reservasPendientes),
      icon: Clock,
      color: 'bg-yellow-100 text-yellow-700',
      subtitulo: `${stats.totalReservas} en total`,
      alerta: stats.reservasPendientes > 0,
    },
    {
      titulo: 'Clientes',
      valor: String(stats.totalUsuarios),
      icon: Users,
      color: 'bg-purple-100 text-purple-600',
      subtitulo: 'usuarios activos',
    },
  ];

  const accesos = [
    {
      to: '/admin/pedidos',
      titulo: 'Gestionar Pedidos',
      descripcion: `${stats.pedidosHoy} pedido${stats.pedidosHoy !== 1 ? 's' : ''} hoy`,
      icon: ShoppingBag,
    },
    {
      to: '/admin/reservas',
      titulo: 'Gestionar Reservas',
      descripcion: `${stats.reservasPendientes} pendiente${stats.reservasPendientes !== 1 ? 's' : ''}`,
      icon: CalendarCheck,
      alerta: stats.reservasPendientes > 0,
    },
    {
      to: '/admin/productos',
      titulo: 'Gestionar Productos',
      descripcion: `${stats.totalProductos} en catálogo`,
      icon: Package,
    },
    {
      to: '/admin/usuarios',
      titulo: 'Gestionar Usuarios',
      descripcion: `${stats.totalUsuarios} registrados`,
      icon: Users,
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-marron-oscuro mb-2">
          Dashboard
        </h1>
        <p className="text-marron/60">
          Resumen general del negocio en tiempo real
        </p>
      </div>

      {/* Cards de estadísticas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.titulo}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card padding="lg" hover className="relative h-full">
                {card.alerta && (
                  <div className="absolute top-3 right-3">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
                    </span>
                  </div>
                )}
                <div
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl ${card.color} mb-3`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-marron/50 uppercase tracking-wider mb-1">
                  {card.titulo}
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-marron-oscuro mb-1 truncate">
                  {card.valor}
                </p>
                <p className="text-xs text-marron/60">{card.subtitulo}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Accesos rápidos */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-marron-oscuro mb-4">
          Accesos rápidos
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {accesos.map((acceso) => {
            const Icon = acceso.icon;
            return (
              <Link key={acceso.to} to={acceso.to}>
                <Card padding="lg" hover className="h-full relative">
                  {acceso.alerta && (
                    <div className="absolute top-4 right-4">
                      <Badge variant="warning">Acción</Badge>
                    </div>
                  )}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-rojo/10 text-rojo">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="font-bold text-marron-oscuro mb-1">
                    {acceso.titulo}
                  </p>
                  <p className="text-xs text-marron/60 mb-3">
                    {acceso.descripcion}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rojo">
                    Ir <ArrowRight className="w-3 h-3" />
                  </span>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Info del sistema */}
      <Card padding="lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-marron-oscuro mb-1">
              Sistema operativo
            </p>
            <p className="text-sm text-marron/60">
              Todos los servicios funcionando correctamente
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm font-bold text-green-700">En línea</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
