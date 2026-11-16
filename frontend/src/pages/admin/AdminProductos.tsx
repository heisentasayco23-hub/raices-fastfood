import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Search,
  Eye,
  EyeOff,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import Modal from '../../components/ui/Modal';
import { adminService } from '../../services/adminService';
import { productoService } from '../../services/productoService';
import { categoriaService } from '../../services/categoriaService';
import { formatCurrency } from '../../utils/formatCurrency';
import type { Producto, Categoria } from '../../types';

interface FormProducto {
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  categoriaId: string;
  disponible: boolean;
  destacado: boolean;
  ingredientes: string;
  tiempoPreparacion: number;
  nivelPicante: number;
}

const formInicial: FormProducto = {
  nombre: '',
  descripcion: '',
  precio: 0,
  imagen: '',
  categoriaId: '',
  disponible: true,
  destacado: false,
  ingredientes: '',
  tiempoPreparacion: 15,
  nivelPicante: 0,
};

export default function AdminProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState<Producto | null>(null);
  const [form, setForm] = useState<FormProducto>(formInicial);
  const [guardando, setGuardando] = useState(false);

  const cargar = async () => {
    setCargando(true);
    try {
      const [prods, cats] = await Promise.all([
        productoService.listar(),
        categoriaService.listar(),
      ]);
      setProductos(prods);
      setCategorias(cats);
    } catch {
      toast.error('Error al cargar productos');
    } finally {
      setCargando(false);
    }
  };

  // SOLUCIÓN REACT 19: Envolver la llamada asíncrona dentro del useEffect
  useEffect(() => {
    let isMounted = true;

    const initCargar = async () => {
      if (isMounted) {
        await cargar();
      }
    };

    initCargar();

    return () => {
      isMounted = false;
    };
  }, []);

  const abrirCrear = () => {
    setEditando(null);
    setForm({
      ...formInicial,
      categoriaId: categorias[0]?.id || '',
    });
    setModalAbierto(true);
  };

  const abrirEditar = (prod: Producto) => {
    setEditando(prod);
    setForm({
      nombre: prod.nombre,
      descripcion: prod.descripcion,
      precio: Number(prod.precio),
      imagen: prod.imagen || '',
      categoriaId: prod.categoriaId,
      disponible: prod.disponible,
      destacado: prod.destacado,
      ingredientes: prod.ingredientes.join(', '),
      tiempoPreparacion: prod.tiempoPreparacion || 15,
      nivelPicante: prod.nivelPicante,
    });
    setModalAbierto(true);
  };

  const handleGuardar = async () => {
    if (!form.nombre.trim() || !form.descripcion.trim() || form.precio <= 0) {
      toast.error('Completa los campos obligatorios');
      return;
    }
    if (!form.categoriaId) {
      toast.error('Selecciona una categoría');
      return;
    }

    setGuardando(true);
    try {
      const data = {
        nombre: form.nombre.trim(),
        descripcion: form.descripcion.trim(),
        precio: Number(form.precio),
        imagen: form.imagen.trim() || undefined,
        categoriaId: form.categoriaId,
        disponible: form.disponible,
        destacado: form.destacado,
        ingredientes: form.ingredientes
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        alergenos: [],
        tiempoPreparacion: Number(form.tiempoPreparacion) || undefined,
        nivelPicante: Number(form.nivelPicante) || 0,
        orden: 0,
      };

      if (editando) {
        await adminService.actualizarProducto(editando.id, data);
        toast.success('Producto actualizado');
      } else {
        await adminService.crearProducto(data);
        toast.success('Producto creado');
      }
      setModalAbierto(false);
      await cargar();
    } catch {
      toast.error('Error al guardar producto');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (id: string, nombre: string) => {
    if (!confirm(`¿Eliminar "${nombre}"? Esta acción no se puede deshacer.`)) {
      return;
    }
    try {
      await adminService.eliminarProducto(id);
      toast.success('Producto eliminado');
      await cargar();
    } catch {
      toast.error('Error al eliminar');
    }
  };

  const handleToggleDisponible = async (id: string) => {
    try {
      await adminService.toggleDisponibilidadProducto(id);
      await cargar();
    } catch {
      toast.error('Error al actualizar disponibilidad');
    }
  };

  const filtrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.descripcion.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-marron-oscuro mb-1">
            Productos
          </h1>
          <p className="text-marron/60 text-sm">
            {productos.length} producto{productos.length !== 1 ? 's' : ''} en el catálogo
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={cargar}
            iconoIzquierda={<RefreshCw className="w-4 h-4" />}
          >
            Actualizar
          </Button>
          <Button
            onClick={abrirCrear}
            iconoIzquierda={<Plus className="w-4 h-4" />}
          >
            Nuevo
          </Button>
        </div>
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

      {/* Lista */}
      {cargando ? (
        <div className="py-12">
          <Spinner size="lg" texto="Cargando productos..." />
        </div>
      ) : filtrados.length === 0 ? (
        <Card padding="lg" className="text-center py-12">
          <Package className="w-12 h-12 mx-auto text-marron/30 mb-3" />
          <p className="font-bold text-marron-oscuro mb-1">
            No hay productos
          </p>
        </Card>
      ) : (
        <div className="grid gap-3">
          {filtrados.map((prod, i) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
            >
              <Card padding="md">
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  {/* Imagen */}
                  <div className="w-full sm:w-20 h-20 rounded-xl bg-crema/40 flex items-center justify-center overflow-hidden shrink-0">
                    {prod.imagen ? (
                      <img
                        src={prod.imagen}
                        alt={prod.nombre}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl">🍔</span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className="font-bold text-marron-oscuro">
                        {prod.nombre}
                      </p>
                      {prod.destacado && <Badge variant="rojo">Top</Badge>}
                      {!prod.disponible && (
                        <Badge variant="danger">No disponible</Badge>
                      )}
                    </div>
                    <p className="text-xs text-marron/50 line-clamp-2 mb-2">
                      {prod.descripcion}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-marron/60">
                      <span className="font-bold text-rojo">
                        {formatCurrency(Number(prod.precio))}
                      </span>
                      <span>{prod.categoria?.nombre}</span>
                      <span className="capitalize">
                        Picante: {prod.nivelPicante}/5
                      </span>
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => handleToggleDisponible(prod.id)}
                      className="p-2 rounded-lg text-marron/50 hover:bg-marron/10 hover:text-marron-oscuro transition-colors"
                      title={prod.disponible ? 'Ocultar' : 'Mostrar'}
                    >
                      {prod.disponible ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => abrirEditar(prod)}
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                      title="Editar"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleEliminar(prod.id, prod.nombre)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal crear/editar */}
      <Modal
        abierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
        titulo={editando ? 'Editar producto' : 'Nuevo producto'}
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Nombre *"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            placeholder="Ej: Hamburguesa Clásica"
          />

          <div>
            <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
              Descripción *
            </label>
            <textarea
              value={form.descripcion}
              onChange={(e) =>
                setForm({ ...form, descripcion: e.target.value })
              }
              rows={3}
              placeholder="Describe el producto..."
              className="w-full px-3.5 py-3 bg-crema/30 border border-marron/15 rounded-xl text-sm text-marron-oscuro placeholder:text-marron/40 focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 focus:bg-white transition-all resize-none"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Precio (S/) *"
              type="number"
              step="0.01"
              min="0"
              value={form.precio || ''}
              onChange={(e) =>
                setForm({ ...form, precio: Number(e.target.value) })
              }
              placeholder="0.00"
            />
            <div>
              <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
                Categoría *
              </label>
              <select
                value={form.categoriaId}
                onChange={(e) =>
                  setForm({ ...form, categoriaId: e.target.value })
                }
                className="w-full px-3.5 py-3 bg-crema/30 border border-marron/15 rounded-xl text-sm text-marron-oscuro focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 focus:bg-white transition-all"
              >
                <option value="">Selecciona...</option>
                {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Input
            label="URL de imagen (opcional)"
            value={form.imagen}
            onChange={(e) => setForm({ ...form, imagen: e.target.value })}
            placeholder="/imagenes/platos/hamburguesa.jpg"
          />

          <Input
            label="Ingredientes (separados por coma)"
            value={form.ingredientes}
            onChange={(e) =>
              setForm({ ...form, ingredientes: e.target.value })
            }
            placeholder="Pan, carne, queso, lechuga"
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Tiempo de preparación (min)"
              type="number"
              min="1"
              value={form.tiempoPreparacion || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  tiempoPreparacion: Number(e.target.value),
                })
              }
            />
            <Input
              label="Nivel de picante (0-5)"
              type="number"
              min="0"
              max="5"
              value={form.nivelPicante}
              onChange={(e) =>
                setForm({ ...form, nivelPicante: Number(e.target.value) })
              }
            />
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.disponible}
                onChange={(e) =>
                  setForm({ ...form, disponible: e.target.checked })
                }
                className="w-4 h-4 rounded border-marron/30 text-rojo focus:ring-rojo/30"
              />
              <span className="text-sm font-semibold text-marron-oscuro">
                Disponible
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.destacado}
                onChange={(e) =>
                  setForm({ ...form, destacado: e.target.checked })
                }
                className="w-4 h-4 rounded border-marron/30 text-rojo focus:ring-rojo/30"
              />
              <span className="text-sm font-semibold text-marron-oscuro">
                Destacado (aparece en inicio)
              </span>
            </label>
          </div>

          <div className="flex gap-2 pt-4 border-t border-marron/10">
            <Button
              variant="outline"
              onClick={() => setModalAbierto(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleGuardar}
              cargando={guardando}
              className="flex-1"
            >
              {editando ? 'Guardar cambios' : 'Crear producto'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
