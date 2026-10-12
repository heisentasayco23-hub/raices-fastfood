import { Router } from 'express';
import { UsuarioController } from '../controllers/usuario.controller.js';
import { verificarToken } from '../middleware/auth.middleware.js';

const router = Router();

// Todas las rutas requieren autenticación
router.use(verificarToken);

// Perfil
router.get('/perfil', UsuarioController.perfil);
router.put('/perfil', UsuarioController.actualizarPerfil);
router.put('/password', UsuarioController.cambiarPassword);

// Direcciones
router.get('/direcciones', UsuarioController.listarDirecciones);
router.post('/direcciones', UsuarioController.crearDireccion);
router.put('/direcciones/:id', UsuarioController.actualizarDireccion);
router.delete('/direcciones/:id', UsuarioController.eliminarDireccion);

// Favoritos
router.get('/favoritos', UsuarioController.listarFavoritos);
router.post('/favoritos/:productoId', UsuarioController.agregarFavorito);
router.delete('/favoritos/:productoId', UsuarioController.quitarFavorito);

export default router;
