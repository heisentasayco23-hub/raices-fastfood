// ========== USUARIOS ==========
export type Rol = 'cliente' | 'admin';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  dni?: string;
  rol: Rol;
  activo: boolean;
  fechaRegistro: string;
  ultimoAcceso?: string;
}

// ========== CATEGORÍAS ==========
export interface Categoria {
  id: string;
  nombre: string;
  slug: string;
  descripcion?: string;
  icono?: string;
  imagen?: string;
  orden: number;
  activo: boolean;
  _count?: {
    productos: number;
  };
}

// ========== PRODUCTOS ==========
export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  precioPromocional?: number;
  imagen?: string;
  categoriaId: string;
  categoria?: Categoria;
  disponible: boolean;
  destacado: boolean;
  ingredientes: string[];
  alergenos: string[];
  tiempoPreparacion?: number;
  nivelPicante: number;
  orden: number;
  fechaCreacion: string;
  fechaActualizacion: string;
}

// ========== CARRITO ==========
export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
  notas?: string;
}

// ========== PEDIDOS ==========
export type TipoPedido = 'delivery' | 'llevar' | 'mesa';
export type EstadoPedido =
  | 'pendiente'
  | 'confirmado'
  | 'en_preparacion'
  | 'listo'
  | 'en_camino'
  | 'entregado'
  | 'cancelado';
export type MetodoPago = 'efectivo' | 'yape' | 'transferencia';

export interface DetallePedido {
  id: string;
  pedidoId: string;
  productoId: string;
  nombreProducto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  notas?: string;
}

export interface Pedido {
  id: string;
  codigo: string;
  usuarioId: string;
  usuario?: Usuario;
  tipo: TipoPedido;
  estado: EstadoPedido;
  subtotal: number;
  costoDelivery: number;
  descuento: number;
  total: number;
  direccion?: string;
  referencia?: string;
  mesa?: string;
  notas?: string;
  metodoPago: MetodoPago;
  codigoPromo?: string;
  fechaPedido: string;
  fechaEntrega?: string;
  tiempoEstimado?: number;
  detalles: DetallePedido[];
}

// ========== RESERVAS ==========
export type EstadoReserva =
  | 'pendiente'
  | 'confirmada'
  | 'cancelada'
  | 'completada'
  | 'no_asistio';

export interface Mesa {
  id: string;
  numero: string;
  zona: string;
  capacidad: number;
  disponible: boolean;
  descripcion?: string;
}

export interface Reserva {
  id: string;
  codigo: string;
  usuarioId: string;
  usuario?: Usuario;
  mesaId?: string;
  mesa?: Mesa;
  nombre: string;
  email: string;
  telefono: string;
  fecha: string;
  hora: string;
  personas: number;
  estado: EstadoReserva;
  notas?: string;
  esEventoPrivado: boolean;
  tipoEvento?: string;
  fechaCreacion: string;
  fechaAprobacion?: string;
  aprobadoPor?: string;
}

// ========== PROMOCIONES ==========
export interface Promocion {
  id: string;
  titulo: string;
  descripcion: string;
  tipo: string;
  descuentoPorcentaje?: number;
  precioEspecial?: number;
  imagen?: string;
  fechaInicio: string;
  fechaFin: string;
  activa: boolean;
}

// ========== CALIFICACIONES ==========
export interface Calificacion {
  id: string;
  usuarioId: string;
  usuario?: Usuario;
  productoId: string;
  pedidoId?: string;
  puntuacion: number;
  comentario?: string;
  fecha: string;
}

// ========== AUTH ==========
export interface AuthResponse {
  mensaje: string;
  usuario: Usuario;
  token: string;
}
