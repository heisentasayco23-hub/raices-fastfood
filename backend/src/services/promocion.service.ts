import { prisma } from '../config/prisma.js';
import { z } from 'zod';

// ============ SCHEMAS ============
export const promocionSchema = z.object({
  titulo: z.string().min(3).max(100),
  descripcion: z.string().min(5).max(500),
  tipo: z.enum(['descuento_porcentaje', 'precio_especial', '2x1', 'combo']),
  descuentoPorcentaje: z.number().int().min(1).max(100).optional().nullable(),
  precioEspecial: z.number().positive().optional().nullable(),
  imagen: z.string().max(300).optional().nullable(),
  fechaInicio: z.string().datetime(),
  fechaFin: z.string().datetime(),
  activa: z.boolean().optional(),
});

export const actualizarPromocionSchema = promocionSchema.partial();

// ============ SERVICIOS ============
export const PromocionService = {
  async listarActivas() {
    const ahora = new Date();
    return prisma.promocion.findMany({
      where: {
        activa: true,
        fechaInicio: { lte: ahora },
        fechaFin: { gte: ahora },
      },
      orderBy: { fechaInicio: 'desc' },
    });
  },

  async listarTodas() {
    return prisma.promocion.findMany({
      orderBy: { fechaCreacion: 'desc' },
    });
  },

  async obtenerPorId(id: string) {
    const promo = await prisma.promocion.findUnique({ where: { id } });
    if (!promo) throw new Error('Promoción no encontrada');
    return promo;
  },

  async crear(data: z.infer<typeof promocionSchema>) {
    return prisma.promocion.create({
      data: {
        titulo: data.titulo,
        descripcion: data.descripcion,
        tipo: data.tipo,
        descuentoPorcentaje: data.descuentoPorcentaje ?? null,
        precioEspecial: data.precioEspecial ?? null,
        imagen: data.imagen ?? null,
        fechaInicio: new Date(data.fechaInicio),
        fechaFin: new Date(data.fechaFin),
        activa: data.activa ?? true,
      },
    });
  },

  async actualizar(
    id: string,
    data: z.infer<typeof actualizarPromocionSchema>
  ) {
    const existe = await prisma.promocion.findUnique({ where: { id } });
    if (!existe) throw new Error('Promoción no encontrada');

    return prisma.promocion.update({
      where: { id },
      data: {
        ...(data.titulo && { titulo: data.titulo }),
        ...(data.descripcion && { descripcion: data.descripcion }),
        ...(data.tipo && { tipo: data.tipo }),
        ...(data.descuentoPorcentaje !== undefined && {
          descuentoPorcentaje: data.descuentoPorcentaje,
        }),
        ...(data.precioEspecial !== undefined && {
          precioEspecial: data.precioEspecial,
        }),
        ...(data.imagen !== undefined && { imagen: data.imagen }),
        ...(data.fechaInicio && { fechaInicio: new Date(data.fechaInicio) }),
        ...(data.fechaFin && { fechaFin: new Date(data.fechaFin) }),
        ...(data.activa !== undefined && { activa: data.activa }),
      },
    });
  },

  async eliminar(id: string) {
    const existe = await prisma.promocion.findUnique({ where: { id } });
    if (!existe) throw new Error('Promoción no encontrada');

    await prisma.promocion.delete({ where: { id } });
    return { mensaje: 'Promoción eliminada' };
  },

  async toggleActiva(id: string) {
    const promo = await prisma.promocion.findUnique({ where: { id } });
    if (!promo) throw new Error('Promoción no encontrada');

    return prisma.promocion.update({
      where: { id },
      data: { activa: !promo.activa },
    });
  },
};
