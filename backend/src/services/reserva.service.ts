import { PrismaClient } from '@prisma/client';
import { prisma } from '../config/prisma.js';

interface CrearReservaData {
  usuarioId: string;
  nombre: string;
  email: string;
  telefono: string;
  fecha: string; // ISO string
  hora: string; // "19:00"
  personas: number;
  notas?: string;
  esEventoPrivado?: boolean;
  tipoEvento?: string;
}

export class ReservaService {
  private static readonly MIN_PERSONAS = 4;
  private static readonly MAX_PERSONAS = 25;
  private static readonly MIN_HORAS_ANTICIPACION = 24;

  /**
   * Generar código único para la reserva
   */
  private static async generarCodigo(): Promise<string> {
    const count = await prisma.reserva.count();
    const numero = String(count + 1).padStart(4, '0');
    return `RSV-${numero}`;
  }

  /**
   * Crear una nueva reserva
   */
  static async crear(data: CrearReservaData) {
    // Validar número de personas
    if (data.personas < this.MIN_PERSONAS) {
      throw new Error(`El mínimo de personas es ${this.MIN_PERSONAS}`);
    }
    if (data.personas > this.MAX_PERSONAS) {
      throw new Error(`El máximo de personas es ${this.MAX_PERSONAS}`);
    }

    // Validar fecha con anticipación mínima
    const fechaReserva = new Date(`${data.fecha}T${data.hora}:00`);
    const ahora = new Date();
    const diffHoras =
      (fechaReserva.getTime() - ahora.getTime()) / (1000 * 60 * 60);

    if (diffHoras < this.MIN_HORAS_ANTICIPACION) {
      throw new Error(
        `La reserva debe hacerse con al menos ${this.MIN_HORAS_ANTICIPACION} horas de anticipación`
      );
    }

    // Verificar disponibilidad de mesa según capacidad
    const mesasDisponibles = await prisma.mesa.findMany({
      where: {
        disponible: true,
        capacidad: { gte: data.personas },
      },
      orderBy: { capacidad: 'asc' },
    });

    if (mesasDisponibles.length === 0) {
      throw new Error('No hay mesas disponibles para esa cantidad de personas');
    }

    // Verificar que no haya otra reserva en el mismo horario y fecha
    const reservaExistente = await prisma.reserva.findFirst({
      where: {
        fecha: new Date(data.fecha),
        hora: data.hora,
        estado: { in: ['pendiente', 'confirmada'] },
      },
      include: { mesa: true },
    });

    // Obtener las mesas ya reservadas en ese horario
    const mesasOcupadas = await prisma.reserva.findMany({
      where: {
        fecha: new Date(data.fecha),
        hora: data.hora,
        estado: { in: ['pendiente', 'confirmada'] },
        mesaId: { not: null },
      },
      select: { mesaId: true },
    });

    const idsOcupadas = mesasOcupadas.map((r) => r.mesaId);
    const mesaAsignada = mesasDisponibles.find(
      (m) => !idsOcupadas.includes(m.id)
    );

    if (!mesaAsignada) {
      throw new Error('No hay mesas disponibles para ese horario');
    }

    // Generar código
    const codigo = await this.generarCodigo();

    // Crear la reserva
    const reserva = await prisma.reserva.create({
      data: {
        codigo,
        usuarioId: data.usuarioId,
        mesaId: mesaAsignada.id,
        nombre: data.nombre,
        email: data.email,
        telefono: data.telefono,
        fecha: new Date(data.fecha),
        hora: data.hora,
        personas: data.personas,
        notas: data.notas,
        esEventoPrivado: data.esEventoPrivado || false,
        tipoEvento: data.tipoEvento,
        estado: 'pendiente',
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

  /**
   * Listar reservas del usuario
   */
  static async listarDelUsuario(usuarioId: string) {
    return prisma.reserva.findMany({
      where: { usuarioId },
      include: { mesa: true },
      orderBy: { fecha: 'desc' },
    });
  }

  /**
   * Obtener una reserva por ID
   */
  static async obtenerPorId(id: string, usuarioId?: string) {
    const reserva = await prisma.reserva.findUnique({
      where: { id },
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

    if (!reserva) {
      throw new Error('Reserva no encontrada');
    }

    if (usuarioId && reserva.usuarioId !== usuarioId) {
      throw new Error('No tienes permiso para ver esta reserva');
    }

    return reserva;
  }

  /**
   * Cancelar una reserva
   */
  static async cancelar(id: string, usuarioId: string) {
    const reserva = await prisma.reserva.findUnique({ where: { id } });

    if (!reserva) {
      throw new Error('Reserva no encontrada');
    }

    if (reserva.usuarioId !== usuarioId) {
      throw new Error('No tienes permiso para cancelar esta reserva');
    }

    if (reserva.estado === 'cancelada') {
      throw new Error('Esta reserva ya está cancelada');
    }

    // Validar 12 horas de anticipación
    const fechaReserva = new Date(
      `${reserva.fecha.toISOString().split('T')[0]}T${reserva.hora}:00`
    );
    const ahora = new Date();
    const diffHoras =
      (fechaReserva.getTime() - ahora.getTime()) / (1000 * 60 * 60);

    if (diffHoras < 12) {
      throw new Error(
        'Solo puedes cancelar con al menos 12 horas de anticipación'
      );
    }

    const reservaActualizada = await prisma.reserva.update({
      where: { id },
      data: { estado: 'cancelada' },
      include: { mesa: true },
    });

    return reservaActualizada;
  }
}
