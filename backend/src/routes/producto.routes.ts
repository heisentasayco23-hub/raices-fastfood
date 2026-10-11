import { Router } from 'express';
import { ProductoController } from '../controllers/producto.controller.js';

const router = Router();

// Rutas públicas
router.get('/', ProductoController.listar);
router.get('/destacados', ProductoController.listarDestacados);
router.get('/:id', ProductoController.obtenerPorId);

export default router;
