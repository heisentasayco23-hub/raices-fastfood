import type { Request, Response } from 'express';
import {
  PromocionService,
  promocionSchema,
  actualizarPromocionSchema,
} from '../services/promocion.service.js';

export const PromocionController = {
  // ============ PÚBLICO ============
  async listarActivas(_req: Request, res: Response) {
    try {
      const promos = await PromocionService.listarActivas();
      res.json(promos);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async obtenerPorId(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const promo = await PromocionService.obtenerPorId(id);
      res.json(promo);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(404).json({ error: msg });
    }
  },

  // ============ ADMIN ============
  async listarTodas(_req: Request, res: Response) {
    try {
      const promos = await PromocionService.listarTodas();
      res.json(promos);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async crear(req: Request, res: Response) {
    try {
      const data = promocionSchema.parse(req.body);
      const promo = await PromocionService.crear(data);
      res.status(201).json({ mensaje: 'Promoción creada', promocion: promo });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async actualizar(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const data = actualizarPromocionSchema.parse(req.body);
      const promo = await PromocionService.actualizar(id, data);
      res.json({ mensaje: 'Promoción actualizada', promocion: promo });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async eliminar(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const resultado = await PromocionService.eliminar(id);
      res.json(resultado);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async toggleActiva(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const promo = await PromocionService.toggleActiva(id);
      res.json({
        mensaje: `Promoción ${promo.activa ? 'activada' : 'desactivada'}`,
        promocion: promo,
      });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },
};
