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

  nombreCliente: z.string().min(2, 'El nombre es obligatorio'),
  telefonoContacto: z.string().min(6, 'El teléfono es obligatorio'),

  direccion: z.string().optional(),
  referencia: z.string().optional(),
  mesa: z.string().optional(),
  notas: z.string().optional(),

  metodoPago: z.enum(['efectivo', 'yape', 'transferencia'], {
    message: 'Método de pago inválido',
  }),
  tipoComprobante: z.enum(['boleta', 'factura']).default('boleta'),
  ruc: z.string().optional(),
  razonSocial: z.string().optional(),

  codigoPromo: z.string().optional(),
});

export type CrearPedidoInput = z.infer<typeof crearPedidoSchema>;

// ========== RESERVA ==========
export const crearReservaSchema = z.object({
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
  fecha: z
    .string()
    .min(1, 'La fecha es obligatoria')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato de fecha inválido (YYYY-MM-DD)'),
  hora: z
    .string()
    .min(1, 'La hora es obligatoria')
    .regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido (HH:MM)'),
  personas: z
    .number()
    .int()
    .min(4, 'El mínimo de personas es 4')
    .max(25, 'El máximo de personas es 25'),
  notas: z.string().optional(),
  esEventoPrivado: z.boolean().optional(),
  tipoEvento: z.string().optional(),
});

export type CrearReservaInput = z.infer<typeof crearReservaSchema>;
