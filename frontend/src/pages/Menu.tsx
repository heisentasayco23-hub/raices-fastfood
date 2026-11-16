import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, Plus, Minus, Flame } from 'lucide-react';
import toast from 'react-hot-toast';
import { productoService } from '../services/productoService';
import { categoriaService } from '../services/categoriaService';
import { useCarritoStore } from '../store/useCarritoStore';
import { formatCurrency } from '../utils/formatCurrency';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Spinner from '../components/ui/Spinner';
import Modal from '../components/ui/Modal';
import type { Categoria, Producto } from '../types';

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [productoDetalle, setProductoDetalle] = useState<Producto | null>(null);

  const categoriaActiva = searchParams.get('categoria') || '';
  const agregar = useCarritoStore((s) => s.agregar);
  const cantidadTotal = useCarritoStore((s) =>
    s.items.reduce((acc, i) => acc + i.cantidad, 0)
  );

  // Cargar categorías una vez
  useEffect(() => {
    (async () => {
      try {
        const cats = await categoriaService.listar();
        setCategorias(cats);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  // Cargar productos cuando cambia la categoría
  useEffect(() => {
    (async () => {
      setCargando(true);
      try {
        const catActual = categorias.find((c) => c.slug === categoriaActiva);
        const prod = await productoService.listar({
          categoriaId: catActual?.id,
        });
        setProductos(prod);
      } catch (error) {
        console.error(error);
      } finally {
        setCargando(false);
      }
    })();
  }, [categoriaActiva, categorias]);

  const productosFiltrados = useMemo(() => {
    if (!busqueda.trim()) return productos;
    const q = busqueda.toLowerCase();
    return productos.filter(
      (p) =>
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q)
    );
  }, [productos, busqueda]);

  const handleAgregar = (prod: Producto) => {
    agregar(prod);
    toast.success(`${prod.nombre} agregado al carrito`);
  };

  const cambiarCategoria = (slug: string) => {
    if (slug) setSearchParams({ categoria: slug });
    else setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-marron-oscuro mb-2">
          Nuestro Menú
        </h1>
        <p className="text-marron/60">
          Elige tus platos favoritos y agrégalos al carrito
        </p>
      </div>

      {/* Búsqueda */}
      <div className="mb-6">
        <Input
          placeholder="Buscar productos..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          iconoIzquierda={<Search className="w-4 h-4" />}
        />
      </div>

      {/* Categorías */}
      <div className="mb-8 overflow-x-auto scrollbar-hide -mx-4 px-4">
        <div className="flex gap-2 min-w-max">
          <button
            onClick={() => cambiarCategoria('')}
            className={[
              'px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all',
              !categoriaActiva
                ? 'bg-rojo text-crema shadow-lg shadow-rojo/30'
                : 'bg-white text-marron-oscuro border border-marron/10 hover:border-rojo/30',
            ].join(' ')}
          >
            Todos
          </button>
          {categorias.map((cat) => (
            <button
              key={cat.id}
              onClick={() => cambiarCategoria(cat.slug)}
              className={[
                'px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2',
                categoriaActiva === cat.slug
                  ? 'bg-rojo text-crema shadow-lg shadow-rojo/30'
                  : 'bg-white text-marron-oscuro border border-marron/10 hover:border-rojo/30',
              ].join(' ')}
            >
              <span>{cat.icono || '🍽️'}</span>
              {cat.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* Productos */}
      {cargando ? (
        <div className="py-20">
          <Spinner size="lg" texto="Cargando menú..." />
        </div>
      ) : productosFiltrados.length === 0 ? (
        <Card padding="lg" className="text-center py-16">
          <p className="text-5xl mb-4">🍽️</p>
          <p className="font-bold text-marron-oscuro mb-1">
            No encontramos productos
          </p>
          <p className="text-sm text-marron/60">
            Intenta con otra búsqueda o categoría
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {productosFiltrados.map((prod, i) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Card
                padding="none"
                hover
                className="overflow-hidden h-full flex flex-col"
              >
                <button
                  onClick={() => setProductoDetalle(prod)}
                  className="aspect-square bg-crema/40 flex items-center justify-center overflow-hidden relative group"
                >
                  {prod.imagen ? (
                    <img
                      src={prod.imagen}
                      alt={prod.nombre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <span className="text-6xl">🍔</span>
                  )}
                  {prod.destacado && (
                    <div className="absolute top-2 left-2">
                      <Badge variant="rojo">⭐ Top</Badge>
                    </div>
                  )}
                  {prod.nivelPicante > 2 && (
                    <div className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-lg flex items-center gap-1 text-xs font-bold">
                      <Flame className="w-3 h-3" />
                      {prod.nivelPicante}
                    </div>
                  )}
                </button>

                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-marron-oscuro text-sm mb-1 line-clamp-1">
                    {prod.nombre}
                  </h3>
                  <p className="text-xs text-marron/50 mb-3 line-clamp-2 flex-1">
                    {prod.descripcion}
                  </p>

                  <div className="flex items-center justify-between gap-2">
                    <p className="text-lg font-bold text-rojo">
                      {formatCurrency(Number(prod.precio))}
                    </p>
                    <Button
                      size="sm"
                      onClick={() => handleAgregar(prod)}
                      iconoIzquierda={<Plus className="w-3.5 h-3.5" />}
                      disabled={!prod.disponible}
                    >
                      Agregar
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Botón flotante carrito (móvil) */}
      {cantidadTotal > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => (window.location.href = '/checkout')}
          className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-30 bg-rojo text-crema rounded-full p-4 shadow-2xl shadow-rojo/40 hover:bg-naranja transition-colors"
          aria-label="Ir al carrito"
        >
          <div className="relative">
            <ShoppingBag className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-crema text-rojo text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cantidadTotal > 9 ? '9+' : cantidadTotal}
            </span>
          </div>
        </motion.button>
      )}

      {/* Modal detalle producto */}
      <Modal
        abierto={!!productoDetalle}
        onCerrar={() => setProductoDetalle(null)}
        titulo={productoDetalle?.nombre}
        size="md"
      >
        {productoDetalle && (
          <div className="space-y-4">
            {productoDetalle.imagen && (
              <img
                src={productoDetalle.imagen}
                alt={productoDetalle.nombre}
                className="w-full h-56 object-cover rounded-2xl"
              />
            )}
            <p className="text-sm text-marron/70">
              {productoDetalle.descripcion}
            </p>

            {productoDetalle.ingredientes.length > 0 && (
              <div>
                <p className="text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
                  Ingredientes
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {productoDetalle.ingredientes.map((ing) => (
                    <Badge key={ing}>{ing}</Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-marron/10">
              <p className="text-2xl font-bold text-rojo">
                {formatCurrency(Number(productoDetalle.precio))}
              </p>
              <Button
                onClick={() => {
                  handleAgregar(productoDetalle);
                  setProductoDetalle(null);
                }}
                iconoIzquierda={<Plus className="w-4 h-4" />}
              >
                Agregar al carrito
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
