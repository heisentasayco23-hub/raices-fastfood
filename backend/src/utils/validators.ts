import { z } from 'zod';

// ========== LOGIN ==========
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es obligatorio')
    .email('Formato de email inválido'),
  password: z
    .string()
    .min(1, 'La contraseña es obligatoria')
    .min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export type LoginInput = z.infer<typeof loginSchema>;

// ========== REGISTRO ==========
export const registroSchema = z.object({
  nombre: z
    .string()
    .min(1, 'El nombre es obligatorio')
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre es demasiado largo'),
  email: z
    .string()
    .min(1, 'El email es obligatorio')
    .email('Formato de email inválido'),
  telefono: z
    .string()
    .min(1, 'El teléfono es obligatorio')
    .min(9, 'El teléfono debe tener al menos 9 caracteres')
    .max(20, 'El teléfono es demasiado largo'),
  password: z
    .string()
    .min(1, 'La contraseña es obligatoria')
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .max(100, 'La contraseña es demasiado larga'),
});

export type RegistroInput = z.infer<typeof registroSchema>;

// ========== PEDIDO ==========
export const itemPedidoSchema = z.object({
  productoId: z.string().min(1, 'El ID del producto es obligatorio'),
  cantidad: z.number().int().min(1, 'La cantidad debe ser al menos 1'),
  notas: z.string().optional(),
});

export const crearPedidoSchema = z.object({
  tipo: z.enum(['delivery', 'llevar', 'mesa'], {
    message: 'Tipo de pedido inválido',
  }),
  items: z.array(itemPedidoSchema).min(1, 'El pedido debe tener al menos 1 producto'),
  direccion: z.string().optional(),
  referencia: z.string().optional(),
  mesa: z.string().optional(),
  notas: z.string().optional(),
  metodoPago: z.enum(['efectivo', 'yape', 'transferencia'], {
    message: 'Método de pago inválido',
  }),
  codigoPromo: z.string().optional(),
});

export type CrearPedidoInput = z.infer<typeof crearPedidoSchema>;
