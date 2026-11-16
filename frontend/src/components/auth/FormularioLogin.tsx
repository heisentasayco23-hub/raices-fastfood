import { useState, type FormEvent, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Eye, EyeOff, AlertCircle } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useAuthStore } from '../../store/useAuthStore';

export default function FormularioLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const { login, cargando, error, limpiarError, isAuthenticated } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const from = (location.state as { from?: string })?.from || '/mi-perfil';

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true });
  }, [isAuthenticated, navigate, from]);

  useEffect(() => {
    limpiarError();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await login(email, password);
    if (ok) navigate(from, { replace: true });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="w-full max-w-sm"
    >
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-marron-oscuro mb-2">
          Bienvenido de vuelta
        </h2>
        <p className="text-sm text-marron/60">
          Ingresa para ver tus pedidos y reservas
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="tu@email.com"
          iconoIzquierda={<Mail className="w-4 h-4" />}
        />

        <Input
          label="Contraseña"
          type={mostrarPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="••••••••"
          iconoIzquierda={<Lock className="w-4 h-4" />}
          iconoDerecha={
            <button
              type="button"
              onClick={() => setMostrarPassword(!mostrarPassword)}
              className="p-1 text-marron/50 hover:text-rojo transition-colors"
            >
              {mostrarPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
        />

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2 text-xs text-rojo bg-rojo/10 px-3.5 py-2.5 rounded-lg border border-rojo/20"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </motion.div>
        )}

        <Button
          type="submit"
          isLoading={cargando}
          className="w-full bg-rojo hover:bg-rojo-oscuro text-crema font-semibold py-3 rounded-xl shadow-lg shadow-rojo/25"
        >
          {!cargando && <LogIn className="mr-2 h-4 w-4" />}
          {cargando ? 'Ingresando...' : 'Iniciar sesión'}
        </Button>
      </form>

      <p className="text-center text-sm text-marron/60 mt-8">
        ¿No tienes cuenta?{' '}
        <Link to="/registro" className="text-rojo font-semibold hover:underline">
          Crear cuenta
        </Link>
      </p>
    </motion.div>
  );
}
