import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Star, Users, Award, MapPin } from 'lucide-react';
import Button from '../ui/Button';
import { NEGOCIO } from '../../utils/constantes';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

const stats = [
  { icon: Award, valor: '+5', label: 'Años' },
  { icon: Users, valor: '5k+', label: 'Pedidos' },
  { icon: Star, valor: '4.9★', label: 'Reviews' },
];

export default function HeroInicio() {
  // Detectar si está abierto (Lun-Vie y Dom 11-22, Sáb 16-23)
  const ahora = new Date();
  const dia = ahora.getDay();
  const hora = ahora.getHours();
  const esSabado = dia === 6;
  const apertura = esSabado ? 16 : 11;
  const cierre = esSabado ? 23 : 22;
  const abierto = hora >= apertura && hora < cierre;

  return (
    <section className="relative bg-marron-oscuro min-h-[80vh] sm:min-h-[85vh] xl:min-h-[calc(100vh-76px)] flex items-center overflow-hidden pt-24 sm:pt-28 lg:pt-32">
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <img
          src="/imagenes/hero/hamburguesa-hero.jpg"
          alt="Hamburguesa Raíces"
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              '/imagenes/logo/logo-raices.png';
          }}
        />

        <div className="absolute inset-0 bg-linear-to-r from-marron-oscuro/95 via-marron-oscuro/60 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-marron-oscuro/50 via-transparent to-marron-oscuro/30" />

        {/* Vignette radial */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 50%, rgba(62,38,20,0.4) 100%)',
          }}
        />

        {/* Patrón de llamas */}
        <div className="absolute inset-0 bg-flame-pattern opacity-[0.06]" />
      </div>

      {/* Halos decorativos */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-naranja/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-rojo/20 rounded-full blur-3xl pointer-events-none" />

      {/* Brasas flotantes (desktop) */}
      <div className="hidden lg:block pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.7, 0],
              y: [-10, -80, -150],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'easeOut',
            }}
            className="absolute w-1.5 h-1.5 bg-naranja rounded-full shadow-lg shadow-naranja/50"
            style={{ bottom: '20%', left: `${10 + i * 14}%` }}
          />
        ))}
      </div>

      {/* Contenido */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.div
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Badge abierto/cerrado */}
            <motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex flex-wrap items-center justify-center gap-2 mb-4 sm:mb-5"
            >
              <span
                className={[
                  'inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[0.65rem] sm:text-xs font-bold border backdrop-blur-md',
                  abierto
                    ? 'bg-green-500/15 text-green-400 border-green-500/40'
                    : 'bg-red-500/15 text-red-400 border-red-500/40',
                ].join(' ')}
              >
                <span
                  className={[
                    'w-1.5 h-1.5 rounded-full animate-pulse',
                    abierto ? 'bg-green-400' : 'bg-red-400',
                  ].join(' ')}
                />
                {abierto ? 'Abierto ahora' : 'Cerrado'}
              </span>
            </motion.div>

            {/* Titular */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] xl:text-6xl font-bold text-crema leading-[1.05] mb-4 sm:mb-5"
              style={{
                textShadow:
                  '0 4px 20px rgba(62,38,20,0.95), 0 2px 6px rgba(62,38,20,0.8)',
              }}
            >
              El sabor que se siente
              <span className="block text-naranja italic font-normal mt-0.5">
                en cada bocado.
              </span>
            </motion.h1>

            {/* Subtítulo */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-sm sm:text-base lg:text-lg text-crema/95 mb-6 sm:mb-7 max-w-lg mx-auto lg:mx-0 font-medium leading-relaxed"
              style={{
                textShadow: '0 2px 10px rgba(62,38,20,0.95)',
              }}
            >
              Hamburguesas a la brasa con carne 100% de res, queso fundido y el
              sazón que nos hace únicos.{' '}
              <span className="text-naranja font-bold">
                Listas en menos de 30 min.
              </span>
            </motion.p>

            {/* Botones */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center lg:justify-start mb-6 sm:mb-7"
            >
              <Link to="/menu" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full bg-rojo hover:bg-naranja text-crema group shadow-2xl shadow-rojo/50 hover:shadow-naranja/60 transition-all"
                >
                  Ver menú completo
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/reservas" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full bg-crema/15 backdrop-blur-md border-2 border-crema/40 text-crema hover:bg-crema hover:text-marron-oscuro hover:border-crema shadow-lg"
                >
                  Reservar mesa
                </Button>
              </Link>
            </motion.div>

            {/* Nota */}
            <motion.div
              variants={fadeUp}
              custom={4}
              className="flex items-center justify-center lg:justify-start text-crema/70 text-[0.7rem] sm:text-xs mb-8 sm:mb-10"
            >
              <span>Delivery disponible solo en Chincha Alta</span>
            </motion.div>

            {/* Estadísticas */}
            <motion.div
              variants={fadeUp}
              custom={5}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 sm:gap-x-8 gap-y-4 pt-4 border-t border-crema/15"
            >
              {stats.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 bg-naranja/20 rounded-full flex items-center justify-center shrink-0 border border-naranja/40">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-naranja" />
                    </div>
                    <div>
                      <p className="text-xl sm:text-2xl font-bold text-crema leading-none">
                        {s.valor}
                      </p>
                      <p className="text-[0.65rem] sm:text-[0.7rem] text-crema/70 uppercase tracking-widest font-semibold mt-0.5">
                        {s.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Info ubicación flotante (desktop) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="hidden lg:flex flex-col items-end gap-2 absolute bottom-8 right-8 text-right"
      >
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <MapPin className="w-4 h-4 text-naranja" />
          </motion.div>
          <p className="text-[0.6rem] text-naranja uppercase tracking-widest font-bold">
            Visítanos
          </p>
        </div>

        <p
          className="text-crema text-sm font-bold max-w-xs"
          style={{ textShadow: '0 2px 8px rgba(62,38,20,0.9)' }}
        >
          {NEGOCIO.direccion}
        </p>

        <p
          className="text-crema/70 text-xs"
          style={{ textShadow: '0 2px 8px rgba(62,38,20,0.9)' }}
        >
          Lun - Dom: 11:00 - 22:00
        </p>
        <p
          className="text-crema/70 text-xs"
          style={{ textShadow: '0 2px 8px rgba(62,38,20,0.9)' }}
        >
          Sáb: 16:00 - 23:00 ↩
        </p>
      </motion.div>

      {/* Indicador scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden xl:flex flex-col items-center gap-1.5 pointer-events-none"
      >
        <span className="text-[0.6rem] text-crema/70 font-semibold uppercase tracking-widest">
          Descubre más
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border-2 border-crema/40 rounded-full flex justify-center pt-1.5 backdrop-blur-sm bg-crema/5"
        >
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-0.5 h-1.5 bg-naranja rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
