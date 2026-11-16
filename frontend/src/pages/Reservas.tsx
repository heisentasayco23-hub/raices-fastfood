import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button';
import FormularioReserva from '../components/reservas/FormularioReserva';
import { useAuthStore } from '../store/useAuthStore';
import { RESERVAS } from '../utils/constantes';

export default function Reservas() {
  const navigate = useNavigate();
  const { usuario, isAuthenticated } = useAuthStore();

  const [reservaExitosa, setReservaExitosa] = useState<{ fecha: string; hora: string; personas: number; metodoPago: string } | null>(null);

  const handleExito = (datos: { fecha: string; hora: string; personas: number; metodoPago: string }) => {
    setReservaExitosa(datos);
  };

  if (reservaExitosa) {
    return (
      <div className="min-h-screen bg-crema pt-24 pb-16 flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg">
          <div className="bg-white rounded-3xl p-8 sm:p-12 text-center shadow-2xl border border-marron/10">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 text-green-600 mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-marron-oscuro mb-3">¡Reserva Exitosa!</h1>
            <p className="text-marron/70 mb-8 font-sans">
              Hemos registrado tu reserva para <strong>{reservaExitosa.personas} personas</strong> el <strong>{new Date(reservaExitosa.fecha + 'T12:00:00').toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })}</strong> a las <strong>{reservaExitosa.hora}</strong>.
            </p>
            <div className="bg-crema/30 rounded-xl p-4 mb-8 text-sm text-marron-oscuro">
              <p className="font-bold mb-1">Recuerda completar tu pago por {reservaExitosa.metodoPago.toUpperCase()}</p>
              <p>Te enviaremos los datos a tu WhatsApp para asegurar tu mesa.</p>
            </div>
            <Button onClick={() => navigate('/mi-perfil')} className="w-full bg-rojo hover:bg-rojo-oscuro py-3">Ver mis reservas</Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-crema min-h-screen pb-20 font-sans">
      <section className="relative h-[35vh] sm:h-[45vh] min-h-[250px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/imagenes/espacios/salon-principal.jpg" alt="Salón" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-marron-oscuro/80 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 text-center px-4 mt-10">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-crema mb-3 drop-shadow-lg">Reserva tu experiencia</h1>
          <p className="text-crema/80 text-sm sm:text-base max-w-md mx-auto">Asegura tu mesa en 3 sencillos pasos.</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-20 mb-8">
        <div className="bg-white rounded-2xl shadow-md border border-marron/10 p-4 sm:px-8 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2"><CalendarDays className="w-5 h-5 text-rojo" /><span className="text-xs font-semibold">{RESERVAS.anticipacionMinHoras}h anticipación</span></div>
          <div className="w-px h-8 bg-marron/10 hidden sm:block"></div>
          <div className="flex items-center gap-2"><Users className="w-5 h-5 text-rojo" /><span className="text-xs font-semibold">{RESERVAS.minPersonas}-{RESERVAS.maxPersonas} personas</span></div>
          <div className="w-px h-8 bg-marron/10 hidden sm:block"></div>
          <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-rojo" /><span className="text-xs font-semibold">{RESERVAS.toleranciaMin}m tolerancia</span></div>
          <div className="w-px h-8 bg-marron/10 hidden sm:block"></div>
          <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-rojo" /><span className="text-xs font-semibold">Cancelación {RESERVAS.cancelacionMinHoras}h antes</span></div>
        </div>
      </div>

      <section className="max-w-3xl mx-auto px-4">
        <FormularioReserva
          usuario={usuario}
          isAuthenticated={isAuthenticated}
          onExito={handleExito}
          onIrALogin={() => navigate('/login', { state: { from: '/reservas' } })}
        />
      </section>
    </div>
  );
}
