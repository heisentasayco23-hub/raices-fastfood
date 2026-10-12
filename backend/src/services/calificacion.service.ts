import { prisma } from '../config/prisma.js';
import { z } from 'zod';

export const calificacionSchema = z.object({
  productoId: z.string().min(1),
  pedidoId: z.string().optional().nullable(),
  puntuacion: z.number().int().min(1).max(5),
  comentario: z.string().max(500).optional().nullable(),
});

export const CalificacionService = {
  async listarPorProducto(productoId: string) {
    return prisma.calificacion.findMany({
      where: { productoId },
      include: {
        usuario: {
          select: { id: true, nombre: true },
        },
      },
      orderBy: { fecha: 'desc' },
    });
  },

  async promedioPorProducto(productoId: string) {
    const result = await prisma.calificacion.aggregate({
      where: { productoId },
      _avg: { puntuacion: true },
      _count: { puntuacion: true },
    });

    return {
      promedio: result._avg.puntuacion ?? 0,
      total: result._count.puntuacion,
    };
  },

  async crear(
    usuarioId: string,
    data: z.infer<typeof calificacionSchema>
  ) {
    // Verificar que el producto existe
    const producto = await prisma.producto.findUnique({
      where: { id: data.productoId },
    });
    if (!producto) throw new Error('Producto no encontrado');

    // Upsert (una calificación por usuario por producto)
    return prisma.calificacion.upsert({
      where: {
        usuarioId_productoId: {
          usuarioId,
          productoId: data.productoId,
        },
      },
      update: {
        puntuacion: data.puntuacion,
        comentario: data.comentario ?? null,
        pedidoId: data.pedidoId ?? null,
      },
      create: {
        usuarioId,
        productoId: data.productoId,
        pedidoId: data.pedidoId ?? null,
        puntuacion: data.puntuacion,
        comentario: data.comentario ?? null,
      },
    });
  },

  async eliminar(usuarioId: string, calificacionId: string) {
    const cal = await prisma.calificacion.findFirst({
      where: { id: calificacionId, usuarioId },
    });
    if (!cal) throw new Error('Calificación no encontrada');

    await prisma.calificacion.delete({ where: { id: calificacionId } });
    return { mensaje: 'Calificación eliminada' };
  },

  async misCalificaciones(usuarioId: string) {
    return prisma.calificacion.findMany({
      where: { usuarioId },
      include: {
        producto: {
          select: { id: true, nombre: true, imagen: true },
        },
      },
      orderBy: { fecha: 'desc' },
    });
  },
};
