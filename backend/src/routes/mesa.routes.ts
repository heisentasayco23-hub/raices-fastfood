import { Router } from 'express';
import { MesaController } from '../controllers/mesa.controller.js';

const router = Router();

router.get('/', MesaController.listar);
router.get('/zonas', MesaController.zonas);
router.get('/:id', MesaController.obtenerPorId);

export default router;
