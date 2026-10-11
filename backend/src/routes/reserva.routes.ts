import { Router } from 'express';
import { ReservaController } from '../controllers/reserva.controller.js';
import { verificarToken } from '../middleware/auth.middleware.js';

const router = Router();

// Todas las rutas de reservas requieren autenticación
router.use(verificarToken);

router.post('/', ReservaController.crear);
router.get('/', ReservaController.listarMisReservas);
router.get('/:id', ReservaController.obtenerPorId);
router.delete('/:id', ReservaController.cancelar);

export default router;
