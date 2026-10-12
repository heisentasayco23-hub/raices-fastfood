import { PrismaClient } from '@prisma/client';
import { prisma } from '../config/prisma.js';

interface ItemPedido {
  productoId: string;
  cantidad: number;
  notas?: string;
}

interface CrearPedidoData {
  usuarioId: string;
  tipo: 'delivery' | 'llevar' | 'mesa';
  items: ItemPedido[];
  direccion?: string;
  referencia?: string;
  mesa?: string;
  notas?: string;
  metodoPago: 'efectivo' | 'yape' | 'transferencia';
  codigoPromo?: string;
}

export class PedidoService {
  /**
   * Generar código único para el pedido
   */
  private static async generarCodigo(): Promise<string> {
    const count = await prisma.pedido.count();
    const numero = String(count + 1).padStart(4, '0');
    return `RZ-${numero}`;
  }

  /**
   * Crear un nuevo pedido
   */
  static async crear(data: CrearPedidoData) {
    // Validar que haya items
    if (!data.items || data.items.length === 0) {
      throw new Error('El pedido debe tener al menos un producto');
    }

    // Obtener los productos con sus precios reales
    const productosIds = data.items.map((i) => i.productoId);
    const productos = await prisma.producto.findMany({
      where: { id: { in: productosIds } },
    });

    if (productos.length !== productosIds.length) {
      throw new Error('Uno o más productos no existen');
    }

    // Verificar disponibilidad y calcular subtotal
    let subtotal = 0;
    const detalles = data.items.map((item) => {
      const producto = productos.find((p) => p.id === item.productoId)!;

      if (!producto.disponible) {
        throw new Error(`El producto "${producto.nombre}" no está disponible`);
      }

      const precioUnitario = Number(producto.precio);
      const subtotalItem = precioUnitario * item.cantidad;
      subtotal += subtotalItem;

      return {
        productoId: producto.id,
        nombreProducto: producto.nombre,
        cantidad: item.cantidad,
        precioUnitario,
        subtotal: subtotalItem,
        notas: item.notas,
      };
    });

    // Mínimo de pedido
    const MINIMO_PEDIDO = 30;
    if (subtotal < MINIMO_PEDIDO) {
      throw new Error(`El pedido mínimo es de S/ ${MINIMO_PEDIDO}`);
    }

    // Costo de delivery (por confirmar, de momento S/ 0)
    const costoDelivery = data.tipo === 'delivery' ? 0 : 0;

    // Aplicar código promocional si existe
    let descuento = 0;
    if (data.codigoPromo) {
      const codigo = await prisma.codigoPromocional.findUnique({
        where: { codigo: data.codigoPromo },
      });

      if (!codigo || !codigo.activo) {
        throw new Error('Código promocional inválido o expirado');
      }

      const ahora = new Date();
      if (ahora < codigo.fechaInicio || ahora > codigo.fechaFin) {
        throw new Error('El código promocional no está vigente');
      }

      if (codigo.usosMaximos && codigo.usosActuales >= codigo.usosMaximos) {
        throw new Error('El código promocional ya no tiene usos disponibles');
      }

      if (codigo.montoMinimo && subtotal < Number(codigo.montoMinimo)) {
        throw new Error(
          `El monto mínimo para este código es S/ ${codigo.montoMinimo}`
        );
      }

      if (codigo.descuentoPorcentaje) {
        descuento = (subtotal * codigo.descuentoPorcentaje) / 100;
      } else if (codigo.descuentoMonto) {
        descuento = Number(codigo.descuentoMonto);
      }

      // Actualizar usos
      await prisma.codigoPromocional.update({
        where: { id: codigo.id },
        data: { usosActuales: codigo.usosActuales + 1 },
      });
    }

    // Calcular total
    const total = subtotal + costoDelivery - descuento;

    // Generar código
    const codigo = await this.generarCodigo();

    // Crear pedido con sus detalles (transacción)
    const pedido = await prisma.pedido.create({
      data: {
        codigo,
        usuarioId: data.usuarioId,
        tipo: data.tipo,
        estado: 'pendiente',
        subtotal,
        costoDelivery,
        descuento,
        total,
        direccion: data.direccion,
        referencia: data.referencia,
        mesa: data.mesa,
        notas: data.notas,
        metodoPago: data.metodoPago,
        codigoPromo: data.codigoPromo,
        detalles: {
          create: detalles,
        },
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

  /**
   * Listar pedidos del usuario (últimos 30 días)
   */
  static async listarDelUsuario(usuarioId: string) {
    const hace30Dias = new Date();
    hace30Dias.setDate(hace30Dias.getDate() - 30);

    return prisma.pedido.findMany({
      where: {
        usuarioId,
        fechaPedido: { gte: hace30Dias },
      },
      include: {
        detalles: true,
      },
      orderBy: { fechaPedido: 'desc' },
    });
  }

  /**
   * Obtener un pedido por ID
   */
  static async obtenerPorId(id: string, usuarioId?: string) {
    const pedido = await prisma.pedido.findUnique({
      where: { id },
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

    if (!pedido) {
      throw new Error('Pedido no encontrado');
    }

    // Si se pasa usuarioId, verificar que sea el dueño
    if (usuarioId && pedido.usuarioId !== usuarioId) {
      throw new Error('No tienes permiso para ver este pedido');
    }

    return pedido;
  }
}
