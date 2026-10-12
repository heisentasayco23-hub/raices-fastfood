import api from './api';

interface ItemPedido {
  productoId: string;
  cantidad: number;
  notas?: string;
}

interface CrearPedidoData {
  tipo: 'delivery' | 'llevar' | 'mesa';
  items: ItemPedido[];
  direccion?: string;
  referencia?: string;
  mesa?: string;
  notas?: string;
  metodoPago: 'efectivo' | 'yape' | 'transferencia';
  codigoPromo?: string;
}

export const pedidoService = {
  async crear(data: CrearPedidoData) {
    const response = await api.post('/pedidos', data);
    return response.data;
  },

  async listarMisPedidos() {
    const response = await api.get('/pedidos');
    return response.data;
  },

  async obtenerPorId(id: string) {
    const response = await api.get(`/pedidos/${id}`);
    return response.data;
  },
};
