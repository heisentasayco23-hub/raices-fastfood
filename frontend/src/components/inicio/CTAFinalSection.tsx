import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, Phone, MapPin } from "lucide-react";
import Button from "../ui/Button";
import { NEGOCIO } from "../../utils/constantes";

export default function CTAFinalSection() {
  return (
    <section className="relative bg-crema overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-crema via-naranja/5 to-crema" />
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-rojo/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-naranja/15 rounded-full blur-3xl" />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-rojo/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="flex justify-center lg:justify-start items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring" }}
                >
                  <Star className="h-5 w-5 fill-naranja text-naranja" />
                </motion.div>
              ))}
              <span className="text-marron/60 text-xs ml-2 font-semibold">
                4.9 · 128 reviews
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-marron-oscuro leading-[1.05] mb-4">
              ¿Listo para
              <span className="block text-rojo italic font-normal mt-1">
                probar el fuego?
              </span>
            </h2>

            <p className="text-marron/70 text-sm sm:text-base lg:text-lg mb-6 max-w-lg mx-auto lg:mx-0">
              Reserva tu mesa o pide online. El sabor de Raíces te está
              esperando, recién hecho y directo del fuego.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-6">
              <Link to="/reservas" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full bg-rojo hover:bg-rojo-oscuro text-crema group shadow-xl shadow-rojo/30"
                >
                  Reservar ahora
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/menu" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-marron text-marron hover:bg-marron hover:text-crema"
                >
                  Pedir online
                </Button>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-5 border-t border-marron/15">
              <div className="flex items-center gap-2 text-marron/70 text-xs sm:text-sm">
                <Phone className="h-4 w-4 text-rojo" />
                <span>{NEGOCIO.whatsappDisplay}</span>
              </div>
              <div className="flex items-center gap-2 text-marron/70 text-xs sm:text-sm">
                <MapPin className="h-4 w-4 text-rojo" />
                <span className="truncate max-w-[200px]">
                  {NEGOCIO.direccion}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative order-first lg:order-last"
          >
            <div className="relative max-w-[240px] sm:max-w-[280px] lg:max-w-[320px] mx-auto">
              <div className="absolute inset-0 bg-linear-to-br from-rojo/25 to-naranja/20 rounded-full blur-2xl" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border-2 border-dashed border-rojo/25"
              />
              <motion.img
                src="/imagenes/mascota/mascota-delivery.png"
                alt="Mascota Raíces con delivery"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full h-auto drop-shadow-2xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/imagenes/mascota/mascota-celebrando.png";
                }}
              />
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-1 -left-2 sm:-left-4 bg-marron-oscuro rounded-xl shadow-xl px-3 py-2 border border-naranja/30"
              >
                <p className="text-[0.55rem] text-naranja font-bold uppercase tracking-widest leading-none mb-0.5">
                  Delivery
                </p>
                <p className="text-xs font-bold text-crema leading-none">
                  En 30 min
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
