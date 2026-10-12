import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import usuarioRoutes from './routes/usuario.routes.js';
import categoriaRoutes from './routes/categoria.routes.js';
import productoRoutes from './routes/producto.routes.js';
import promocionRoutes from './routes/promocion.routes.js';
import mesaRoutes from './routes/mesa.routes.js';
import calificacionRoutes from './routes/calificacion.routes.js';
import pedidoRoutes from './routes/pedido.routes.js';
import reservaRoutes from './routes/reserva.routes.js';
import adminRoutes from './routes/admin.routes.js';
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de bienvenida
app.get('/', (_req, res) => {
  res.json({
    mensaje: 'API de Raíces Fast Food funcionando 🚀',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'raices-api' });
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/promociones', promocionRoutes);
app.use('/api/mesas', mesaRoutes);
app.use('/api/calificaciones', calificacionRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/reservas', reservaRoutes);
app.use('/api/admin', adminRoutes);

// Manejo de errores (SIEMPRE al final)
app.use(notFoundHandler);
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🔥 Servidor corriendo en http://localhost:${PORT}`);
});
