import { prisma } from '../config/prisma.js';
import bcrypt from 'bcrypt';
import { z } from 'zod';

// ============ SCHEMAS DE VALIDACIÓN ============
export const actualizarPerfilSchema = z.object({
  nombre: z.string().min(2, 'Nombre muy corto').max(100).optional(),
  telefono: z.string().min(6).max(20).optional(),
  dni: z.string().length(8, 'El DNI debe tener 8 dígitos').optional(),
  fechaNacimiento: z.string().datetime().optional().nullable(),
});

export const cambiarPasswordSchema = z.object({
  passwordActual: z.string().min(6),
  passwordNueva: z.string().min(6, 'Mínimo 6 caracteres'),
});

export const direccionSchema = z.object({
  etiqueta: z.string().min(2).max(30),
  direccion: z.string().min(5).max(200),
  referencia: z.string().max(200).optional().nullable(),
  latitud: z.number().optional().nullable(),
  longitud: z.number().optional().nullable(),
  esPrincipal: z.boolean().optional(),
});

// ============ SERVICIOS ============
export const UsuarioService = {
  async obtenerPerfil(usuarioId: string) {
    const usuario = await prisma.usuario.findUnique({
      where: { id: usuarioId },
      select: {
        id: true,
        nombre: true,
        email: true,
        telefono: true,
        dni: true, // <-- Agregado
        rol: true,
        activo: true,
        emailVerificado: true,
        fechaNacimiento: true,
        fechaRegistro: true,
        ultimoAcceso: true,
        _count: {
          select: {
            pedidos: true,
            reservas: true,
            favoritos: true,
            calificaciones: true,
          },
        },
      },
    });

    if (!usuario) throw new Error('Usuario no encontrado');
    return usuario;
  },

  async actualizarPerfil(
    usuarioId: string,
    data: z.infer<typeof actualizarPerfilSchema>
  ) {
    const usuario = await prisma.usuario.update({
      where: { id: usuarioId },
      data: {
        ...(data.nombre && { nombre: data.nombre }),
        ...(data.telefono && { telefono: data.telefono }),
        ...(data.dni && { dni: data.dni }), // <-- Agregado
        ...(data.fechaNacimiento !== undefined && {
          fechaNacimiento: data.fechaNacimiento
            ? new Date(data.fechaNacimiento)
            : null,
        }),
      },
      select: {
        id: true,
        nombre: true,
        email: true,
        telefono: true,
        dni: true, // <-- Agregado
        fechaNacimiento: true,
      },
    });

    return usuario;
  },

  async cambiarPassword(
    usuarioId: string,
    data: z.infer<typeof cambiarPasswordSchema>
  ) {
    const usuario = await prisma.usuario.findUnique({
      where: { id: usuarioId },
    });

    if (!usuario) throw new Error('Usuario no encontrado');

    const valida = await bcrypt.compare(data.passwordActual, usuario.password!);
    if (!valida) throw new Error('Contraseña actual incorrecta');

    const hash = await bcrypt.hash(data.passwordNueva, 10);

    await prisma.usuario.update({
      where: { id: usuarioId },
      data: { password: hash },
    });

    return { mensaje: 'Contraseña actualizada' };
  },

  // ============ DIRECCIONES ============
  async listarDirecciones(usuarioId: string) {
    return prisma.direccion.findMany({
      where: { usuarioId },
      orderBy: [{ esPrincipal: 'desc' }, { fechaCreacion: 'desc' }],
    });
  },

  async crearDireccion(
    usuarioId: string,
    data: z.infer<typeof direccionSchema>
  ) {
    if (data.esPrincipal) {
      await prisma.direccion.updateMany({
        where: { usuarioId },
        data: { esPrincipal: false },
      });
    }

    return prisma.direccion.create({
      data: {
        usuarioId,
        etiqueta: data.etiqueta,
        direccion: data.direccion,
        referencia: data.referencia ?? null,
        latitud: data.latitud ?? null,
        longitud: data.longitud ?? null,
        esPrincipal: data.esPrincipal ?? false,
      },
    });
  },

  async actualizarDireccion(
    usuarioId: string,
    direccionId: string,
    data: z.infer<typeof direccionSchema>
  ) {
    const dir = await prisma.direccion.findFirst({
      where: { id: direccionId, usuarioId },
    });
    if (!dir) throw new Error('Dirección no encontrada');

    if (data.esPrincipal) {
      await prisma.direccion.updateMany({
        where: { usuarioId, NOT: { id: direccionId } },
        data: { esPrincipal: false },
      });
    }

    return prisma.direccion.update({
      where: { id: direccionId },
      data: {
        ...(data.etiqueta && { etiqueta: data.etiqueta }),
        ...(data.direccion && { direccion: data.direccion }),
        ...(data.referencia !== undefined && {
          referencia: data.referencia ?? null,
        }),
        ...(data.latitud !== undefined && { latitud: data.latitud ?? null }),
        ...(data.longitud !== undefined && { longitud: data.longitud ?? null }),
        ...(data.esPrincipal !== undefined && {
          esPrincipal: data.esPrincipal,
        }),
      },
    });
  },

  async eliminarDireccion(usuarioId: string, direccionId: string) {
    const dir = await prisma.direccion.findFirst({
      where: { id: direccionId, usuarioId },
    });
    if (!dir) throw new Error('Dirección no encontrada');

    await prisma.direccion.delete({ where: { id: direccionId } });
    return { mensaje: 'Dirección eliminada' };
  },

  // ============ FAVORITOS ============
  async listarFavoritos(usuarioId: string) {
    return prisma.favorito.findMany({
      where: { usuarioId },
      include: {
        producto: {
          select: {
            id: true,
            nombre: true,
            descripcion: true,
            precio: true,
            precioPromocional: true,
            imagen: true,
            disponible: true,
          },
        },
      },
      orderBy: { fecha: 'desc' },
    });
  },

  async agregarFavorito(usuarioId: string, productoId: string) {
    const producto = await prisma.producto.findUnique({
      where: { id: productoId },
    });
    if (!producto) throw new Error('Producto no encontrado');

    return prisma.favorito.upsert({
      where: {
        usuarioId_productoId: { usuarioId, productoId },
      },
      update: {},
      create: { usuarioId, productoId },
    });
  },

  async quitarFavorito(usuarioId: string, productoId: string) {
    await prisma.favorito.deleteMany({
      where: { usuarioId, productoId },
    });
    return { mensaje: 'Favorito eliminado' };
  },
};
