import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Usuario } from '../types';
import { authService } from '../services/authService';

interface AuthState {
  usuario: Usuario | null;
  token: string | null;
  isAuthenticated: boolean;
  cargando: boolean;
  error: string | null;

  login: (email: string, password: string) => Promise<boolean>;
  registro: (datos: {
    nombre: string;
    email: string;
    telefono: string;
    password: string;
  }) => Promise<boolean>;
  logout: () => void;
  actualizarPerfil: () => Promise<void>;
  limpiarError: () => void;
}

// Interfaz para errores de axios
interface AxiosErrorResponse {
  response?: {
    data?: {
      error?: string;
    };
  };
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      usuario: null,
      token: null,
      isAuthenticated: false,
      cargando: false,
      error: null,

      login: async (email, password) => {
        set({ cargando: true, error: null });
        try {
          const response = await authService.login({ email, password });

          // Guardar token en localStorage para el interceptor de axios
          localStorage.setItem('raices-token', response.token);

          set({
            usuario: response.usuario,
            token: response.token,
            isAuthenticated: true,
            cargando: false,
            error: null,
          });

          return true;
        } catch (error) {
          const err = error as AxiosErrorResponse;
          const mensaje =
            err.response?.data?.error || 'Error al iniciar sesión';
          set({
            cargando: false,
            error: mensaje,
            usuario: null,
            token: null,
            isAuthenticated: false,
          });
          return false;
        }
      },

      registro: async (datos) => {
        set({ cargando: true, error: null });
        try {
          const response = await authService.registro(datos);

          localStorage.setItem('raices-token', response.token);

          set({
            usuario: response.usuario,
            token: response.token,
            isAuthenticated: true,
            cargando: false,
            error: null,
          });

          return true;
        } catch (error) {
          const err = error as AxiosErrorResponse;
          const mensaje =
            err.response?.data?.error || 'Error al crear la cuenta';
          set({
            cargando: false,
            error: mensaje,
            usuario: null,
            token: null,
            isAuthenticated: false,
          });
          return false;
        }
      },

      logout: () => {
        localStorage.removeItem('raices-token');
        set({
          usuario: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
      },

      actualizarPerfil: async () => {
        try {
          const usuarioActualizado = await authService.obtenerPerfil();
          set({ usuario: usuarioActualizado });
        } catch {
          // Si falla, probablemente el token expiró
          get().logout();
        }
      },

      limpiarError: () => set({ error: null }),
    }),
    {
      name: 'raices-auth',
      partialize: (state) => ({
        usuario: state.usuario,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
