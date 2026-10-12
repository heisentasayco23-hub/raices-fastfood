import api from './api';

interface CrearReservaData {
  nombre: string;
  email: string;
  telefono: string;
  fecha: string;
  hora: string;
  personas: number;
  notas?: string;
  esEventoPrivado?: boolean;
  tipoEvento?: string;
}

export const reservaService = {
  async crear(data: CrearReservaData) {
    const response = await api.post('/reservas', data);
    return response.data;
  },

  async listarMisReservas() {
    const response = await api.get('/reservas');
    return response.data;
  },

  async obtenerPorId(id: string) {
    const response = await api.get(`/reservas/${id}`);
    return response.data;
  },

  async cancelar(id: string) {
    const response = await api.delete(`/reservas/${id}`);
    return response.data;
  },
};
