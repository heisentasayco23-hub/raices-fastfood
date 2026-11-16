import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Clock, Users, Sparkles } from "lucide-react";

export default function BannerPromoSection() {
  return (
    <section className="relative py-12 sm:py-16 bg-marron-oscuro overflow-hidden">
      {/* Fondo: gradiente radial con foco central */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(228,115,33,0.15)_0%,_transparent_70%)]" />

      {/* Textura de puntos sutil */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #FFE8AA 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Halos difusos */}
      <div className="absolute -top-20 left-1/4 w-72 h-72 bg-rojo/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 right-1/4 w-72 h-72 bg-naranja/15 rounded-full blur-3xl" />

      {/* Líneas horizontales decorativas */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-naranja/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-naranja/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado compacto y horizontal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-px bg-naranja" />
              <span className="text-naranja text-[0.65rem] sm:text-xs font-bold tracking-[0.3em] uppercase">
                Ofertas que queman
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-crema leading-tight">
              Aprovecha antes{" "}
              <span className="text-naranja italic font-normal">
                que se agoten
              </span>
            </h2>
          </div>
          <Link
            to="/menu"
            className="group hidden sm:inline-flex items-center gap-2 text-crema/70 hover:text-naranja text-sm font-semibold transition-colors"
          >
            Ver todas las ofertas
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Grid de ofertas */}
        <div className="grid lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Oferta principal - Hamburguesas 2x1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-7 relative group"
          >
            <Link
              to="/menu"
              className="block relative rounded-3xl overflow-hidden bg-rojo min-h-[240px] sm:min-h-[280px] shadow-2xl shadow-rojo/20 hover:shadow-rojo/40 transition-shadow duration-500"
            >
              {/* Patrón de líneas diagonales decorativas */}
              <div
                className="absolute inset-0 opacity-[0.08] z-10 pointer-events-none"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #FFE8AA 0, #FFE8AA 1px, transparent 1px, transparent 20px)",
                }}
              />

              {/* Círculo decorativo */}
              <div className="absolute -top-16 -right-16 w-64 h-64 bg-naranja/30 rounded-full blur-2xl z-10 pointer-events-none" />

              {/* Imagen de fondo completa */}
              <img
                src="/imagenes/banners/promo-2x1.jpg"
                alt="Promo 2x1"
                className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/imagenes/hero/hamburguesa-hero.jpg";
                }}
              />

              {/* Overlay degradado horizontal */}
              <div className="absolute inset-0 bg-linear-to-r from-rojo/95 via-rojo/45 to-transparent" />
              <div className="absolute inset-0 bg-linear-to-t from-rojo-oscuro/30 via-transparent to-transparent" />

              {/* Contenido */}
              <div className="relative z-20 p-6 sm:p-8 max-w-[60%]">
                <div className="inline-flex items-center gap-1.5 bg-crema text-rojo text-[0.6rem] sm:text-xs font-bold px-3 py-1 rounded-full mb-4 shadow-lg">
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="h-3 w-3" />
                  </motion.div>
                  OFERTA ESPECIAL
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-crema leading-[1.05] mb-3 drop-shadow-lg">
                  Compra 2
                  <span className="block">
                    y lleva{" "}
                    <span className="text-naranja italic font-normal">
                      1 GRATIS
                    </span>
                  </span>
                </h3>

                <p className="text-crema/90 text-xs sm:text-sm mb-5 max-w-xs drop-shadow">
                  En todas nuestras hamburguesas clásicas.
                </p>

                <div className="inline-flex items-center gap-2 bg-crema/15 backdrop-blur-sm text-crema text-xs sm:text-sm font-semibold px-4 py-2 rounded-full border border-crema/20 group-hover:bg-crema group-hover:text-rojo transition-all">
                  Aprovechar
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>

              {/* Sticker esquina "HOY" */}
              <div className="absolute top-4 right-4 z-20 bg-crema text-rojo text-[0.6rem] sm:text-xs font-bold px-3 py-1.5 rounded-full shadow-xl flex items-center gap-1.5 border-2 border-crema/40 backdrop-blur-sm">
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Flame className="h-3 w-3" />
                </motion.div>
                HOY
              </div>
            </Link>
          </motion.div>

          {/* Columna derecha: 2 ofertas compactas */}
          <div className="lg:col-span-5 grid grid-rows-2 gap-4 sm:gap-5">
            {/* Alitas 2x1 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Link
                to="/menu"
                className="block relative rounded-3xl overflow-hidden bg-linear-to-br from-naranja to-naranja-oscuro min-h-[130px] sm:min-h-[135px] shadow-2xl shadow-naranja/20 hover:shadow-naranja/40 transition-shadow duration-500 group"
              >
                <img
                  src="/imagenes/banners/promo-alitas.jpg"
                  alt="Promo Alitas"
                  className="absolute right-0 top-0 bottom-0 w-2/3 h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{
                    maskImage:
                      "linear-gradient(to left, black 60%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to left, black 60%, transparent 100%)",
                  }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "/imagenes/hero/alitas-bbq-hero.jpg";
                  }}
                />

                <div className="relative z-10 p-5 sm:p-6 max-w-[55%]">
                  <span className="inline-flex items-center gap-1 text-marron-oscuro/90 text-[0.6rem] font-bold uppercase tracking-widest mb-1">
                    <Clock className="h-3 w-3" />
                    Martes
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-marron-oscuro leading-none mb-1">
                    Alitas 2x1
                  </h4>
                  <p className="text-marron-oscuro/70 text-[0.7rem]">
                    Todo el día
                  </p>
                </div>

                <div className="absolute top-3 right-3 bg-marron-oscuro text-crema text-[0.6rem] font-bold px-2.5 py-1 rounded-full shadow-lg">
                  50% OFF
                </div>
              </Link>
            </motion.div>

            {/* Combo Familiar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -4 }}
            >
              <Link
                to="/menu"
                className="block relative rounded-3xl overflow-hidden bg-linear-to-br from-marron to-marron-oscuro min-h-[130px] sm:min-h-[135px] shadow-2xl shadow-marron/30 hover:shadow-marron/50 transition-shadow duration-500 group"
              >
                <img
                  src="/imagenes/banners/promo-familiar.jpg"
                  alt="Promo Familiar"
                  className="absolute right-0 top-0 bottom-0 w-2/3 h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{
                    maskImage:
                      "linear-gradient(to left, black 60%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to left, black 60%, transparent 100%)",
                  }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "/imagenes/hero/pizza-artesanal-hero.jpg";
                  }}
                />

                <div className="relative z-10 p-5 sm:p-6 max-w-[55%]">
                  <span className="inline-flex items-center gap-1 text-crema/85 text-[0.6rem] font-bold uppercase tracking-widest mb-1">
                    <Users className="h-3 w-3" />
                    Familiar
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-crema leading-none mb-1">
                    -30% Off
                  </h4>
                  <p className="text-crema/70 text-[0.7rem]">
                    Para compartir
                  </p>
                </div>

                <div className="absolute top-3 right-3 bg-crema text-marron-oscuro text-[0.6rem] font-bold px-2.5 py-1 rounded-full shadow-lg">
                  FAMILIA
                </div>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* CTA inferior mobile */}
        <div className="sm:hidden text-center mt-8">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-crema/70 hover:text-naranja text-sm font-semibold transition-colors"
          >
            Ver todas las ofertas
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
