import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <img
          src="/imagenes/mascota/mascota-404.png"
          alt="Página no encontrada"
          className="w-48 h-48 mx-auto object-contain mb-6"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        <p className="text-7xl font-bold text-rojo mb-4">404</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-marron-oscuro mb-3">
          Página no encontrada
        </h1>
        <p className="text-marron/60 mb-8">
          La página que buscas no existe o fue movida.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/">
            <Button size="lg" iconoIzquierda={<Home className="w-4 h-4" />}>
              Ir al Inicio
            </Button>
          </Link>
          <button onClick={() => window.history.back()}>
            <Button
              size="lg"
              variant="outline"
              iconoIzquierda={<ArrowLeft className="w-4 h-4" />}
            >
              Volver Atrás
            </Button>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
