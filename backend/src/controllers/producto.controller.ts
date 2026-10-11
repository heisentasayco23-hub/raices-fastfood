import type { Request, Response } from 'express';
import { ProductoService } from '../services/producto.service.js';

export class ProductoController {
  /**
   * GET /api/productos
   */
  static async listar(req: Request, res: Response) {
    try {
      const { categoriaId, destacado, disponible, busqueda } = req.query;

      const filtros = {
        categoriaId: categoriaId as string | undefined,
        destacado:
          destacado !== undefined ? destacado === 'true' : undefined,
        disponible:
          disponible !== undefined ? disponible === 'true' : undefined,
        busqueda: busqueda as string | undefined,
      };

      const productos = await ProductoService.listar(filtros);
      res.json(productos);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * GET /api/productos/destacados
   */
  static async listarDestacados(req: Request, res: Response) {
    try {
      const limit = req.query.limit ? Number(req.query.limit) : 8;
      const productos = await ProductoService.listarDestacados(limit);
      res.json(productos);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * GET /api/productos/:id
   */
  static async obtenerPorId(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const producto = await ProductoService.obtenerPorId(id);
      res.json(producto);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }
}
