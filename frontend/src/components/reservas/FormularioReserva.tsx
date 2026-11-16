import { useState, type FormEvent, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Phone, AlertCircle, CheckCircle2,
  CreditCard, Wallet, Banknote, Lock, ArrowRight, ArrowLeft, Check
} from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../ui/Button';
import Input from '../ui/Input';
import MapaMesas from './MapaMesas';
import { MESAS_MOCK } from '../../data/mesasMock';
import { reservaService } from '../../services/reservaService';
import { RESERVAS } from '../../utils/constantes';

type MetodoPagoType = 'yape' | 'transferencia' | 'efectivo';

interface AxiosErrorResponse {
  response?: { data?: { error?: string } };
}

interface FormularioReservaProps {
  usuario: { nombre: string; email: string; telefono?: string } | null;
  isAuthenticated: boolean;
  onExito: (datos: { fecha: string; hora: string; personas: number; metodoPago: string }) => void;
  onIrALogin: () => void;
}

export default function FormularioReserva({ usuario, isAuthenticated, onExito, onIrALogin }: FormularioReservaProps) {
  const [paso, setPaso] = useState(1);

  // Paso 1
  const [nombre, setNombre] = useState(usuario?.nombre || '');
  const [email, setEmail] = useState(usuario?.email || '');
  const [telefono, setTelefono] = useState(usuario?.telefono || '');
  const [esEventoPrivado, setEsEventoPrivado] = useState(false);
  const [tipoEvento, setTipoEvento] = useState('');
  const [notas, setNotas] = useState('');

  // Paso 2
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('19:00');
  const [personas, setPersonas] = useState(4);
  const [mesaSeleccionada, setMesaSeleccionada] = useState<string | null>(null);

  // Paso 3
  const [metodoPago, setMetodoPago] = useState<MetodoPagoType>('yape');
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { fechaMinima, fechaMaxima } = useMemo(() => {
    const hoy = new Date();
    const min = new Date(hoy.getTime() + 24 * 60 * 60 * 1000);
    const max = new Date(hoy.getTime() + 30 * 24 * 60 * 60 * 1000);
    return {
      fechaMinima: min.toISOString().split('T')[0],
      fechaMaxima: max.toISOString().split('T')[0],
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!aceptaTerminos) {
      setError('Debes aceptar los términos y políticas para continuar.');
      return;
    }

    setEnviando(true);
    setError(null);

    try {
      await reservaService.crear({
        nombre,
        email,
        telefono,
        fecha,
        hora,
        personas,
        notas: notas || undefined,
        esEventoPrivado,
        tipoEvento: esEventoPrivado ? tipoEvento : undefined,
        // @ts-expect-error: metodoPago se envía al backend aunque no esté en el tipo base de TS
        metodoPago,
      });
      toast.success('Reserva confirmada');
      onExito({ fecha, hora, personas, metodoPago });
    } catch (err) {
      const axiosError = err as AxiosErrorResponse;
      setError(axiosError.response?.data?.error || 'Error al crear la reserva');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="bg-[#FAF4E8] rounded-3xl p-6 sm:p-10 shadow-xl border border-marron/15">
      {/* Indicador de Pasos */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-marron/10 rounded-full z-0"></div>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-rojo rounded-full z-0 transition-all duration-500" style={{ width: `${((paso - 1) / 2) * 100}%` }}></div>

        {[1, 2, 3].map((num) => (
          <div key={num} className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${paso >= num ? 'bg-rojo text-crema shadow-lg' : 'bg-white text-marron/40 border-2 border-marron/10'}`}>
              {paso > num ? <Check className="w-5 h-5" /> : num}
            </div>
            <span className={`text-[0.65rem] font-bold uppercase tracking-wider ${paso >= num ? 'text-rojo' : 'text-marron/40'}`}>
              {num === 1 ? 'Tus Datos' : num === 2 ? 'Tu Visita' : 'Confirmación'}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          {paso === 1 && (
            <motion.div key="paso1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
              <h2 className="text-2xl font-serif font-bold text-marron-oscuro border-b border-marron/10 pb-3">Información Personal</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <Input label="Nombre completo" value={nombre} onChange={(e) => setNombre(e.target.value)} required placeholder="Ej. Juan Pérez" className="bg-white" />
                <Input label="Teléfono / WhatsApp" type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} required placeholder="+51 999 999 999" iconoIzquierda={<Phone className="w-4 h-4" />} className="bg-white" />
              </div>
              <Input label="Correo electrónico" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="tu@email.com" iconoIzquierda={<Mail className="w-4 h-4" />} className="bg-white" />

              <div className="pt-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={esEventoPrivado} onChange={(e) => setEsEventoPrivado(e.target.checked)} className="w-5 h-5 rounded border-marron/20 text-rojo focus:ring-rojo/20" />
                  <span className="font-semibold text-sm text-marron-oscuro">Es para un evento privado</span>
                </label>
              </div>
              {esEventoPrivado && <Input label="¿Qué tipo de evento es?" value={tipoEvento} onChange={(e) => setTipoEvento(e.target.value)} placeholder="Ej. Cumpleaños" className="bg-white" />}

              <div>
                <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">Notas (opcional)</label>
                <textarea value={notas} onChange={(e) => setNotas(e.target.value)} rows={2} placeholder="Ej: Mesa cerca de la ventana..." className="w-full px-3.5 py-3 bg-white border border-marron/15 rounded-xl text-sm focus:border-rojo focus:ring-4 focus:ring-rojo/15 resize-none" />
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="button" onClick={() => setPaso(2)} className="bg-rojo hover:bg-rojo-oscuro w-full sm:w-auto" iconoDerecha={<ArrowRight className="w-4 h-4" />}>Siguiente Paso</Button>
              </div>
            </motion.div>
          )}

          {paso === 2 && (
            <motion.div key="paso2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
              <h2 className="text-2xl font-serif font-bold text-marron-oscuro border-b border-marron/10 pb-3">Detalles de la Visita</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <Input label="Fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required min={fechaMinima} max={fechaMaxima} className="bg-white" />
                <div>
                  <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">Hora</label>
                  <select value={hora} onChange={(e) => setHora(e.target.value)} className="w-full px-4 py-3 bg-white border border-marron/15 rounded-xl text-sm focus:border-rojo focus:ring-4 focus:ring-rojo/15 appearance-none">
                    {Array.from({ length: 12 }, (_, i) => `${String(11 + i).padStart(2, '0')}:00`).map((h) => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2">Personas</label>
                  <select value={personas} onChange={(e) => setPersonas(Number(e.target.value))} className="w-full px-4 py-3 bg-white border border-marron/15 rounded-xl text-sm focus:border-rojo focus:ring-4 focus:ring-rojo/15 appearance-none">
                    {Array.from({ length: RESERVAS.maxPersonas - RESERVAS.minPersonas + 1 }, (_, i) => i + RESERVAS.minPersonas).map((n) => <option key={n} value={n}>{n} pers.</option>)}
                  </select>
                </div>
              </div>

              <MapaMesas personas={personas} mesaSeleccionada={mesaSeleccionada} onSeleccionar={setMesaSeleccionada} />

              <div className="pt-4 flex justify-between items-center">
                <Button type="button" variant="outline" onClick={() => setPaso(1)} iconoIzquierda={<ArrowLeft className="w-4 h-4" />}>Atrás</Button>
                <Button type="button" onClick={() => setPaso(3)} className="bg-rojo hover:bg-rojo-oscuro" iconoDerecha={<ArrowRight className="w-4 h-4" />}>Continuar</Button>
              </div>
            </motion.div>
          )}

          {paso === 3 && (
            <motion.div key="paso3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-marron-oscuro border-b border-marron/10 pb-3">Confirma y Paga</h2>

              <div className="bg-white rounded-xl p-4 border border-marron/10 text-sm">
                <p className="font-bold text-marron-oscuro mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" /> Resumen:
                </p>
                <ul className="space-y-1 text-marron/70 pl-6">
                  <li><strong>Cliente:</strong> {nombre}</li>
                  <li><strong>Fecha:</strong> {new Date(fecha + 'T12:00:00').toLocaleDateString('es-PE')} a las {hora}</li>
                  <li><strong>Personas:</strong> {personas}</li>
                  {mesaSeleccionada && <li><strong>Mesa:</strong> {MESAS_MOCK.find(m => m.id === mesaSeleccionada)?.numero}</li>}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-marron-oscuro mb-3 flex items-center gap-2"><Lock className="w-4 h-4 text-rojo"/> Método de Pago</h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {[
                    { id: 'yape', icon: Wallet, label: 'Yape' },
                    { id: 'transferencia', icon: CreditCard, label: 'Transferencia' },
                    { id: 'efectivo', icon: Banknote, label: 'Efectivo' }
                  ].map((m) => (
                    <label key={m.id} className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${metodoPago === m.id ? 'border-rojo bg-rojo/5' : 'border-marron/10 bg-white'}`}>
                      <input type="radio" name="pago" checked={metodoPago === m.id} onChange={() => setMetodoPago(m.id as MetodoPagoType)} className="hidden" />
                      <m.icon className={`w-6 h-6 mb-2 ${metodoPago === m.id ? 'text-rojo' : 'text-marron/50'}`} />
                      <span className="font-bold text-sm text-marron-oscuro">{m.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <label className="flex items-start gap-3 cursor-pointer bg-white/50 p-4 rounded-xl border border-marron/10">
                <input type="checkbox" checked={aceptaTerminos} onChange={(e) => setAceptaTerminos(e.target.checked)} className="w-5 h-5 mt-0.5 rounded border-marron/30 text-rojo focus:ring-rojo/20" />
                <div className="text-xs text-marron/70">
                  <p className="font-bold text-marron-oscuro text-sm mb-1">Acepto las políticas de reserva</p>
                  <p>Entiendo que el adelanto asegura mi mesa y que debo llegar en el tiempo de tolerancia.</p>
                </div>
              </label>

              {error && <div className="text-sm text-rojo bg-red-50 p-3 rounded-lg flex items-center gap-2"><AlertCircle className="w-4 h-4"/>{error}</div>}

              <div className="pt-4 flex flex-col-reverse sm:flex-row justify-between items-center gap-3">
                <Button type="button" variant="outline" onClick={() => setPaso(2)} className="w-full sm:w-auto" iconoIzquierda={<ArrowLeft className="w-4 h-4" />}>Atrás</Button>
                {!isAuthenticated ? (
                  <Button type="button" onClick={onIrALogin} className="w-full sm:w-auto bg-marron-oscuro hover:bg-rojo text-crema">Iniciar Sesión para Confirmar</Button>
                ) : (
                  <Button type="submit" disabled={enviando} isLoading={enviando} className="w-full sm:w-auto bg-rojo hover:bg-rojo-oscuro px-8">Confirmar Reserva</Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
