import api from './api';
import type { Producto } from '../types';

interface FiltrosFecha {
  estado?: string;
  desde?: string;
  hasta?: string;
}

type CrearProductoData = Omit<Producto, 'id' | 'fechaCreacion' | 'fechaActualizacion'>;

export const adminService = {
  // ========== DASHBOARD ==========
  async estadisticas() {
    const response = await api.get('/admin/estadisticas');
    return response.data;
  },

  // ========== PEDIDOS ==========
  async listarPedidos(filtros?: FiltrosFecha) {
    const response = await api.get('/admin/pedidos', { params: filtros });
    return response.data;
  },

  async actualizarEstadoPedido(id: string, estado: string) {
    const response = await api.put(`/admin/pedidos/${id}/estado`, { estado });
    return response.data;
  },

  // ========== RESERVAS ==========
  async listarReservas(filtros?: FiltrosFecha) {
    const response = await api.get('/admin/reservas', { params: filtros });
    return response.data;
  },

  async actualizarEstadoReserva(id: string, estado: string) {
    const response = await api.put(`/admin/reservas/${id}/estado`, { estado });
    return response.data;
  },

  // ========== PRODUCTOS ==========
  async crearProducto(data: CrearProductoData) {
    const response = await api.post('/admin/productos', data);
    return response.data;
  },

  async actualizarProducto(id: string, data: Partial<CrearProductoData>) {
    const response = await api.put(`/admin/productos/${id}`, data);
    return response.data;
  },

  async eliminarProducto(id: string) {
    const response = await api.delete(`/admin/productos/${id}`);
    return response.data;
  },

  async toggleDisponibilidadProducto(id: string) {
    const response = await api.patch(`/admin/productos/${id}/disponibilidad`);
    return response.data;
  },

  // ========== USUARIOS ==========
  async listarUsuarios() {
    const response = await api.get('/admin/usuarios');
    return response.data;
  },

  async toggleActivoUsuario(id: string) {
    const response = await api.patch(`/admin/usuarios/${id}/activo`);
    return response.data;
  },
};
