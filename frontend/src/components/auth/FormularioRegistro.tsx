import { useState, type FormEvent, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User as UserIcon, Phone, UserPlus, Eye, EyeOff, AlertCircle } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useAuthStore } from '../../store/useAuthStore';

export default function FormularioRegistro() {
  const navigate = useNavigate();
  const { registro, cargando, error, limpiarError, isAuthenticated } = useAuthStore();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate('/mi-perfil', { replace: true });
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    limpiarError();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await registro({ nombre, email, telefono, password });
    if (ok) navigate('/mi-perfil', { replace: true });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="w-full max-w-sm"
    >
      <div className="mb-7">
        <h2 className="text-2xl sm:text-3xl font-bold text-marron-oscuro mb-2">
          Crea tu cuenta
        </h2>
        <p className="text-sm text-marron/60">
          Únete a Raíces y pide más rápido
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nombre completo"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          placeholder="Tu nombre"
          iconoIzquierda={<UserIcon className="w-4 h-4" />}
        />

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
          label="Teléfono"
          type="tel"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          required
          placeholder="+51 999 999 999"
          iconoIzquierda={<Phone className="w-4 h-4" />}
        />

        <Input
          label="Contraseña"
          type={mostrarPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          placeholder="Mínimo 6 caracteres"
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
          {!cargando && <UserPlus className="mr-2 h-4 w-4" />}
          {cargando ? 'Creando cuenta...' : 'Crear cuenta'}
        </Button>
      </form>

      <p className="text-center text-sm text-marron/60 mt-7">
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" className="text-rojo font-semibold hover:underline">
          Inicia sesión
        </Link>
      </p>
    </motion.div>
  );
}
