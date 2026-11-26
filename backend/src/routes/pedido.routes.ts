import { Router } from 'express';
import { PedidoController } from '../controllers/pedido.controller.js';
import { verificarToken } from '../middleware/auth.middleware.js';

const router = Router();

// Rutas públicas (Guest Checkout)
// Permite crear un pedido sin estar logueado (el controlador validará si hay token opcional)
router.post('/', PedidoController.crear);

// Rutas privadas (requieren autenticación)
// Estas rutas son para que un usuario logueado vea su propio historial
router.use(verificarToken);

router.get('/', PedidoController.listarMisPedidos);
router.get('/:id', PedidoController.obtenerPorId);

export default router;
