import { create } from 'zustand';
import type { Pedido } from '../types';
import { pedidoService } from '../services/pedidoService';

interface PedidosState {
  pedidos: Pedido[];
  pedidoActual: Pedido | null;
  cargando: boolean;
  error: string | null;

  cargarMisPedidos: () => Promise<void>;
  cargarPedido: (id: string) => Promise<void>;
  limpiar: () => void;
}

interface AxiosErrorResponse {
  response?: { data?: { error?: string } };
}

export const usePedidosStore = create<PedidosState>((set) => ({
  pedidos: [],
  pedidoActual: null,
  cargando: false,
  error: null,

  cargarMisPedidos: async () => {
    set({ cargando: true, error: null });
    try {
      const pedidos = await pedidoService.listarMisPedidos();
      set({ pedidos, cargando: false });
    } catch (error) {
      const err = error as AxiosErrorResponse;
      set({
        cargando: false,
        error: err.response?.data?.error || 'Error al cargar pedidos',
      });
    }
  },

  cargarPedido: async (id) => {
    set({ cargando: true, error: null });
    try {
      const pedido = await pedidoService.obtenerPorId(id);
      set({ pedidoActual: pedido, cargando: false });
    } catch (error) {
      const err = error as AxiosErrorResponse;
      set({
        cargando: false,
        error: err.response?.data?.error || 'Error al cargar pedido',
      });
    }
  },

  limpiar: () => set({ pedidos: [], pedidoActual: null, error: null }),
}));
