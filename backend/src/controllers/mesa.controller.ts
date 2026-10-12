import type { Request, Response } from 'express';
import { MesaService } from '../services/mesa.service.js';

export const MesaController = {
  async listar(req: Request, res: Response) {
    try {
      const zona = req.query.zona as string | undefined;
      const capacidad = req.query.capacidad
        ? Number(req.query.capacidad)
        : undefined;
      const mesas = await MesaService.listarDisponibles(zona, capacidad);
      res.json(mesas);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async obtenerPorId(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const mesa = await MesaService.obtenerPorId(id);
      res.json(mesa);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(404).json({ error: msg });
    }
  },

  async zonas(_req: Request, res: Response) {
    try {
      const zonas = await MesaService.zonasDisponibles();
      res.json(zonas);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },
};
