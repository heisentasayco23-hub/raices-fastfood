import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categoriaService } from '../../services/categoriaService';
import type { Categoria } from '../../types';

// Configuración visual de las 5 categorías destacadas
// (orden, tagline, descripción, imagen, tamaño)
const CATEGORIAS_VISUALES: Record<
  string,
  {
    numero: string;
    tagline: string;
    descripcion: string;
    imagen: string;
    grande: boolean;
  }
> = {
  hamburguesas: {
    numero: '01',
    tagline: 'LAS REINAS',
    descripcion: 'Hamburguesa artesanal, cheddar y tocino',
    imagen: '/imagenes/categorias/hamburguesas.png',
    grande: true,
  },
  empapate: {
    numero: '02',
    tagline: 'LAS CLÁSICAS',
    descripcion: 'Papas nativas, frankfurter y todo el sabor peruano',
    imagen: '/imagenes/categorias/empapate.png',
    grande: false,
  },
  alitas: {
    numero: '03',
    tagline: 'LAS PICANTES',
    descripcion: 'BBQ, búfalo, acevichadas y broster',
    imagen: '/imagenes/categorias/alitas.png',
    grande: false,
  },
  parrillas: {
    numero: '04',
    tagline: 'A LA PARRILLA',
    descripcion: 'Pollo a la parrilla, queso y chorizo',
    imagen: '/imagenes/categorias/parrillas.png',
    grande: false,
  },
  bebidas: {
    numero: '05',
    tagline: 'LAS FRESCAS',
    descripcion: 'Limonadas, jugos y bebidas heladas',
    imagen: '/imagenes/categorias/bebidas.png',
    grande: false,
  },
};

// Slugs que se agrupan en "Bebidas"
const SLUGS_BEBIDAS = [
  'drinks',
  'jugos',
  'frozens',
  'bebidas-calientes',
  'happy-drinks',
];

const ORDEN_DESTACADAS = [
  'hamburguesas',
  'empapate',
  'alitas',
  'parrillas',
  'bebidas',
];

export default function MenuCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await categoriaService.listar();
        setCategorias(data);
      } catch (error) {
        console.error('Error al cargar categorías:', error);
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  // Contar productos por categoría visual
  const contarProductos = (slugVisual: string) => {
    if (slugVisual === 'bebidas') {
      return categorias
        .filter((c) => SLUGS_BEBIDAS.includes(c.slug))
        .reduce((acc, c) => acc + (c._count?.productos || 0), 0);
    }
    const cat = categorias.find((c) => c.slug === slugVisual);
    return cat?._count?.productos || 0;
  };

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden bg-crema">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-linear-to-b from-crema via-naranja/5 to-crema" />
      <div className="absolute inset-0 bg-flame-pattern opacity-30" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-naranja/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-32 w-80 h-80 bg-rojo/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado editorial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-12 gap-6 mb-10 sm:mb-12"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-px bg-rojo" />
              <span className="text-rojo text-[0.65rem] sm:text-xs font-bold tracking-[0.3em] uppercase">
                Nuestro Menú
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-marron-oscuro leading-[1.1]">
              Cuatro mundos,
              <span className="block text-rojo italic font-normal">
                un solo fuego.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-marron/20 flex items-end">
            <p className="text-marron/70 text-sm sm:text-base">
              Cada categoría tiene su propia personalidad. Explora la que más
              te llame y descubre por qué nuestros clientes vuelven siempre.
            </p>
          </div>
        </motion.div>

        {/* Grid: 1 grande + 4 pequeñas */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 lg:grid-rows-2 lg:h-[600px]">
          {ORDEN_DESTACADAS.map((slug, i) => {
            const visual = CATEGORIAS_VISUALES[slug];
            if (!visual) return null;

            const cantidad = cargando ? 0 : contarProductos(slug);
            const layoutClases = visual.grande
              ? 'col-span-2 lg:col-span-2 lg:row-span-2'
              : '';

            return (
              <motion.div
                key={slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`${layoutClases} min-h-[220px] sm:min-h-[260px]`}
              >
                <Link
                  to={`/menu?categoria=${slug}`}
                  className="group block relative h-full w-full rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500"
                >
                  {/* Imagen de fondo */}
                  <img
                    src={visual.imagen}
                    alt={slug}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        '/imagenes/logo/logo-raices.png';
                    }}
                  />

                  {/* Overlay: oscuro abajo, transparente arriba */}
                  <div className="absolute inset-0 bg-linear-to-t from-marron-oscuro/90 via-marron-oscuro/40 to-transparent" />

                  {/* Acento en hover */}
                  <div className="absolute inset-0 bg-linear-to-tr from-rojo/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Número decorativo grande */}
                  <span
                    className={`
                      absolute top-3 right-4 font-bold text-crema/25 group-hover:text-crema/40 select-none transition-colors
                      ${visual.grande ? 'text-6xl sm:text-7xl lg:text-8xl' : 'text-4xl sm:text-5xl'}
                      leading-none
                    `}
                  >
                    {visual.numero}
                  </span>

                  {/* Tagline */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span className="inline-block bg-crema/95 backdrop-blur-sm text-marron-oscuro text-[0.55rem] sm:text-[0.65rem] font-bold tracking-widest px-2.5 py-1 rounded-full shadow-sm">
                      {visual.tagline}
                    </span>
                  </div>

                  {/* Contenido inferior */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                    <h3
                      className={`
                        font-bold text-crema leading-tight mb-1
                        ${
                          visual.grande
                            ? 'text-xl sm:text-2xl lg:text-3xl'
                            : 'text-base sm:text-lg'
                        }
                      `}
                    >
                      {slug === 'bebidas'
                        ? 'Bebidas'
                        : categorias.find((c) => c.slug === slug)?.nombre || slug}
                    </h3>
                    <p
                      className={`
                        text-crema/80 mb-3
                        ${
                          visual.grande
                            ? 'text-xs sm:text-sm max-w-md'
                            : 'text-[0.7rem] sm:text-xs line-clamp-2'
                        }
                      `}
                    >
                      {visual.descripcion}
                    </p>

                    {/* CTA + contador */}
                    <div className="flex items-center justify-between">
                      <span className="text-crema/60 text-[0.6rem] sm:text-[0.65rem] font-semibold uppercase tracking-widest">
                        {cargando
                          ? '...'
                          : `${cantidad} ${cantidad === 1 ? 'plato' : 'platos'}`}
                      </span>
                      <div
                        className={`
                          rounded-full bg-crema/20 group-hover:bg-crema backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:rotate-45
                          ${visual.grande ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-7 h-7 sm:w-8 sm:h-8'}
                        `}
                      >
                        <ArrowUpRight
                          className={`
                            text-crema group-hover:text-rojo transition-colors
                            ${visual.grande ? 'w-3.5 h-3.5 sm:w-4 sm:h-4' : 'w-3 h-3'}
                          `}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA inferior */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10 sm:mt-12 pt-6 border-t border-marron/10"
        >
          <p className="text-marron/70 text-sm">
            ¿Listo para ver todo el menú completo?
          </p>
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 text-marron-oscuro font-bold text-sm hover:text-rojo transition-colors"
          >
            Explorar el menú completo
            <span className="w-6 h-6 rounded-full bg-marron-oscuro group-hover:bg-rojo flex items-center justify-center transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5 text-crema group-hover:rotate-45 transition-transform" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
