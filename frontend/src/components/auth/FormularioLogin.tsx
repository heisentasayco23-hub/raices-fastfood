import { useState, type FormEvent, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Eye, EyeOff, AlertCircle } from 'lucide-react';
import Button from '../ui/Button';
import { useAuthStore } from '../../store/useAuthStore';

export default function FormularioLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const { login, cargando, error, limpiarError, isAuthenticated } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const from = (location.state as { from?: string })?.from || '/mi-perfil';

  // Si ya está autenticado, redirigir
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // Limpiar error al montar el componente
  useEffect(() => {
    limpiarError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await login(email, password);
    if (ok) {
      navigate(from, { replace: true });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <div className="bg-white rounded-3xl shadow-xl border border-marron/10 p-6 sm:p-8">
        {/* Logo + título */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-block mb-4">
            <img
              src="/imagenes/logo/logo-raices.png"
              alt="Raíces Fast Food"
              className="h-16 w-16 sm:h-20 sm:w-20 mx-auto object-contain"
            />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-marron-oscuro mb-1">
            Bienvenido de vuelta
          </h1>
          <p className="text-sm text-marron/60">
            Ingresa para ver tus pedidos y reservas
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
              Correo electrónico
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-marron/50" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="tu@email.com"
                className="w-full pl-10 pr-3 py-3 bg-crema/30 border border-marron/15 rounded-xl text-sm text-marron-oscuro placeholder:text-marron/40 focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Contraseña */}
          <div>
            <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-marron/50" />
              <input
                type={mostrarPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full pl-10 pr-11 py-3 bg-crema/30 border border-marron/15 rounded-xl text-sm text-marron-oscuro placeholder:text-marron/40 focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setMostrarPassword(!mostrarPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-marron/50 hover:text-rojo transition-colors"
                aria-label={
                  mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                }
              >
                {mostrarPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 text-xs text-rojo bg-rojo/10 px-3 py-2.5 rounded-lg border border-rojo/20"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Botón */}
          <Button
            type="submit"
            size="lg"
            disabled={cargando}
            className="w-full bg-rojo hover:bg-naranja text-crema shadow-lg shadow-rojo/30 group"
          >
            {cargando ? (
              'Ingresando...'
            ) : (
              <>
                <LogIn className="mr-2 h-4 w-4" />
                Iniciar sesión
              </>
            )}
          </Button>
        </form>

        {/* Link a registro */}
        <p className="text-center text-sm text-marron/70 mt-6">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-rojo font-bold hover:underline">
            Crear cuenta
          </Link>
        </p>
      </div>

      {/* Info de prueba */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 bg-marron-oscuro/5 border border-marron/10 rounded-2xl p-4 text-xs"
      >
        <p className="font-bold text-marron-oscuro mb-2 flex items-center gap-1.5">
          🔑 Cuentas de prueba (demo)
        </p>
        <div className="space-y-1.5 text-marron/70">
          <p className="flex items-center justify-between gap-2">
            <span className="font-semibold">Cliente:</span>
            <span className="font-mono">cliente@raices.com / 123456</span>
          </p>
          <p className="flex items-center justify-between gap-2">
            <span className="font-semibold">Admin:</span>
            <span className="font-mono">admin@raices.com / admin123</span>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
