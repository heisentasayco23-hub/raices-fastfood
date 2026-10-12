import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import { firmarToken } from '../utils/jwt.js';
import { prisma } from '../config/prisma.js';

interface RegistroData {
  nombre: string;
  email: string;
  telefono: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

export class AuthService {
  /**
   * Registrar un nuevo usuario
   */
  static async registrar(data: RegistroData) {
    // Verificar si el email ya existe
    const existe = await prisma.usuario.findUnique({
      where: { email: data.email },
    });

    if (existe) {
      throw new Error('Ya existe una cuenta con ese email');
    }

    // Hashear la contraseña
    const passwordHash = await bcrypt.hash(data.password, 10);

    // Crear el usuario
    const usuario = await prisma.usuario.create({
      data: {
        nombre: data.nombre,
        email: data.email,
        telefono: data.telefono,
        password: passwordHash,
        rol: 'cliente',
      },
      select: {
        id: true,
        nombre: true,
        email: true,
        telefono: true,
        rol: true,
        fechaRegistro: true,
      },
    });

    // Firmar el token
    const token = firmarToken({
      id: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
    });

    return { usuario, token };
  }

  /**
   * Iniciar sesión
   */
  static async login(data: LoginData) {
    // Buscar el usuario
    const usuario = await prisma.usuario.findUnique({
      where: { email: data.email },
    });

    if (!usuario) {
      throw new Error('Credenciales incorrectas');
    }

    // Verificar si está activo
    if (!usuario.activo) {
      throw new Error('Tu cuenta está desactivada. Contacta al soporte.');
    }

    // Verificar la contraseña
    const passwordValido = await bcrypt.compare(data.password, usuario.password);

    if (!passwordValido) {
      throw new Error('Credenciales incorrectas');
    }

    // Actualizar último acceso
    await prisma.usuario.update({
      where: { id: usuario.id },
      data: { ultimoAcceso: new Date() },
    });

    // Firmar el token
    const token = firmarToken({
      id: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
    });

    // Retornar usuario sin password
    const { password: _, ...usuarioSinPassword } = usuario;

    return { usuario: usuarioSinPassword, token };
  }

  /**
   * Obtener perfil del usuario autenticado
   */
  static async obtenerPerfil(usuarioId: string) {
    const usuario = await prisma.usuario.findUnique({
      where: { id: usuarioId },
      select: {
        id: true,
        nombre: true,
        email: true,
        telefono: true,
        rol: true,
        activo: true,
        fechaRegistro: true,
        ultimoAcceso: true,
      },
    });

    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

    return usuario;
  }
}
