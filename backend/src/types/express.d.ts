import 'express';

declare global {
  namespace Express {
    interface Request {
      usuarioId?: string;
      usuarioEmail?: string;
      usuarioRol?: string;
    }
  }
}

export {};
