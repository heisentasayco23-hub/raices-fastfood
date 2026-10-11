import type { Request, Response, NextFunction } from 'express';
import { verificarToken as verificarJWT } from '../utils/jwt.js';

/**
 * Middleware que verifica que el usuario esté autenticado
 */
export function verificarToken(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verificarJWT(token);
    (req as any).usuarioId = payload.id;
    (req as any).usuarioEmail = payload.email;
    (req as any).usuarioRol = payload.rol;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

/**
 * Middleware que verifica que el usuario sea admin
 */
export function verificarAdmin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const rol = (req as any).usuarioRol;

  if (rol !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado. Se requiere admin.' });
  }

  next();
}
