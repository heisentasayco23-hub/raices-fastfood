import api from './api';

interface FiltrosProductos {
  categoriaId?: string;
  destacado?: boolean;
  disponible?: boolean;
  busqueda?: string;
}

export const productoService = {
  async listar(filtros?: FiltrosProductos) {
    const response = await api.get('/productos', { params: filtros });
    return response.data;
  },

  async listarDestacados(limit?: number) {
    const response = await api.get('/productos/destacados', {
      params: limit ? { limit } : {},
    });
    return response.data;
  },

  async obtenerPorId(id: string) {
    const response = await api.get(`/productos/${id}`);
    return response.data;
  },
};
