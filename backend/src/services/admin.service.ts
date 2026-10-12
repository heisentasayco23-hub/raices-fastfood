import { prisma } from '../config/prisma.js';

export class AdminService {
  // ==========================================
  // DASHBOARD - ESTADÍSTICAS
  // ==========================================
  static async obtenerEstadisticas() {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const [
      totalPedidos,
      pedidosHoy,
      totalReservas,
      reservasPendientes,
      totalUsuarios,
      totalProductos,
      ventasHoy,
      ventasTotales,
    ] = await Promise.all([
      prisma.pedido.count(),
      prisma.pedido.count({ where: { fechaPedido: { gte: hoy } } }),
      prisma.reserva.count(),
      prisma.reserva.count({ where: { estado: 'pendiente' } }),
      prisma.usuario.count({ where: { rol: 'cliente' } }),
      prisma.producto.count(),
      prisma.pedido.aggregate({
        where: { fechaPedido: { gte: hoy }, estado: { not: 'cancelado' } },
        _sum: { total: true },
      }),
      prisma.pedido.aggregate({
        where: { estado: { not: 'cancelado' } },
        _sum: { total: true },
      }),
    ]);

    return {
      totalPedidos,
      pedidosHoy,
      totalReservas,
      reservasPendientes,
      totalUsuarios,
      totalProductos,
      ventasHoy: Number(ventasHoy._sum.total || 0),
      ventasTotales: Number(ventasTotales._sum.total || 0),
    };
  }

  // ==========================================
  // PEDIDOS
  // ==========================================
  static async listarTodosLosPedidos(filtros?: {
    estado?: string;
    desde?: string;
    hasta?: string;
  }) {
    const { estado, desde, hasta } = filtros || {};

    return prisma.pedido.findMany({
      where: {
        ...(estado && { estado }),
        ...(desde && { fechaPedido: { gte: new Date(desde) } }),
        ...(hasta && { fechaPedido: { lte: new Date(hasta) } }),
      },
      include: {
        usuario: {
          select: { id: true, nombre: true, email: true, telefono: true },
        },
        detalles: true,
      },
      orderBy: { fechaPedido: 'desc' },
    });
  }

  static async actualizarEstadoPedido(id: string, estado: string) {
    const estadosValidos = [
      'pendiente',
      'confirmado',
      'en_preparacion',
      'listo',
      'en_camino',
      'entregado',
      'cancelado',
    ];

    if (!estadosValidos.includes(estado)) {
      throw new Error('Estado inválido');
    }

    const pedido = await prisma.pedido.update({
      where: { id },
      data: {
        estado,
        ...(estado === 'entregado' && { fechaEntrega: new Date() }),
      },
      include: {
        detalles: true,
        usuario: {
          select: {
            id: true,
            nombre: true,
            email: true,
            telefono: true,
          },
        },
      },
    });

    return pedido;
  }

  // ==========================================
  // RESERVAS
  // ==========================================
  static async listarTodasLasReservas(filtros?: {
    estado?: string;
    desde?: string;
    hasta?: string;
  }) {
    const { estado, desde, hasta } = filtros || {};

    return prisma.reserva.findMany({
      where: {
        ...(estado && { estado }),
        ...(desde && { fecha: { gte: new Date(desde) } }),
        ...(hasta && { fecha: { lte: new Date(hasta) } }),
      },
      include: {
        usuario: {
          select: { id: true, nombre: true, email: true, telefono: true },
        },
        mesa: true,
      },
      orderBy: { fecha: 'desc' },
    });
  }

  static async actualizarEstadoReserva(
    id: string,
    estado: string,
    adminId: string
  ) {
    const estadosValidos = [
      'pendiente',
      'confirmada',
      'cancelada',
      'completada',
      'no_asistio',
    ];

    if (!estadosValidos.includes(estado)) {
      throw new Error('Estado inválido');
    }

    const reserva = await prisma.reserva.update({
      where: { id },
      data: {
        estado,
        ...(estado === 'confirmada' && {
          fechaAprobacion: new Date(),
          aprobadoPor: adminId,
        }),
      },
      include: {
        mesa: true,
        usuario: {
          select: {
            id: true,
            nombre: true,
            email: true,
            telefono: true,
          },
        },
      },
    });

    return reserva;
  }

  // ==========================================
  // PRODUCTOS
  // ==========================================
  static async crearProducto(data: any) {
    return prisma.producto.create({
      data,
      include: { categoria: true },
    });
  }

  static async actualizarProducto(id: string, data: any) {
    return prisma.producto.update({
      where: { id },
      data,
      include: { categoria: true },
    });
  }

  static async eliminarProducto(id: string) {
    return prisma.producto.delete({ where: { id } });
  }

  static async toggleDisponibilidadProducto(id: string) {
    const producto = await prisma.producto.findUnique({ where: { id } });
    if (!producto) throw new Error('Producto no encontrado');

    return prisma.producto.update({
      where: { id },
      data: { disponible: !producto.disponible },
    });
  }

  // ==========================================
  // USUARIOS
  // ==========================================
  static async listarUsuarios() {
    return prisma.usuario.findMany({
      select: {
        id: true,
        nombre: true,
        email: true,
        telefono: true,
        rol: true,
        activo: true,
        fechaRegistro: true,
        _count: {
          select: {
            pedidos: true,
            reservas: true,
          },
        },
      },
      orderBy: { fechaRegistro: 'desc' },
    });
  }

  static async toggleActivoUsuario(id: string) {
    const usuario = await prisma.usuario.findUnique({ where: { id } });
    if (!usuario) throw new Error('Usuario no encontrado');

    if (usuario.rol === 'admin') {
      throw new Error('No se puede desactivar a un administrador');
    }

    return prisma.usuario.update({
      where: { id },
      data: { activo: !usuario.activo },
      select: { id: true, nombre: true, email: true, activo: true },
    });
  }
}
