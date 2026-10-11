import type { Request, Response } from 'express';
import { CategoriaService } from '../services/categoria.service.js';

export class CategoriaController {
  /**
   * GET /api/categorias
   */
  static async listar(_req: Request, res: Response) {
    try {
      const categorias = await CategoriaService.listar();
      res.json(categorias);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * GET /api/categorias/:slug
   */
  static async obtenerPorSlug(req: Request, res: Response) {
    try {
      const slug = String(req.params.slug);
      const categoria = await CategoriaService.obtenerPorSlug(slug);
      res.json(categoria);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }
}
