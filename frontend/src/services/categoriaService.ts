import api from './api';

export const categoriaService = {
  async listar() {
    const response = await api.get('/categorias');
    return response.data;
  },

  async obtenerPorSlug(slug: string) {
    const response = await api.get(`/categorias/${slug}`);
    return response.data;
  },
};
