import { useState, type FormEvent, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Lock,
  User as UserIcon,
  Phone,
  UserPlus,
  Eye,
  EyeOff,
  AlertCircle,
} from 'lucide-react';
import Button from '../ui/Button';
import { useAuthStore } from '../../store/useAuthStore';

export default function FormularioRegistro() {
  const navigate = useNavigate();
  const { registro, cargando, error, limpiarError, isAuthenticated } =
    useAuthStore();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);

  // Si ya está autenticado, redirigir
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/mi-perfil', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Limpiar error al montar
  useEffect(() => {
    limpiarError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await registro({ nombre, email, telefono, password });
    if (ok) {
      navigate('/mi-perfil', { replace: true });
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
            Crea tu cuenta
          </h1>
          <p className="text-sm text-marron/60">
            Únete a Raíces y pide más rápido
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
              Nombre completo
            </label>
            <div className="relative">
              <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-marron/50" />
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                placeholder="Tu nombre completo"
                className="w-full pl-10 pr-3 py-3 bg-crema/30 border border-marron/15 rounded-xl text-sm text-marron-oscuro placeholder:text-marron/40 focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 focus:bg-white transition-all"
              />
            </div>
          </div>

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

          {/* Teléfono */}
          <div>
            <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
              Teléfono
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-marron/50" />
              <input
                type="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                required
                placeholder="+51 999 999 999"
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
                minLength={6}
                placeholder="Mínimo 6 caracteres"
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
              'Creando cuenta...'
            ) : (
              <>
                <UserPlus className="mr-2 h-4 w-4" />
                Crear cuenta
              </>
            )}
          </Button>
        </form>

        {/* Link a login */}
        <p className="text-center text-sm text-marron/70 mt-6">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-rojo font-bold hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
