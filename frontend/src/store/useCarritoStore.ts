import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ItemCarrito, Producto } from '../types';

interface CarritoState {
  items: ItemCarrito[];
  tipoPedido: 'delivery' | 'llevar' | 'mesa';
  notasGenerales: string;

  agregar: (producto: Producto, cantidad?: number, notas?: string) => void;
  quitar: (productoId: string) => void;
  actualizarCantidad: (productoId: string, cantidad: number) => void;
  actualizarNotas: (productoId: string, notas: string) => void;
  setTipoPedido: (tipo: 'delivery' | 'llevar' | 'mesa') => void;
  setNotasGenerales: (notas: string) => void;
  vaciar: () => void;

  // Derivados
  subtotal: () => number;
  cantidadTotal: () => number;
}

export const useCarritoStore = create<CarritoState>()(
  persist(
    (set, get) => ({
      items: [],
      tipoPedido: 'llevar',
      notasGenerales: '',

      agregar: (producto, cantidad = 1, notas) => {
        const items = [...get().items];
        const idx = items.findIndex((i) => i.producto.id === producto.id);

        if (idx >= 0) {
          items[idx].cantidad += cantidad;
          if (notas) items[idx].notas = notas;
        } else {
          items.push({ producto, cantidad, notas });
        }

        set({ items });
      },

      quitar: (productoId) => {
        set({ items: get().items.filter((i) => i.producto.id !== productoId) });
      },

      actualizarCantidad: (productoId, cantidad) => {
        if (cantidad <= 0) {
          get().quitar(productoId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.producto.id === productoId ? { ...i, cantidad } : i
          ),
        });
      },

      actualizarNotas: (productoId, notas) => {
        set({
          items: get().items.map((i) =>
            i.producto.id === productoId ? { ...i, notas } : i
          ),
        });
      },

      setTipoPedido: (tipo) => set({ tipoPedido: tipo }),

      setNotasGenerales: (notas) => set({ notasGenerales: notas }),

      vaciar: () =>
        set({ items: [], notasGenerales: '', tipoPedido: 'llevar' }),

      subtotal: () =>
        get().items.reduce(
          (acc, item) => acc + Number(item.producto.precio) * item.cantidad,
          0
        ),

      cantidadTotal: () =>
        get().items.reduce((acc, item) => acc + item.cantidad, 0),
    }),
    {
      name: 'raices-carrito',
    }
  )
);
