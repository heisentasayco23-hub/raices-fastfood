import { prisma } from '../config/prisma.js';

export const MesaService = {
  async listarDisponibles(zona?: string, capacidadMinima?: number) {
    return prisma.mesa.findMany({
      where: {
        disponible: true,
        ...(zona && { zona }),
        ...(capacidadMinima && { capacidad: { gte: capacidadMinima } }),
      },
      orderBy: [{ zona: 'asc' }, { numero: 'asc' }],
    });
  },

  async listarTodas() {
    return prisma.mesa.findMany({
      orderBy: [{ zona: 'asc' }, { numero: 'asc' }],
    });
  },

  async obtenerPorId(id: string) {
    const mesa = await prisma.mesa.findUnique({ where: { id } });
    if (!mesa) throw new Error('Mesa no encontrada');
    return mesa;
  },

  async zonasDisponibles() {
    const mesas = await prisma.mesa.findMany({
      where: { disponible: true },
      select: { zona: true },
      distinct: ['zona'],
    });
    return mesas.map((m) => m.zona);
  },
};
