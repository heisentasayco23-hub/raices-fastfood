import { Router } from 'express';
import { PromocionController } from '../controllers/promocion.controller.js';

const router = Router();

// Rutas públicas (solo activas)
router.get('/', PromocionController.listarActivas);
router.get('/:id', PromocionController.obtenerPorId);

export default router;
