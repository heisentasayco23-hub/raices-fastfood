import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const espacios = [
  {
    id: "salon",
    numero: "01",
    imagen: "/imagenes/espacios/salon-principal.jpg",
    titulo: "Salón Principal",
    descripcion:
      "El corazón de Raíces. Ambiente cálido y acogedor con mesas de madera, ladrillo expuesto y luces Edison.",
    capacidad: "40 personas",
    destacado: "Ambiente cálido",
  },
  {
    id: "terraza",
    numero: "02",
    imagen: "/imagenes/espacios/terraza.jpg",
    titulo: "Terraza",
    descripcion:
      "Al aire libre con luces de cadena, plantas y el mejor atardecer de la ciudad. Perfecta para las noches cálidas.",
    capacidad: "20 personas",
    destacado: "Al aire libre",
  },
  {
    id: "barra",
    numero: "03",
    imagen: "/imagenes/espacios/barra.jpg",
    titulo: "Barra",
    descripcion:
      "Zona social para compartir tragos y bocadillos. Nuestros bartenders preparan los mejores cócteles de autor.",
    capacidad: "12 personas",
    destacado: "Zona social",
  },
  {
    id: "familiar",
    numero: "04",
    imagen: "/imagenes/espacios/zona-familiar.jpg",
    titulo: "Zona Familiar",
    descripcion:
      "Espacio privado ideal para cumpleaños, reuniones familiares y eventos corporativos pequeños.",
    capacidad: "15 personas",
    destacado: "Eventos privados",
  },
];

export default function EspaciosSection() {
  const [activo, setActivo] = useState(0);
  const espacioActivo = espacios[activo];

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-crema overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-crema via-naranja/5 to-crema" />
      <div className="absolute inset-0 bg-flame-pattern opacity-20" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-naranja/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-rojo/10 rounded-full blur-3xl" />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-rojo/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-12 gap-6 mb-10 sm:mb-14"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-px bg-rojo" />
              <span className="text-rojo text-[0.65rem] sm:text-xs font-bold tracking-[0.3em] uppercase">
                Nuestros Espacios
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-marron-oscuro leading-[1.1]">
              Un lugar para
              <span className="block text-rojo italic font-normal">
                cada momento.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-marron/20 flex items-end">
            <p className="text-marron/70 text-sm sm:text-base">
              Desde cenas íntimas hasta celebraciones con amigos. Conoce los
              espacios que hacen de Raíces un lugar especial.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Lista de espacios - Izquierda */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="flex flex-col">
              {espacios.map((espacio, i) => {
                const estaActivo = i === activo;
                return (
                  <motion.button
                    key={espacio.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    onClick={() => setActivo(i)}
                    className="group relative text-left py-5 lg:py-6 transition-all duration-500"
                  >
                    <div className="flex items-start gap-5 lg:gap-7 pl-5 lg:pl-7">
                      <span
                        className={`
                          font-bold leading-none transition-all duration-500 shrink-0 pt-1
                          ${
                            estaActivo
                              ? "text-rojo text-4xl sm:text-5xl"
                              : "text-marron/25 text-2xl sm:text-3xl group-hover:text-marron/50"
                          }
                        `}
                      >
                        {espacio.numero}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                          <h3
                            className={`
                              font-bold leading-tight transition-colors duration-300
                              ${
                                estaActivo
                                  ? "text-marron-oscuro text-xl sm:text-2xl"
                                  : "text-marron/60 text-lg sm:text-xl group-hover:text-marron-oscuro"
                              }
                            `}
                          >
                            {espacio.titulo}
                          </h3>
                          {estaActivo && (
                            <motion.div
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: "spring", stiffness: 300 }}
                              className="w-8 h-8 rounded-full bg-rojo flex items-center justify-center shrink-0 shadow-lg shadow-rojo/30"
                            >
                              <ArrowRight className="w-4 h-4 text-crema" />
                            </motion.div>
                          )}
                        </div>

                        <AnimatePresence initial={false}>
                          {estaActivo && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.35, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <p className="text-marron/70 text-sm mt-2.5 mb-4 leading-relaxed max-w-md">
                                {espacio.descripcion}
                              </p>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 bg-rojo text-crema text-[0.7rem] font-bold px-3 py-1.5 rounded-full shadow-sm">
                                  <Users className="w-3.5 h-3.5" />
                                  {espacio.capacidad}
                                </span>
                                <span className="inline-flex items-center gap-1.5 bg-marron-oscuro/10 text-marron-oscuro text-[0.7rem] font-bold px-3 py-1.5 rounded-full border border-marron-oscuro/20">
                                  {espacio.destacado}
                                </span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {!estaActivo && (
                          <p className="text-marron/40 text-sm mt-1">
                            {espacio.capacidad}
                          </p>
                        )}
                      </div>
                    </div>

                    {estaActivo && (
                      <motion.div
                        layoutId="indicador-espacio"
                        className="absolute left-0 top-5 bottom-5 w-1 bg-rojo rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}

                    {i !== espacios.length - 1 && (
                      <div className="absolute bottom-0 left-5 lg:left-7 right-0 h-px bg-linear-to-r from-marron/20 to-transparent" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Imagen grande - Derecha */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-rojo/15 rounded-3xl transform rotate-2" />
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border border-marron/10">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={espacioActivo.id}
                    src={espacioActivo.imagen}
                    alt={espacioActivo.titulo}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/imagenes/hero/hamburguesa-hero.jpg";
                    }}
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-linear-to-t from-marron-oscuro/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[0.65rem] text-naranja uppercase tracking-widest font-bold mb-1.5">
                      {espacioActivo.destacado}
                    </p>
                    <h3 className="text-crema text-2xl sm:text-3xl font-bold drop-shadow-lg">
                      {espacioActivo.titulo}
                    </h3>
                  </div>
                  <div className="bg-marron-oscuro/80 backdrop-blur-md rounded-full px-3.5 py-2 border border-naranja/40 shrink-0">
                    <p className="text-crema text-xs font-bold">
                      {espacioActivo.capacidad}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 sm:mt-16 pt-6 border-t border-marron/15"
        >
          <div className="flex items-center gap-2 text-marron/70 text-sm">
            <MapPin className="w-4 h-4 text-rojo" />
            <span>Te esperamos en el corazón de la ciudad</span>
          </div>
          <Link
            to="/reservas"
            className="group inline-flex items-center gap-2 text-marron-oscuro font-bold text-sm hover:text-rojo transition-colors"
          >
            Reservar tu mesa
            <span className="w-6 h-6 rounded-full bg-marron-oscuro group-hover:bg-rojo flex items-center justify-center transition-colors">
              <ArrowRight className="w-3.5 h-3.5 text-crema transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
