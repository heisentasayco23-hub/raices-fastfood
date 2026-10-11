import type { Request, Response } from 'express';
import { AuthService } from '../services/auth.service.js';
import { loginSchema, registroSchema } from '../utils/validators.js';

export class AuthController {
  /**
   * POST /api/auth/register
   */
  static async registrar(req: Request, res: Response) {
    try {
      // Validar con Zod
      const data = registroSchema.parse(req.body);

      // Llamar al servicio
      const resultado = await AuthService.registrar(data);

      res.status(201).json({
        mensaje: 'Cuenta creada correctamente',
        ...resultado,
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
   * POST /api/auth/login
   */
  static async login(req: Request, res: Response) {
    try {
      const data = loginSchema.parse(req.body);
      const resultado = await AuthService.login(data);

      res.json({
        mensaje: 'Inicio de sesión exitoso',
        ...resultado,
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({
          error: 'Datos inválidos',
          detalles: error.errors,
        });
      }

      res.status(401).json({ error: error.message });
    }
  }

  /**
   * GET /api/auth/perfil (requiere token)
   */
  static async perfil(req: Request, res: Response) {
    try {
      const usuarioId = (req as any).usuarioId;
      const usuario = await AuthService.obtenerPerfil(usuarioId);
      res.json(usuario);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
