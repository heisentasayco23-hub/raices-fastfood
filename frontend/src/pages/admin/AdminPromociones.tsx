import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Tag,
  Plus,
  Trash2,
  RefreshCw,
  Calendar,
  Percent,
  DollarSign,
  Eye,
  EyeOff,
  Gift,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import Modal from '../../components/ui/Modal';
import { promocionService } from '../../services/promocionService';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatFecha } from '../../utils/formatDate';
import type { Promocion } from '../../types';

interface FormPromocion {
  titulo: string;
  descripcion: string;
  tipo: 'descuento_porcentaje' | 'precio_especial' | '2x1' | 'combo';
  descuentoPorcentaje: number;
  precioEspecial: number;
  imagen: string;
  fechaInicio: string;
  fechaFin: string;
  activa: boolean;
}

const formInicial: FormPromocion = {
  titulo: '',
  descripcion: '',
  tipo: 'descuento_porcentaje',
  descuentoPorcentaje: 10,
  precioEspecial: 0,
  imagen: '',
  fechaInicio: new Date().toISOString().split('T')[0],
  fechaFin: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0],
  activa: true,
};

const tiposPromo = [
  { value: 'descuento_porcentaje', label: 'Descuento %' },
  { value: 'precio_especial', label: 'Precio especial' },
  { value: '2x1', label: '2x1' },
  { value: 'combo', label: 'Combo' },
] as const;

