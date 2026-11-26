import api from './api';

interface ActualizarPerfilData {
  nombre?: string;
  telefono?: string;
  dni?: string;
}

export const usuarioService = {
  async actualizarPerfil(data: ActualizarPerfilData) {
    const response = await api.put('/usuarios/perfil', data);
    return response.data;
  },
};
