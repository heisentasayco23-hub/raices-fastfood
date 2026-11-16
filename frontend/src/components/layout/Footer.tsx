import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaWhatsapp, FaTiktok } from 'react-icons/fa';
import { NEGOCIO } from '../../utils/constantes';

const enlacesExplorar = [
  { to: '/menu', label: 'Menú' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/reservas', label: 'Reservas' },
  { to: '/contacto', label: 'Contacto' },
];

const redesSociales = [
  {
    icon: FaInstagram,
    href: NEGOCIO.instagram,
    label: 'Instagram',
    hoverColor: 'hover:bg-[#E1306C] hover:border-[#E1306C]',
  },
  {
    icon: FaFacebookF,
    href: NEGOCIO.facebook,
    label: 'Facebook',
    hoverColor: 'hover:bg-[#1877F2] hover:border-[#1877F2]',
  },
  {
    icon: FaTiktok,
    href: NEGOCIO.tiktok,
    label: 'TikTok',
    hoverColor: 'hover:bg-black hover:border-black',
  },
  {
    icon: FaWhatsapp,
    href: `https://wa.me/${NEGOCIO.whatsapp.replace('+', '')}`,
    label: 'WhatsApp',
    hoverColor: 'hover:bg-[#25D366] hover:border-[#25D366]',
  },
];

export default function Footer() {
  const añoActual = new Date().getFullYear();

  return (
    <footer className="relative bg-marron-oscuro text-crema overflow-hidden pt-12 sm:pt-20 pb-20 lg:pb-12">
      {/* Decoraciones */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-naranja/30 to-transparent" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-rojo/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-naranja/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 mb-12">

          {/* 1. Marca y Redes (4 columnas) */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <Link to="/" className="inline-block mb-4 group">
              <p className="font-serif italic text-4xl sm:text-5xl font-bold text-crema leading-none group-hover:text-naranja transition-colors drop-shadow-md">
                Raíces
              </p>
              <p className="text-[0.6rem] sm:text-[0.65rem] text-naranja tracking-[0.4em] font-bold mt-2 uppercase">
                Fast Food
              </p>
            </Link>

            <p className="text-crema/60 text-xs sm:text-sm mb-6 max-w-xs leading-relaxed">
              El sabor que conecta, directo del fuego a tu mesa. Comida rápida peruana hecha con sazón de casa.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5">
              {redesSociales.map((red) => {
                const Icon = red.icon;
                return (
                  <motion.a
                    key={red.label}
                    href={red.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={red.label}
                    whileHover={{ y: -3 }}
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-transparent flex items-center justify-center transition-all duration-300 border border-crema/20 ${red.hoverColor} group`}
                  >
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-crema group-hover:text-white transition-colors" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* 2. Enlaces Rápidos (2 columnas) - En móvil se agrupa con Contacto */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <h3 className="text-naranja text-[0.65rem] sm:text-[0.7rem] uppercase tracking-[0.2em] font-bold mb-4 sm:mb-6">
              Explora
            </h3>
            <ul className="space-y-2.5 sm:space-y-3.5">
              {enlacesExplorar.map((enlace) => (
                <li key={enlace.to}>
                  <Link to={enlace.to} className="text-xs sm:text-sm text-crema/70 hover:text-crema transition-colors flex items-center justify-center lg:justify-start gap-2">
                    {enlace.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link to="/mi-perfil" className="text-xs sm:text-sm text-crema/70 hover:text-crema transition-colors flex items-center justify-center lg:justify-start gap-2">
                  Mi Perfil
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Contacto (3 columnas) */}
          <div className="lg:col-span-3 text-center lg:text-left">
            <h3 className="text-naranja text-[0.65rem] sm:text-[0.7rem] uppercase tracking-[0.2em] font-bold mb-4 sm:mb-6">
              Contacto
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex flex-col sm:flex-row items-center lg:items-start gap-1.5 sm:gap-3 text-crema/70">
                <MapPin className="w-4 h-4 text-crema/40 shrink-0 hidden sm:block" />
                <a href={NEGOCIO.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-crema transition-colors leading-relaxed text-center sm:text-left">
                  {NEGOCIO.direccion}<br/>
                  <span className="text-[0.65rem] sm:text-xs text-crema/50 mt-1 block">{NEGOCIO.ciudad}, {NEGOCIO.pais}</span>
                </a>
              </li>
              <li className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 text-crema/70">
                <Phone className="w-4 h-4 text-crema/40 shrink-0 hidden sm:block" />
                <a href={`https://wa.me/${NEGOCIO.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-crema transition-colors">
                  {NEGOCIO.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 text-crema/70">
                <Mail className="w-4 h-4 text-crema/40 shrink-0 hidden sm:block" />
                <a href={`mailto:${NEGOCIO.email}`} className="hover:text-crema transition-colors break-all">
                  {NEGOCIO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Horario y CTA (3 columnas) */}
          <div className="lg:col-span-3 text-center lg:text-left">
            <h3 className="text-naranja text-[0.65rem] sm:text-[0.7rem] uppercase tracking-[0.2em] font-bold mb-4 sm:mb-6">
              Horario
            </h3>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center lg:items-start gap-2 sm:gap-3 text-xs sm:text-sm text-crema/70 mb-6">
              <Clock className="w-4 h-4 text-crema/40 shrink-0 hidden sm:block mt-0.5" />
              <div className="space-y-1.5 w-full max-w-[200px]">
                <div className="flex justify-between">
                  <span>Lun - Vie</span>
                  <span className="font-semibold text-crema">11:00 – 22:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábado</span>
                  <span className="font-semibold text-crema">16:00 – 23:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingo</span>
                  <span className="font-semibold text-crema">11:00 – 22:00</span>
                </div>
              </div>
            </div>

            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-crema hover:text-naranja transition-colors justify-center lg:justify-start w-full"
            >
              Ordenar ahora
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-[0.65rem] sm:text-xs text-crema/40 pt-6 border-t border-crema/10">
          <p className="text-center md:text-left">
            © {añoActual} {NEGOCIO.nombreCompleto}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-1.5">
            <span>Hecho con</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-rojo"
            >
              ♥
            </motion.span>
            <span>en {NEGOCIO.pais}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
