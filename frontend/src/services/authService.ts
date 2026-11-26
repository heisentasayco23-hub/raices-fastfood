import api from './api';

interface LoginData {
  email: string;
  password: string;
}

interface RegistroData {
  nombre: string;
  email: string;
  telefono: string;
  dni: string; // <-- Agregado
  password: string;
}

export const authService = {
  async login(data: LoginData) {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  async registro(data: RegistroData) {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  async obtenerPerfil() {
    const response = await api.get('/auth/perfil');
    return response.data;
  },
};
