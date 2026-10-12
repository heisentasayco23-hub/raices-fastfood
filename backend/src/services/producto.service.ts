import { PrismaClient } from '@prisma/client';
import { prisma } from '../config/prisma.js';

interface FiltrosProducto {
  categoriaId?: string;
  destacado?: boolean;
  disponible?: boolean;
  busqueda?: string;
}

export class ProductoService {
  /**
   * Listar productos con filtros opcionales
   */
  static async listar(filtros: FiltrosProducto = {}) {
    const { categoriaId, destacado, disponible = true, busqueda } = filtros;

    return prisma.producto.findMany({
      where: {
        disponible,
        ...(categoriaId && { categoriaId }),
        ...(destacado !== undefined && { destacado }),
        ...(busqueda && {
          OR: [
            { nombre: { contains: busqueda, mode: 'insensitive' } },
            { descripcion: { contains: busqueda, mode: 'insensitive' } },
          ],
        }),
      },
      include: {
        categoria: {
          select: {
            id: true,
            nombre: true,
            slug: true,
          },
        },
      },
      orderBy: [{ orden: 'asc' }, { nombre: 'asc' }],
    });
  }

  /**
   * Obtener un producto por ID con sus calificaciones
   */
  static async obtenerPorId(id: string) {
    const producto = await prisma.producto.findUnique({
      where: { id },
      include: {
        categoria: true,
        calificaciones: {
          include: {
            usuario: {
              select: {
                id: true,
                nombre: true,
              },
            },
          },
          orderBy: { fecha: 'desc' },
          take: 10,
        },
      },
    });

    if (!producto) {
      throw new Error('Producto no encontrado');
    }

    // Calcular promedio de calificaciones
    const totalCalificaciones = producto.calificaciones.length;
    const promedioCalificacion =
      totalCalificaciones > 0
        ? producto.calificaciones.reduce((acc, c) => acc + c.puntuacion, 0) /
          totalCalificaciones
        : 0;

    return {
      ...producto,
      totalCalificaciones,
      promedioCalificacion: Number(promedioCalificacion.toFixed(1)),
    };
  }

  /**
   * Listar productos destacados
   */
  static async listarDestacados(limit: number = 8) {
    return prisma.producto.findMany({
      where: {
        disponible: true,
        destacado: true,
      },
      include: {
        categoria: {
          select: {
            id: true,
            nombre: true,
            slug: true,
          },
        },
      },
      take: limit,
      orderBy: { orden: 'asc' },
    });
  }
}