export default function AdminPromociones() {
  const [promociones, setPromociones] = useState<Promocion[]>([]);
  const [cargando, setCargando] = useState(true);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState<Promocion | null>(null);
  const [form, setForm] = useState<FormPromocion>(formInicial);
  const [guardando, setGuardando] = useState(false);

  const cargar = async () => {
    setCargando(true);
    try {
      const data = await promocionService.listarTodas();
      setPromociones(data);
    } catch (err) {
      toast.error('Error al cargar promociones');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const abrirCrear = () => {
    setEditando(null);
    setForm(formInicial);
    setModalAbierto(true);
  };

  const abrirEditar = (promo: Promocion) => {
    setEditando(promo);
    setForm({
      titulo: promo.titulo,
      descripcion: promo.descripcion,
      tipo: promo.tipo as FormPromocion['tipo'],
      descuentoPorcentaje: promo.descuentoPorcentaje || 0,
      precioEspecial: promo.precioEspecial || 0,
      imagen: promo.imagen || '',
      fechaInicio: promo.fechaInicio.split('T')[0],
      fechaFin: promo.fechaFin.split('T')[0],
      activa: promo.activa,
    });
    setModalAbierto(true);
  };

  const handleGuardar = async () => {
    if (!form.titulo.trim() || !form.descripcion.trim()) {
      toast.error('Completa título y descripción');
      return;
    }
    if (!form.fechaInicio || !form.fechaFin) {
      toast.error('Define las fechas');
      return;
    }
    if (new Date(form.fechaFin) <= new Date(form.fechaInicio)) {
      toast.error('La fecha fin debe ser posterior al inicio');
      return;
    }

    setGuardando(true);
    try {
      const data = {
        titulo: form.titulo.trim(),
        descripcion: form.descripcion.trim(),
        tipo: form.tipo,
        descuentoPorcentaje:
          form.tipo === 'descuento_porcentaje'
            ? Number(form.descuentoPorcentaje)
            : null,
        precioEspecial:
          form.tipo === 'precio_especial' ? Number(form.precioEspecial) : null,
        imagen: form.imagen.trim() || null,
        fechaInicio: new Date(form.fechaInicio).toISOString(),
        fechaFin: new Date(form.fechaFin).toISOString(),
        activa: form.activa,
      };

      if (editando) {
        await promocionService.actualizar(editando.id, data);
        toast.success('Promoción actualizada');
      } else {
        await promocionService.crear(data);
        toast.success('Promoción creada');
      }
      setModalAbierto(false);
      await cargar();
    } catch (err) {
      toast.error('Error al guardar');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (id: string, titulo: string) => {
    if (!confirm(`¿Eliminar "${titulo}"?`)) return;
    try {
      await promocionService.eliminar(id);
      toast.success('Promoción eliminada');
      await cargar();
    } catch (err) {
      toast.error('Error al eliminar');
    }
  };

  const handleToggleActiva = async (id: string) => {
    try {
      await promocionService.toggleActiva(id);
      await cargar();
    } catch (err) {
      toast.error('Error al actualizar');
    }
  };

  const ahora = new Date();
  const activas = promociones.filter(
    (p) =>
      p.activa &&
      new Date(p.fechaInicio) <= ahora &&
      new Date(p.fechaFin) >= ahora
  ).length;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-marron-oscuro mb-1">
            Promociones
          </h1>
          <p className="text-marron/60 text-sm">
            {promociones.length} promoción{promociones.length !== 1 ? 'es' : ''} ·{' '}
            {activas} activa{activas !== 1 ? 's' : ''}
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
          <Button onClick={abrirCrear} iconoIzquierda={<Plus className="w-4 h-4" />}>
            Nueva
          </Button>
        </div>
      </div>

      {/* Lista */}
      {cargando ? (
        <div className="py-12">
          <Spinner size="lg" texto="Cargando promociones..." />
        </div>
      ) : promociones.length === 0 ? (
        <Card padding="lg" className="text-center py-12">
          <Gift className="w-12 h-12 mx-auto text-marron/30 mb-3" />
          <p className="font-bold text-marron-oscuro mb-1">
            No hay promociones
          </p>
          <p className="text-sm text-marron/60 mb-5">
            Crea promociones para atraer más clientes
          </p>
          <Button onClick={abrirCrear} iconoIzquierda={<Plus className="w-4 h-4" />}>
            Crear primera promoción
          </Button>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {promociones.map((promo, i) => {
            const vigente =
              promo.activa &&
              new Date(promo.fechaInicio) <= ahora &&
              new Date(promo.fechaFin) >= ahora;
            const expirada = new Date(promo.fechaFin) < ahora;

            return (
              <motion.div
                key={promo.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <Card padding="none" hover className="overflow-hidden h-full flex flex-col">
                  {promo.imagen && (
                    <div className="aspect-video bg-crema/40 overflow-hidden">
                      <img
                        src={promo.imagen}
                        alt={promo.titulo}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-marron-oscuro line-clamp-1">
                        {promo.titulo}
                      </h3>
                      {vigente && <Badge variant="success">Vigente</Badge>}
                      {expirada && <Badge variant="danger">Expirada</Badge>}
                      {!promo.activa && <Badge variant="default">Inactiva</Badge>}
                    </div>

                    <p className="text-xs text-marron/60 line-clamp-2 mb-3 flex-1">
                      {promo.descripcion}
                    </p>

                    <div className="space-y-1.5 mb-3 text-xs text-marron/70">
                      <div className="flex items-center gap-1.5">
                        {promo.tipo === 'descuento_porcentaje' && (
                          <>
                            <Percent className="w-3.5 h-3.5 text-rojo" />
                            <span className="font-bold text-marron-oscuro">
                              {promo.descuentoPorcentaje}% descuento
                            </span>
                          </>
                        )}
                        {promo.tipo === 'precio_especial' && (
                          <>
                            <DollarSign className="w-3.5 h-3.5 text-rojo" />
                            <span className="font-bold text-marron-oscuro">
                              {formatCurrency(Number(promo.precioEspecial || 0))}
                            </span>
                          </>
                        )}
                        {(promo.tipo === '2x1' || promo.tipo === 'combo') && (
                          <>
                            <Tag className="w-3.5 h-3.5 text-rojo" />
                            <span className="font-bold text-marron-oscuro uppercase">
                              {promo.tipo}
                            </span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-rojo" />
                        <span>
                          {formatFecha(promo.fechaInicio)} → {formatFecha(promo.fechaFin)}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-1 pt-3 border-t border-marron/10">
                      <button
                        onClick={() => handleToggleActiva(promo.id)}
                        className="p-2 rounded-lg text-marron/50 hover:bg-marron/10 hover:text-marron-oscuro transition-colors"
                        title={promo.activa ? 'Desactivar' : 'Activar'}
                      >
                        {promo.activa ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={() => abrirEditar(promo)}
                        className="flex-1 text-xs font-bold py-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleEliminar(promo.id, promo.titulo)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <Modal
        abierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
        titulo={editando ? 'Editar promoción' : 'Nueva promoción'}
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Título *"
            value={form.titulo}
            onChange={(e) => setForm({ ...form, titulo: e.target.value })}
            placeholder="Ej: 2x1 en Hamburguesas"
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
              className="w-full px-3.5 py-3 bg-crema/30 border border-marron/15 rounded-xl text-sm focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">
              Tipo
            </label>
            <div className="grid grid-cols-2 gap-2">
              {tiposPromo.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setForm({ ...form, tipo: t.value })}
                  className={[
                    'px-3 py-2 rounded-xl text-xs font-bold transition-all',
                    form.tipo === t.value
                      ? 'bg-rojo text-crema'
                      : 'bg-crema/40 text-marron-oscuro hover:bg-crema/70',
                  ].join(' ')}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {form.tipo === 'descuento_porcentaje' && (
            <Input
              label="Descuento (%)"
              type="number"
              min="1"
              max="100"
              value={form.descuentoPorcentaje}
              onChange={(e) =>
                setForm({
                  ...form,
                  descuentoPorcentaje: Number(e.target.value),
                })
              }
            />
          )}

          {form.tipo === 'precio_especial' && (
            <Input
              label="Precio especial (S/)"
              type="number"
              step="0.01"
              min="0"
              value={form.precioEspecial}
              onChange={(e) =>
                setForm({ ...form, precioEspecial: Number(e.target.value) })
              }
            />
          )}

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Fecha inicio *"
              type="date"
              value={form.fechaInicio}
              onChange={(e) =>
                setForm({ ...form, fechaInicio: e.target.value })
              }
            />
            <Input
              label="Fecha fin *"
              type="date"
              value={form.fechaFin}
              onChange={(e) => setForm({ ...form, fechaFin: e.target.value })}
            />
          </div>

          <Input
            label="URL de imagen (opcional)"
            value={form.imagen}
            onChange={(e) => setForm({ ...form, imagen: e.target.value })}
            placeholder="/imagenes/promos/promo-2x1.jpg"
          />

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.activa}
              onChange={(e) => setForm({ ...form, activa: e.target.checked })}
              className="w-4 h-4 rounded border-marron/30 text-rojo focus:ring-rojo/30"
            />
            <span className="text-sm font-semibold text-marron-oscuro">
              Activa inmediatamente
            </span>
          </label>

          <div className="flex gap-2 pt-4 border-t border-marron/10">
            <Button
              variant="outline"
              onClick={() => setModalAbierto(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button onClick={handleGuardar} cargando={guardando} className="flex-1">
              {editando ? 'Guardar' : 'Crear'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
