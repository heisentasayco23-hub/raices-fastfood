import api from './api';

interface CrearPromocionData {
  titulo: string;
  descripcion: string;
  tipo: string;
  descuentoPorcentaje?: number | null;
  precioEspecial?: number | null;
  imagen?: string | null;
  fechaInicio: string;
  fechaFin: string;
  activa?: boolean;
}

export const promocionService = {
  // Público
  async listarActivas() {
    const response = await api.get('/promociones');
    return response.data;
  },

  // Admin
  async listarTodas() {
    const response = await api.get('/admin/promociones');
    return response.data;
  },

  async crear(data: CrearPromocionData) {
    const response = await api.post('/admin/promociones', data);
    return response.data;
  },

  async actualizar(id: string, data: Partial<CrearPromocionData>) {
    const response = await api.put(`/admin/promociones/${id}`, data);
    return response.data;
  },

  async eliminar(id: string) {
    const response = await api.delete(`/admin/promociones/${id}`);
    return response.data;
  },

  async toggleActiva(id: string) {
    const response = await api.patch(`/admin/promociones/${id}/activa`);
    return response.data;
  },
};
