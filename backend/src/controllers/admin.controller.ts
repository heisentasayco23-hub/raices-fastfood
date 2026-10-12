import type { Request, Response } from 'express';
import { AdminService } from '../services/admin.service.js';

export class AdminController {
  // ==========================================
  // DASHBOARD
  // ==========================================
  static async estadisticas(_req: Request, res: Response) {
    try {
      const stats = await AdminService.obtenerEstadisticas();
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // ==========================================
  // PEDIDOS
  // ==========================================
  static async listarPedidos(req: Request, res: Response) {
    try {
      const { estado, desde, hasta } = req.query;
      const pedidos = await AdminService.listarTodosLosPedidos({
        estado: estado as string | undefined,
        desde: desde as string | undefined,
        hasta: hasta as string | undefined,
      });
      res.json(pedidos);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async actualizarEstadoPedido(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const { estado } = req.body;

      if (!estado) {
        return res.status(400).json({ error: 'El estado es obligatorio' });
      }

      const pedido = await AdminService.actualizarEstadoPedido(id, estado);
      res.json({ mensaje: 'Estado actualizado', pedido });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // ==========================================
  // RESERVAS
  // ==========================================
  static async listarReservas(req: Request, res: Response) {
    try {
      const { estado, desde, hasta } = req.query;
      const reservas = await AdminService.listarTodasLasReservas({
        estado: estado as string | undefined,
        desde: desde as string | undefined,
        hasta: hasta as string | undefined,
      });
      res.json(reservas);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async actualizarEstadoReserva(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const adminId = (req as any).usuarioId;
      const { estado } = req.body;

      if (!estado) {
        return res.status(400).json({ error: 'El estado es obligatorio' });
      }

      const reserva = await AdminService.actualizarEstadoReserva(
        id,
        estado,
        adminId
      );
      res.json({ mensaje: 'Estado actualizado', reserva });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // ==========================================
  // PRODUCTOS
  // ==========================================
  static async crearProducto(req: Request, res: Response) {
    try {
      const producto = await AdminService.crearProducto(req.body);
      res.status(201).json({ mensaje: 'Producto creado', producto });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async actualizarProducto(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const producto = await AdminService.actualizarProducto(id, req.body);
      res.json({ mensaje: 'Producto actualizado', producto });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async eliminarProducto(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      await AdminService.eliminarProducto(id);
      res.json({ mensaje: 'Producto eliminado' });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async toggleDisponibilidadProducto(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const producto = await AdminService.toggleDisponibilidadProducto(id);
      res.json({ mensaje: 'Disponibilidad actualizada', producto });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // ==========================================
  // USUARIOS
  // ==========================================
  static async listarUsuarios(_req: Request, res: Response) {
    try {
      const usuarios = await AdminService.listarUsuarios();
      res.json(usuarios);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async toggleActivoUsuario(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const usuario = await AdminService.toggleActivoUsuario(id);
      res.json({ mensaje: 'Usuario actualizado', usuario });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
