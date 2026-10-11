import type { Request, Response } from 'express';
import { ReservaService } from '../services/reserva.service.js';
import { crearReservaSchema } from '../utils/validators.js';

export class ReservaController {
  /**
   * POST /api/reservas
   */
  static async crear(req: Request, res: Response) {
    try {
      const usuarioId = (req as any).usuarioId;
      const data = crearReservaSchema.parse(req.body);

      const reserva = await ReservaService.crear({
        usuarioId,
        ...data,
      });

      res.status(201).json({
        mensaje: 'Reserva creada correctamente',
        reserva,
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({
          error: 'Datos inválidos',
          detalles: error.errors,
        });
      }

      res.status(400).json({ error: error.message });
    }
  }

  /**
   * GET /api/reservas
   */
  static async listarMisReservas(req: Request, res: Response) {
    try {
      const usuarioId = (req as any).usuarioId;
      const reservas = await ReservaService.listarDelUsuario(usuarioId);
      res.json(reservas);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * GET /api/reservas/:id
   */
  static async obtenerPorId(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const usuarioId = (req as any).usuarioId;
      const reserva = await ReservaService.obtenerPorId(id, usuarioId);
      res.json(reserva);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  /**
   * DELETE /api/reservas/:id
   */
  static async cancelar(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const usuarioId = (req as any).usuarioId;
      const reserva = await ReservaService.cancelar(id, usuarioId);

      res.json({
        mensaje: 'Reserva cancelada correctamente',
        reserva,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
