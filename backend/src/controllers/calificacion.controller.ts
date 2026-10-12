import type { Request, Response } from 'express';
import {
  CalificacionService,
  calificacionSchema,
} from '../services/calificacion.service.js';

export const CalificacionController = {
  // ============ PÚBLICO ============
  async listarPorProducto(req: Request, res: Response) {
    try {
      const productoId = req.params.productoId as string;
      const calificaciones = await CalificacionService.listarPorProducto(
        productoId
      );
      res.json(calificaciones);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async promedio(req: Request, res: Response) {
    try {
      const productoId = req.params.productoId as string;
      const stats = await CalificacionService.promedioPorProducto(productoId);
      res.json(stats);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  // ============ AUTENTICADO ============
  async crear(req: Request, res: Response) {
    try {
      const data = calificacionSchema.parse(req.body);
      const calificacion = await CalificacionService.crear(
        req.usuarioId!,
        data
      );
      res
        .status(201)
        .json({ mensaje: 'Calificación registrada', calificacion });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async eliminar(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const resultado = await CalificacionService.eliminar(req.usuarioId!, id);
      res.json(resultado);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async misCalificaciones(req: Request, res: Response) {
    try {
      const calificaciones = await CalificacionService.misCalificaciones(
        req.usuarioId!
      );
      res.json(calificaciones);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },
};
