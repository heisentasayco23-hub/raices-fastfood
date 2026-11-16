import { create } from 'zustand';
import type { Reserva } from '../types';
import { reservaService } from '../services/reservaService';

interface ReservasState {
  reservas: Reserva[];
  cargando: boolean;
  error: string | null;

  cargarMisReservas: () => Promise<void>;
  cancelarReserva: (id: string) => Promise<boolean>;
  limpiar: () => void;
}

interface AxiosErrorResponse {
  response?: { data?: { error?: string } };
}

export const useReservasStore = create<ReservasState>((set, get) => ({
  reservas: [],
  cargando: false,
  error: null,

  cargarMisReservas: async () => {
    set({ cargando: true, error: null });
    try {
      const reservas = await reservaService.listarMisReservas();
      set({ reservas, cargando: false });
    } catch (error) {
      const err = error as AxiosErrorResponse;
      set({
        cargando: false,
        error: err.response?.data?.error || 'Error al cargar reservas',
      });
    }
  },

  cancelarReserva: async (id) => {
    try {
      await reservaService.cancelar(id);
      set({
        reservas: get().reservas.map((r) =>
          r.id === id ? { ...r, estado: 'cancelada' as const } : r
        ),
      });
      return true;
    } catch (error) {
      const err = error as AxiosErrorResponse;
      set({ error: err.response?.data?.error || 'Error al cancelar reserva' });
      return false;
    }
  },

  limpiar: () => set({ reservas: [], error: null }),
}));
