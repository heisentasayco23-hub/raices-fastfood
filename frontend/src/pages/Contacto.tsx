import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  ExternalLink
} from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { NEGOCIO } from '../utils/constantes';
import { FaInstagram, FaFacebookF, FaTiktok } from 'react-icons/fa';

export default function Contacto() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!nombre.trim() || !email.trim() || !mensaje.trim()) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    setEnviando(true);

    setTimeout(() => {
      setEnviando(false);
      setEnviado(true);
      toast.success('Mensaje enviado con éxito. Te responderemos pronto.');
      setNombre('');
      setEmail('');
      setMensaje('');
      setTimeout(() => setEnviado(false), 5000);
    }, 1500);
  };

  return (
    <div className="pt-24 pb-16 bg-crema min-h-screen flex flex-col">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col">

        {/* 1. HEADER (Centrado en Desktop, Izquierda en Mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-3xl mb-10 lg:mb-14 text-center lg:text-left mx-auto lg:mx-0"
        >
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-3">
            <div className="w-8 h-px bg-rojo" />
            <span className="text-rojo text-[0.65rem] sm:text-xs font-bold tracking-[0.3em] uppercase">
              Canales de atención
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-marron-oscuro leading-tight mb-3">
            Hablemos de <span className="text-rojo italic font-normal">sabor.</span>
          </h1>
          <p className="text-marron/70 text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
            ¿Tienes una consulta, sugerencia o quieres hacer un pedido especial? Estamos aquí para escucharte y atenderte.
          </p>
        </motion.div>

        {/* 2. BLOQUE PRINCIPAL (Grid Asimétrico 5/7) */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-8">

          {/* COLUMNA IZQUIERDA: Info (Ocupa 5/12) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-marron/10 shadow-sm flex flex-col h-full"
          >
            <h3 className="text-xl font-bold text-marron-oscuro mb-6 border-b border-marron/10 pb-4">
              Información de Contacto
            </h3>

            <div className="space-y-6 flex-1">
              {/* Dirección */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-rojo/10 text-rojo rounded-xl shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[0.65rem] font-bold text-marron/50 uppercase tracking-wider mb-1">Dirección</p>
                  <p className="text-sm text-marron-oscuro font-semibold leading-snug">{NEGOCIO.direccion}</p>
                  <p className="text-xs text-marron/60 mt-1">{NEGOCIO.ciudad}, {NEGOCIO.pais}</p>
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-rojo/10 text-rojo rounded-xl shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[0.65rem] font-bold text-marron/50 uppercase tracking-wider mb-1">WhatsApp / Teléfono</p>
                  <a href={`https://wa.me/${NEGOCIO.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="text-sm text-marron-oscuro font-semibold hover:text-rojo transition-colors">
                    {NEGOCIO.whatsappDisplay}
                  </a>
                </div>
              </div>

              {/* Horario */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-rojo/10 text-rojo rounded-xl shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <p className="text-[0.65rem] font-bold text-marron/50 uppercase tracking-wider mb-2">Horario de Atención</p>
                  <ul className="space-y-1.5 text-sm text-marron/70">
                    <li className="flex justify-between gap-4 border-b border-marron/5 pb-1">
                      <span>Lun - Vie</span>
                      <span className="font-semibold text-marron-oscuro">11:00 – 22:00</span>
                    </li>
                    <li className="flex justify-between gap-4 border-b border-marron/5 pb-1">
                      <span>Sábado</span>
                      <span className="font-semibold text-marron-oscuro">16:00 – 23:00</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span>Domingo</span>
                      <span className="font-semibold text-marron-oscuro">11:00 – 22:00</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-rojo/10 text-rojo rounded-xl shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[0.65rem] font-bold text-marron/50 uppercase tracking-wider mb-1">Email</p>
                  <a href={`mailto:${NEGOCIO.email}`} className="text-sm text-marron-oscuro font-semibold hover:text-rojo transition-colors break-all">
                    {NEGOCIO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Redes Sociales al pie de la tarjeta */}
            <div className="pt-6 mt-6 border-t border-marron/10 flex items-center justify-between">
              <p className="text-sm font-bold text-marron-oscuro">Síguenos:</p>
              <div className="flex items-center gap-3">
                <a href={NEGOCIO.instagram} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-crema/50 text-marron-oscuro hover:bg-[#E1306C] hover:text-white transition-colors">
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a href={NEGOCIO.facebook} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-crema/50 text-marron-oscuro hover:bg-[#1877F2] hover:text-white transition-colors">
                  <FaFacebookF className="w-4 h-4" />
                </a>
                <a href={NEGOCIO.tiktok} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-crema/50 text-marron-oscuro hover:bg-black hover:text-white transition-colors">
                  <FaTiktok className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* COLUMNA DERECHA: Formulario (Ocupa 7/12) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-marron/10 shadow-xl flex flex-col h-full"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-marron-oscuro mb-2">
                Envíanos un mensaje
              </h2>
              <p className="text-sm text-marron/60">
                Completa el formulario y nuestro equipo se pondrá en contacto contigo a la brevedad posible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Input
                  label="Nombre completo"
                  placeholder="Tu nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
                <Input
                  label="Correo electrónico"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="flex-1 flex flex-col">
                <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
                  Mensaje
                </label>
                <textarea
                  placeholder="Cuéntanos en qué podemos ayudarte..."
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  required
                  className="w-full flex-1 min-h-[150px] px-4 py-4 bg-crema/30 border border-marron/15 rounded-xl text-sm text-marron-oscuro placeholder:text-marron/40 focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 focus:bg-white transition-all resize-none"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-xl border border-red-100">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                isLoading={enviando}
                disabled={enviado}
                className={`w-full sm:w-auto self-start px-8 py-4 text-sm font-bold shadow-lg ${enviado ? 'bg-green-600 hover:bg-green-700' : 'bg-rojo hover:bg-rojo-oscuro shadow-rojo/30'}`}
              >
                {enviado ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 mr-2" /> Mensaje Enviado
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" /> Enviar Mensaje
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>

        {/* 3. MAPA A TODO EL ANCHO (Cierre visual) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="w-full bg-white rounded-3xl overflow-hidden border border-marron/10 shadow-sm relative h-[250px] sm:h-[300px]"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242.5519863271861!2d-76.13181205857174!3d-13.422737421557244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x911017915ee6e665%3A0xdf7e55b565d63828!2zUmHDrWNlcw!5e0!3m2!1ses-419!2spe!4v1791752493219!5m2!1ses-419!2spe"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Ubicación de Raíces"
            className="absolute inset-0 grayscale-[20%] hover:grayscale-0 transition-all duration-500"
          />
          <a
            href={NEGOCIO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 bg-white text-marron-oscuro text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-lg hover:text-rojo hover:-translate-y-0.5 transition-all flex items-center gap-2"
          >
            Abrir en Google Maps <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </div>
  );
}
