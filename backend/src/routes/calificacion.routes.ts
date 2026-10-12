import { Router } from 'express';
import { CalificacionController } from '../controllers/calificacion.controller.js';
import { verificarToken } from '../middleware/auth.middleware.js';

const router = Router();

// Público
router.get('/producto/:productoId', CalificacionController.listarPorProducto);
router.get('/producto/:productoId/promedio', CalificacionController.promedio);

// Autenticado
router.post('/', verificarToken, CalificacionController.crear);
router.get('/mis-calificaciones', verificarToken, CalificacionController.misCalificaciones);
router.delete('/:id', verificarToken, CalificacionController.eliminar);

export default router;
