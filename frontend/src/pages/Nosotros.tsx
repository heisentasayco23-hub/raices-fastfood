import { motion } from 'framer-motion';
import { Heart, Leaf, Award, Users, MapPin, Clock } from 'lucide-react';
import Card from '../components/ui/Card';
import { NEGOCIO } from '../utils/constantes';

const valores = [
  {
    icon: Heart,
    titulo: 'Sazón de Casa',
    texto: 'Cada plato lo preparamos como si fuera para nuestra familia.',
  },
  {
    icon: Leaf,
    titulo: 'Ingredientes Frescos',
    texto: 'Seleccionamos productos locales de la mejor calidad.',
  },
  {
    icon: Award,
    titulo: 'Calidad Garantizada',
    texto: 'Nos comprometemos con cada pedido que sale de cocina.',
  },
  {
    icon: Users,
    titulo: 'Ambiente Familiar',
    texto: 'Un espacio pensado para compartir con los tuyos.',
  },
];

export default function Nosotros() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-marron-oscuro to-marron text-crema">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-crema/20 text-xs font-bold uppercase tracking-wider mb-4">
              Nuestra Historia
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Raíces, más que comida rápida
            </h1>
            <p className="text-lg text-crema/80 leading-relaxed">
              Nacimos en {NEGOCIO.ciudad} con una idea simple: demostrar que la
              comida rápida puede ser honesta, deliciosa y con el sabor de
              casa. Cada receta lleva el cariño de nuestra cocina y el
              respeto por los ingredientes de nuestra tierra.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Historia */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="/imagenes/historia/ambiente.jpg"
              alt="Ambiente Raíces"
              className="w-full rounded-3xl shadow-2xl object-cover aspect-[4/3]"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  '/imagenes/logo/logo-raices.png';
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-marron-oscuro mb-4">
              El sabor que vuelve a tus raíces
            </h2>
            <div className="space-y-4 text-marron/70 leading-relaxed">
              <p>
                En Raíces no solo cocinamos: rescatamos los sabores de
                siempre. Nuestras hamburguesas, alitas y salchipapas llevan la
                sazón peruana que nos identifica.
              </p>
              <p>
                Cada plato que sale de nuestra cocina está hecho al momento,
                con ingredientes frescos y el cariño de un equipo que ama lo
                que hace.
              </p>
              <p>
                Te esperamos en {NEGOCIO.direccion} para que vivas la
                experiencia Raíces: comida rápida, sabor de casa.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-marron-oscuro mb-3">
              Lo que nos define
            </h2>
            <p className="text-marron/60 max-w-xl mx-auto">
              Cuatro pilares que guían cada plato que preparamos
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {valores.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.titulo}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card padding="lg" hover className="h-full text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-rojo/10 text-rojo mb-4">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-bold text-marron-oscuro mb-2">
                      {v.titulo}
                    </h3>
                    <p className="text-sm text-marron/60">{v.texto}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Info local */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 gap-6">
          <Card padding="lg">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-rojo/10 text-rojo shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-marron-oscuro mb-1">
                  Visítanos
                </h3>
                <p className="text-sm text-marron/70">{NEGOCIO.direccion}</p>
                <p className="text-sm text-marron/70">
                  {NEGOCIO.ciudad}, {NEGOCIO.pais}
                </p>
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-rojo/10 text-rojo shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-marron-oscuro mb-1">
                  Horarios
                </h3>
                <p className="text-sm text-marron/70">Lun – Vie: 11:00 – 22:00</p>
                <p className="text-sm text-marron/70">Sábado: 16:00 – 23:00</p>
                <p className="text-sm text-marron/70">Domingo: 11:00 – 22:00</p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
