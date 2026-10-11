import { Router } from 'express';
import { CategoriaController } from '../controllers/categoria.controller.js';

const router = Router();

// Rutas públicas
router.get('/', CategoriaController.listar);
router.get('/:slug', CategoriaController.obtenerPorSlug);

export default router;
