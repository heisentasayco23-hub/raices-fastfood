import type { Request, Response } from 'express';
import { PedidoService } from '../services/pedido.service.js';
import { crearPedidoSchema } from '../utils/validators.js';
// CORRECCIÓN: Se importa 'verificarToken' que es el nombre real de la función
import { verificarToken } from '../utils/jwt.js';

export class PedidoController {
  static async crear(req: Request, res: Response) {
    try {
      // Verificar si viene token (opcional)
      let usuarioId: string | undefined = undefined;
      const authHeader = req.headers.authorization;

      if (authHeader && authHeader.startsWith('Bearer ')) {
        try {
          const token = authHeader.split(' ')[1];
          // CORRECCIÓN: Se llama a verificarToken
          const payload = verificarToken(token);
          usuarioId = payload.id;
        } catch {
          // Token inválido o expirado, se procesa como invitado
        }
      }

      const data = crearPedidoSchema.parse(req.body);

      const pedido = await PedidoService.crear({
        usuarioId,
        ...data,
      });

      res.status(201).json({
        mensaje: 'Pedido creado correctamente',
        pedido,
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

  static async listarMisPedidos(req: Request, res: Response) {
    try {
      const usuarioId = (req as any).usuarioId;
      const pedidos = await PedidoService.listarDelUsuario(usuarioId);
      res.json(pedidos);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async obtenerPorId(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const usuarioId = (req as any).usuarioId;
      const pedido = await PedidoService.obtenerPorId(id, usuarioId);
      res.json(pedido);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }
}
