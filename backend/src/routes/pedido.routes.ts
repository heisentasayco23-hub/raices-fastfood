import { Router } from 'express';
import { PedidoController } from '../controllers/pedido.controller.js';
import { verificarToken } from '../middleware/auth.middleware.js';

const router = Router();

// Todas las rutas de pedidos requieren autenticación
router.use(verificarToken);

router.post('/', PedidoController.crear);
router.get('/', PedidoController.listarMisPedidos);
router.get('/:id', PedidoController.obtenerPorId);

export default router;
