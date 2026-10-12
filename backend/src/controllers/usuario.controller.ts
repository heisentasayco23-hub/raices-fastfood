import type { Request, Response } from 'express';
import {
  UsuarioService,
  actualizarPerfilSchema,
  cambiarPasswordSchema,
  direccionSchema,
} from '../services/usuario.service.js';

export const UsuarioController = {
  async perfil(req: Request, res: Response) {
    try {
      const perfil = await UsuarioService.obtenerPerfil(req.usuarioId!);
      res.json(perfil);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(404).json({ error: msg });
    }
  },

  async actualizarPerfil(req: Request, res: Response) {
    try {
      const data = actualizarPerfilSchema.parse(req.body);
      const actualizado = await UsuarioService.actualizarPerfil(
        req.usuarioId!,
        data
      );
      res.json({ mensaje: 'Perfil actualizado', usuario: actualizado });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async cambiarPassword(req: Request, res: Response) {
    try {
      const data = cambiarPasswordSchema.parse(req.body);
      const resultado = await UsuarioService.cambiarPassword(
        req.usuarioId!,
        data
      );
      res.json(resultado);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  // ============ DIRECCIONES ============
  async listarDirecciones(req: Request, res: Response) {
    try {
      const direcciones = await UsuarioService.listarDirecciones(
        req.usuarioId!
      );
      res.json(direcciones);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async crearDireccion(req: Request, res: Response) {
    try {
      const data = direccionSchema.parse(req.body);
      const direccion = await UsuarioService.crearDireccion(
        req.usuarioId!,
        data
      );
      res.status(201).json({ mensaje: 'Dirección creada', direccion });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async actualizarDireccion(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const data = direccionSchema.parse(req.body);
      const direccion = await UsuarioService.actualizarDireccion(
        req.usuarioId!,
        id,
        data
      );
      res.json({ mensaje: 'Dirección actualizada', direccion });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async eliminarDireccion(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const resultado = await UsuarioService.eliminarDireccion(
        req.usuarioId!,
        id
      );
      res.json(resultado);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  // ============ FAVORITOS ============
  async listarFavoritos(req: Request, res: Response) {
    try {
      const favoritos = await UsuarioService.listarFavoritos(req.usuarioId!);
      res.json(favoritos);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async agregarFavorito(req: Request, res: Response) {
    try {
      const productoId = req.params.productoId as string;
      const favorito = await UsuarioService.agregarFavorito(
        req.usuarioId!,
        productoId
      );
      res.status(201).json({ mensaje: 'Favorito agregado', favorito });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },

  async quitarFavorito(req: Request, res: Response) {
    try {
      const productoId = req.params.productoId as string;
      const resultado = await UsuarioService.quitarFavorito(
        req.usuarioId!,
        productoId
      );
      res.json(resultado);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      res.status(400).json({ error: msg });
    }
  },
};
