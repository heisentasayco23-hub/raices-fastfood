import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';
import { verificarToken } from '../middleware/auth.middleware.js';

const router = Router();

// Rutas públicas
router.post('/register', AuthController.registrar);
router.post('/login', AuthController.login);

// Rutas privadas (requieren token)
router.get('/perfil', verificarToken, AuthController.perfil);

export default router;
