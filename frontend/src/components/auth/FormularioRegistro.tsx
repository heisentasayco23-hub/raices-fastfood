import { useState, type FormEvent, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User as UserIcon, Phone, Eye, EyeOff, AlertCircle, ArrowRight, ArrowLeft, CreditCard } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useAuthStore } from '../../store/useAuthStore';

export default function FormularioRegistro() {
  const navigate = useNavigate();
  const { registro, cargando, error, limpiarError, isAuthenticated } = useAuthStore();

  const [paso, setPaso] = useState(1);

  // Datos Personales (Paso 1)
  const [nombre, setNombre] = useState('');
  const [dni, setDni] = useState('');
  const [telefono, setTelefono] = useState('');

  // Credenciales (Paso 2)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate('/mi-perfil', { replace: true });
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    limpiarError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSiguiente = () => {
    if (!nombre.trim() || !dni.trim() || !telefono.trim()) return;
    if (dni.length !== 8) return; // Validación básica de DNI
    setPaso(2);
  };

  const handleAtras = () => {
    setPaso(1);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await registro({ nombre, email, telefono, dni, password });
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
        <AnimatePresence mode="wait">
          {paso === 1 && (
            <motion.div
              key="paso1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <Input
                label="Nombre completo"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                placeholder="Tu nombre completo"
                iconoIzquierda={<UserIcon className="w-4 h-4" />}
              />

              <Input
                label="DNI"
                type="text"
                value={dni}
                onChange={(e) => setDni(e.target.value.replace(/\D/g, '').slice(0, 8))}
                required
                minLength={8}
                maxLength={8}
                placeholder="8 dígitos"
                iconoIzquierda={<CreditCard className="w-4 h-4" />}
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

              <Button
                type="button"
                onClick={handleSiguiente}
                className="w-full bg-rojo hover:bg-rojo-oscuro py-3 mt-4"
                iconoDerecha={<ArrowRight className="w-4 h-4" />}
              >
                Siguiente Paso
              </Button>
            </motion.div>
          )}

          {paso === 2 && (
            <motion.div
              key="paso2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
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

              <div className="flex gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAtras}
                  className="w-1/3"
                  iconoIzquierda={<ArrowLeft className="w-4 h-4" />}
                >
                  Atrás
                </Button>
                <Button
                  type="submit"
                  isLoading={cargando}
                  className="flex-1 bg-rojo hover:bg-rojo-oscuro"
                >
                  {cargando ? 'Creando...' : 'Crear cuenta'}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
