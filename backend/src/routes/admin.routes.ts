import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller.js';
import { PromocionController } from '../controllers/promocion.controller.js';
import {
  verificarToken,
  verificarAdmin,
} from '../middleware/auth.middleware.js';

const router = Router();

// Todas las rutas requieren autenticación Y rol admin
router.use(verificarToken);
router.use(verificarAdmin);

// Dashboard
router.get('/estadisticas', AdminController.estadisticas);

// Pedidos
router.get('/pedidos', AdminController.listarPedidos);
router.put('/pedidos/:id/estado', AdminController.actualizarEstadoPedido);

// Reservas
router.get('/reservas', AdminController.listarReservas);
router.put('/reservas/:id/estado', AdminController.actualizarEstadoReserva);

// Productos
router.post('/productos', AdminController.crearProducto);
router.put('/productos/:id', AdminController.actualizarProducto);
router.delete('/productos/:id', AdminController.eliminarProducto);
router.patch(
  '/productos/:id/disponibilidad',
  AdminController.toggleDisponibilidadProducto
);

// Usuarios
router.get('/usuarios', AdminController.listarUsuarios);
router.patch('/usuarios/:id/activo', AdminController.toggleActivoUsuario);

// Promociones
router.get('/promociones', PromocionController.listarTodas);
router.post('/promociones', PromocionController.crear);
router.put('/promociones/:id', PromocionController.actualizar);
router.delete('/promociones/:id', PromocionController.eliminar);
router.patch('/promociones/:id/activa', PromocionController.toggleActiva);

export default router;
