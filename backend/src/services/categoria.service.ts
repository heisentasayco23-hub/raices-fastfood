import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class CategoriaService {
  /**
   * Obtener todas las categorías activas ordenadas
   */
  static async listar() {
    return prisma.categoria.findMany({
      where: { activo: true },
      orderBy: { orden: 'asc' },
      include: {
        _count: {
          select: {
            productos: {
              where: { disponible: true },
            },
          },
        },
      },
    });
  }

  /**
   * Obtener una categoría por slug
   */
  static async obtenerPorSlug(slug: string) {
    const categoria = await prisma.categoria.findUnique({
      where: { slug },
      include: {
        productos: {
          where: { disponible: true },
          orderBy: { orden: 'asc' },
        },
      },
    });

    if (!categoria) {
      throw new Error('Categoría no encontrada');
    }

    return categoria;
  }
}
