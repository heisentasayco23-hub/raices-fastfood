import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de prueba
app.get('/', (_req, res) => {
  res.json({
    mensaje: 'API de Raíces Fast Food funcionando 🚀',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Ruta de salud (health check)
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'raices-api' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🔥 Servidor corriendo en http://localhost:${PORT}`);
});
