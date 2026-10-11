import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seeds de Raíces...');

  // ========== CATEGORÍAS ==========
  const categorias = [
    { nombre: 'Empapate', slug: 'empapate', descripcion: 'Salchipapas y más', icono: '🍟', orden: 1 },
    { nombre: 'Alitas', slug: 'alitas', descripcion: 'BBQ, búfalo y más', icono: '🍗', orden: 2 },
    { nombre: 'Parrillas', slug: 'parrillas', descripcion: 'Pollo y queso a la parrilla', icono: '🍖', orden: 3 },
    { nombre: 'Hamburguesas', slug: 'hamburguesas', descripcion: 'Artesanales y jugosas', icono: '🍔', orden: 4 },
    { nombre: 'Bebidas Calientes', slug: 'bebidas-calientes', descripcion: 'Cafés e infusiones', icono: '☕', orden: 5 },
    { nombre: 'Drinks', slug: 'drinks', descripcion: 'Gaseosas y refrescos', icono: '🥤', orden: 6 },
    { nombre: 'Jugos', slug: 'jugos', descripcion: 'Naturales y frescos', icono: '🧃', orden: 7 },
    { nombre: 'Frozens', slug: 'frozens', descripcion: 'Frappés y bebidas heladas', icono: '🧊', orden: 8 },
    { nombre: 'Happy Drinks', slug: 'happy-drinks', descripcion: 'Cócteles y cervezas', icono: '🍹', orden: 9 },
    { nombre: 'Helados', slug: 'helados', descripcion: 'Sabores artesanales', icono: '🍦', orden: 10 },
  ];

  for (const cat of categorias) {
    await prisma.categoria.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
  }
  console.log(`✅ ${categorias.length} categorías creadas`);

  // Obtener IDs de categorías
  const cats = await prisma.categoria.findMany();
  const catId = (slug: string) => cats.find((c) => c.slug === slug)!.id;

  // ========== PRODUCTOS ==========
  const productos = [
    // EMPAPATE
    { nombre: 'Salchipapa Clásica', descripcion: 'Papas nativas, frankfurter, ensalada.', precio: 10.00, categoriaId: cats.find(c => c.slug === 'empapate')!.id, ingredientes: ['Papas nativas', 'Frankfurter', 'Ensalada'], destacado: false },
    { nombre: 'Salchihuevo', descripcion: 'Papas nativas, huevo, frankfurter, ensalada.', precio: 14.00, categoriaId: cats.find(c => c.slug === 'empapate')!.id, ingredientes: ['Papas nativas', 'Huevo', 'Frankfurter', 'Ensalada'], destacado: false },
    { nombre: 'Salchichorizo', descripcion: 'Papas nativas, chorizo parrillero, frankfurter, ensalada.', precio: 16.00, categoriaId: cats.find(c => c.slug === 'empapate')!.id, ingredientes: ['Papas nativas', 'Chorizo parrillero', 'Frankfurter', 'Ensalada'], destacado: false },
    { nombre: 'Salchipapa a lo pobre', descripcion: 'Papas nativas, huevo, plátano, frankfurter, ensalada.', precio: 18.00, categoriaId: cats.find(c => c.slug === 'empapate')!.id, ingredientes: ['Papas nativas', 'Huevo', 'Plátano', 'Frankfurter', 'Ensalada'], destacado: true },
    { nombre: 'Salcheddar', descripcion: 'Papas nativas, queso cheddar, frankfurter, ensalada.', precio: 18.00, categoriaId: cats.find(c => c.slug === 'empapate')!.id, ingredientes: ['Papas nativas', 'Queso cheddar', 'Frankfurter', 'Ensalada'], destacado: false },
    { nombre: 'Salchicrispy', descripcion: 'Papas nativas, deditos de pollo, frankfurter, ensalada.', precio: 20.00, categoriaId: cats.find(c => c.slug === 'empapate')!.id, ingredientes: ['Papas nativas', 'Deditos de pollo', 'Frankfurter', 'Ensalada'], destacado: false },
    { nombre: 'Salchihoney', descripcion: 'Papas nativas, deditos de pollo, frankfurter acompañados de salsa honey mustard, ensalada.', precio: 21.00, categoriaId: cats.find(c => c.slug === 'empapate')!.id, ingredientes: ['Papas nativas', 'Deditos de pollo', 'Frankfurter', 'Salsa honey mustard', 'Ensalada'], destacado: false },

    // ALITAS
    { nombre: 'Alitas BBQ', descripcion: 'Alitas cubiertas en salsa BBQ, papas nativas, cremas.', precio: 20.00, categoriaId: cats.find(c => c.slug === 'alitas')!.id, ingredientes: ['Alitas', 'Salsa BBQ', 'Papas nativas', 'Cremas'], destacado: true },
    { nombre: 'Alitas Búfalo', descripcion: 'Alitas cubiertas en salsa búfalo, papas nativas, ensalada, cremas.', precio: 20.00, categoriaId: cats.find(c => c.slug === 'alitas')!.id, ingredientes: ['Alitas', 'Salsa búfalo', 'Papas nativas', 'Ensalada', 'Cremas'], destacado: false },
    { nombre: 'Alitas Acevichadas', descripcion: 'Alitas cubiertas en salsa acevichada, papas nativas, ensalada, cremas.', precio: 20.00, categoriaId: cats.find(c => c.slug === 'alitas')!.id, ingredientes: ['Alitas', 'Salsa acevichada', 'Papas nativas', 'Ensalada', 'Cremas'], destacado: false },
    { nombre: 'Alitas Broster', descripcion: 'Alitas broster, papas nativas y ensalada y cremas.', precio: 20.00, categoriaId: cats.find(c => c.slug === 'alitas')!.id, ingredientes: ['Alitas broster', 'Papas nativas', 'Ensalada', 'Cremas'], destacado: false },
    { nombre: 'Ronda', descripcion: 'Alitas cubiertas en salsa BBQ, alitas cubiertas en salsa acevichada, crispy, crispy honey, papas nativas.', precio: 55.00, categoriaId: cats.find(c => c.slug === 'alitas')!.id, ingredientes: ['Alitas BBQ', 'Alitas acevichadas', 'Crispy', 'Crispy honey', 'Papas nativas'], destacado: true },

    // PARRILLAS
    { nombre: 'Choripan', descripcion: 'Chorizo, papas nativas, ciabatta.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'parrillas')!.id, ingredientes: ['Chorizo', 'Papas nativas', 'Ciabatta'], destacado: false },
    { nombre: 'Queso a la Parrilla', descripcion: 'Queso arequipeño, papas nativas, frankfurter.', precio: 17.00, categoriaId: cats.find(c => c.slug === 'parrillas')!.id, ingredientes: ['Queso arequipeño', 'Papas nativas', 'Frankfurter'], destacado: false },
    { nombre: 'Pollo a la Parrilla', descripcion: 'Pollo, papas nativas, ensalada fresca.', precio: 25.00, categoriaId: cats.find(c => c.slug === 'parrillas')!.id, ingredientes: ['Pollo', 'Papas nativas', 'Ensalada fresca'], destacado: true },
    { nombre: 'Pollo a la Parrilla Especial', descripcion: 'Pollo, chorizo parrillero, papas nativas, ensalada fresca.', precio: 30.00, categoriaId: cats.find(c => c.slug === 'parrillas')!.id, ingredientes: ['Pollo', 'Chorizo parrillero', 'Papas nativas', 'Ensalada fresca'], destacado: false },

    // HAMBURGUESAS
    { nombre: 'El Filete', descripcion: 'Pan hamburguesa, filete de pollo, ensalada.', precio: 10.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Filete de pollo', 'Ensalada'], destacado: false },
    { nombre: 'La Clásica', descripcion: 'Pan hamburguesa, hamburguesa artesanal, ensalada.', precio: 10.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Hamburguesa artesanal', 'Ensalada'], destacado: false },
    { nombre: 'La Queso', descripcion: 'Pan hamburguesa, hamburguesa artesanal, queso cheddar, ensalada.', precio: 13.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Hamburguesa artesanal', 'Queso cheddar', 'Ensalada'], destacado: false },
    { nombre: 'La Yemita', descripcion: 'Pan hamburguesa, hamburguesa artesanal, huevo, ensalada.', precio: 14.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Hamburguesa artesanal', 'Huevo', 'Ensalada'], destacado: false },
    { nombre: 'La Chori', descripcion: 'Pan hamburguesa, hamburguesa artesanal, chorizo parrillero, ensalada.', precio: 17.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Hamburguesa artesanal', 'Chorizo parrillero', 'Ensalada'], destacado: false },
    { nombre: 'La Pobre', descripcion: 'Pan hamburguesa, hamburguesa artesanal, plátano, huevo, ensalada.', precio: 17.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Hamburguesa artesanal', 'Plátano', 'Huevo', 'Ensalada'], destacado: false },
    { nombre: 'El Mentiroso', descripcion: 'Pan hamburguesa, filete de pollo, queso cheddar, tocino, ensalada.', precio: 18.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Filete de pollo', 'Queso cheddar', 'Tocino', 'Ensalada'], destacado: false },
    { nombre: 'La Tóxica', descripcion: 'Pan hamburguesa, hamburguesa artesanal, huevo, cheddar, tocino, ensalada.', precio: 18.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Hamburguesa artesanal', 'Huevo', 'Cheddar', 'Tocino', 'Ensalada'], destacado: true },
    { nombre: 'La Honey', descripcion: 'Pan hamburguesa, deditos de pollo, salsa honey, ensalada.', precio: 18.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Deditos de pollo', 'Salsa honey', 'Ensalada'], destacado: false },
    { nombre: 'BianchiS', descripcion: 'Pan hamburguesa, hamburguesa artesanal, salsa BBQ, piña asada, ensalada.', precio: 23.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Hamburguesa artesanal', 'Salsa BBQ', 'Piña asada', 'Ensalada'], destacado: false },
    { nombre: 'La Intensa', descripcion: 'Pan hamburguesa, hamburguesa artesanal, filete de pollo, tocino, ensalada.', precio: 24.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Hamburguesa artesanal', 'Filete de pollo', 'Tocino', 'Ensalada'], destacado: false },
    { nombre: 'Big Burger', descripcion: 'Pan hamburguesa, doble hamburguesa artesanal, doble cheddar, tocino, ensalada.', precio: 25.00, categoriaId: cats.find(c => c.slug === 'hamburguesas')!.id, ingredientes: ['Pan hamburguesa', 'Doble hamburguesa artesanal', 'Doble cheddar', 'Tocino', 'Ensalada'], destacado: true },

    // BEBIDAS CALIENTES
    { nombre: 'Quinua Afrutada', descripcion: 'Infusión de quinua con frutas.', precio: 5.00, categoriaId: cats.find(c => c.slug === 'bebidas-calientes')!.id, ingredientes: [], destacado: false },
    { nombre: 'Té de Frutos Rojos', descripcion: 'Infusión de frutos rojos.', precio: 6.00, categoriaId: cats.find(c => c.slug === 'bebidas-calientes')!.id, ingredientes: [], destacado: false },
    { nombre: 'Expresso', descripcion: 'Café expreso.', precio: 7.00, categoriaId: cats.find(c => c.slug === 'bebidas-calientes')!.id, ingredientes: [], destacado: false },
    { nombre: 'Café Pasado', descripcion: 'Café pasado tradicional.', precio: 7.00, categoriaId: cats.find(c => c.slug === 'bebidas-calientes')!.id, ingredientes: [], destacado: false },
    { nombre: 'Infusiones', descripcion: 'Variedad de infusiones.', precio: 6.00, categoriaId: cats.find(c => c.slug === 'bebidas-calientes')!.id, ingredientes: [], destacado: false },
    { nombre: 'Café C/Leche', descripcion: 'Café con leche.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'bebidas-calientes')!.id, ingredientes: [], destacado: false },
    { nombre: 'Capuccino', descripcion: 'Capuccino clásico.', precio: 9.00, categoriaId: cats.find(c => c.slug === 'bebidas-calientes')!.id, ingredientes: [], destacado: false },
    { nombre: 'Mocaccino', descripcion: 'Mocaccino con chocolate.', precio: 12.00, categoriaId: cats.find(c => c.slug === 'bebidas-calientes')!.id, ingredientes: [], destacado: false },

    // DRINKS
    { nombre: 'Agua', descripcion: 'Agua mineral.', precio: 3.00, categoriaId: cats.find(c => c.slug === 'drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Inka Kola', descripcion: 'Gaseosa Inka Kola personal.', precio: 5.00, categoriaId: cats.find(c => c.slug === 'drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Coca Cola', descripcion: 'Gaseosa Coca Cola personal.', precio: 5.00, categoriaId: cats.find(c => c.slug === 'drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Vaso de Refresco', descripcion: 'Vaso de refresco.', precio: 6.00, categoriaId: cats.find(c => c.slug === 'drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Jarra 1L', descripcion: 'Jarra de 1 litro.', precio: 18.00, categoriaId: cats.find(c => c.slug === 'drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Jarra Frozen', descripcion: 'Jarra frozen.', precio: 21.00, categoriaId: cats.find(c => c.slug === 'drinks')!.id, ingredientes: [], destacado: false },

    // JUGOS
    { nombre: 'Naranja', descripcion: 'Jugo de naranja.', precio: 7.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },
    { nombre: 'Papaya', descripcion: 'Jugo de papaya.', precio: 7.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },
    { nombre: 'Piña', descripcion: 'Jugo de piña.', precio: 7.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },
    { nombre: 'Surtido', descripcion: 'Jugo surtido.', precio: 7.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },
    { nombre: 'Papaya C/N Naranja', descripcion: 'Papaya con naranja.', precio: 7.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },
    { nombre: 'Fresa C/N Leche', descripcion: 'Fresa con leche.', precio: 9.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },
    { nombre: 'Papaya C/N Leche', descripcion: 'Papaya con leche.', precio: 9.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },
    { nombre: 'Plátano C/N Leche', descripcion: 'Plátano con leche.', precio: 9.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },
    { nombre: 'Fresa C/N Piña', descripcion: 'Fresa con piña.', precio: 9.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },
    { nombre: 'Piña C/N Fresa y Naranja', descripcion: 'Piña con fresa y naranja.', precio: 9.00, categoriaId: cats.find(c => c.slug === 'jugos')!.id, ingredientes: [], destacado: false },

    // FROZENS
    { nombre: 'Maracumango', descripcion: 'Frappé de maracuyá y mango.', precio: 10.00, categoriaId: cats.find(c => c.slug === 'frozens')!.id, ingredientes: [], destacado: true },
    { nombre: 'Mango', descripcion: 'Frappé de mango.', precio: 10.00, categoriaId: cats.find(c => c.slug === 'frozens')!.id, ingredientes: [], destacado: false },
    { nombre: 'Ice Cream Boom', descripcion: 'Frappé con helado.', precio: 14.00, categoriaId: cats.find(c => c.slug === 'frozens')!.id, ingredientes: [], destacado: false },
    { nombre: 'Afogato', descripcion: 'Café con helado.', precio: 14.00, categoriaId: cats.find(c => c.slug === 'frozens')!.id, ingredientes: [], destacado: false },
    { nombre: 'Café Frapp', descripcion: 'Frappé de café.', precio: 14.00, categoriaId: cats.find(c => c.slug === 'frozens')!.id, ingredientes: [], destacado: false },
    { nombre: 'Mocha Frapp', descripcion: 'Frappé de moca.', precio: 14.00, categoriaId: cats.find(c => c.slug === 'frozens')!.id, ingredientes: [], destacado: false },
    { nombre: 'Caramel Frapp', descripcion: 'Frappé de caramelo.', precio: 14.00, categoriaId: cats.find(c => c.slug === 'frozens')!.id, ingredientes: [], destacado: false },
    { nombre: 'Fresa Frapp', descripcion: 'Frappé de fresa.', precio: 14.00, categoriaId: cats.find(c => c.slug === 'frozens')!.id, ingredientes: [], destacado: false },

    // HAPPY DRINKS
    { nombre: 'Copa de Vino', descripcion: 'Copa de vino.', precio: 10.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Pilsen', descripcion: 'Cerveza Pilsen.', precio: 10.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Corona', descripcion: 'Cerveza Corona.', precio: 12.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Cuzqueña', descripcion: 'Cerveza Cuzqueña.', precio: 12.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Cuba Libre', descripcion: 'Cuba libre.', precio: 15.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Chilcano', descripcion: 'Chilcano.', precio: 15.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Piña Colada', descripcion: 'Piña colada.', precio: 20.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Pisco Sour', descripcion: 'Pisco sour.', precio: 20.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: true },
    { nombre: 'Mojito', descripcion: 'Mojito clásico.', precio: 20.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Mojito de Maracuya', descripcion: 'Mojito de maracuyá.', precio: 20.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },
    { nombre: 'Tinto Verano', descripcion: 'Tinto de verano.', precio: 25.00, categoriaId: cats.find(c => c.slug === 'happy-drinks')!.id, ingredientes: [], destacado: false },

    // HELADOS
    { nombre: 'Maracuyá', descripcion: 'Helado de maracuyá.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
    { nombre: 'Chocomenta', descripcion: 'Helado de chocomenta.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
    { nombre: 'Café', descripcion: 'Helado de café.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
    { nombre: 'Fresa', descripcion: 'Helado de fresa.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
    { nombre: 'Limón', descripcion: 'Helado de limón.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
    { nombre: 'Chocolate', descripcion: 'Helado de chocolate.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
    { nombre: 'Guanábana', descripcion: 'Helado de guanábana.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
    { nombre: 'Coctel', descripcion: 'Helado de cóctel.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
    { nombre: 'Lúcuma', descripcion: 'Helado de lúcuma.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
    { nombre: 'Coco', descripcion: 'Helado de coco.', precio: 8.00, categoriaId: cats.find(c => c.slug === 'helados')!.id, ingredientes: [], destacado: false },
  ];

  for (const prod of productos) {
    await prisma.producto.create({ data: prod });
  }
  console.log(`✅ ${productos.length} productos creados`);

  // ========== USUARIOS ==========
  const passwordAdmin = await bcrypt.hash('admin123', 10);
  const passwordCliente = await bcrypt.hash('123456', 10);

  await prisma.usuario.upsert({
    where: { email: 'admin@raices.com' },
    update: {},
    create: {
      nombre: 'Admin Raíces',
      email: 'admin@raices.com',
      telefono: '+51 961 709 052',
      password: passwordAdmin,
      rol: 'admin',
    },
  });

  await prisma.usuario.upsert({
    where: { email: 'cliente@raices.com' },
    update: {},
    create: {
      nombre: 'Cliente Demo',
      email: 'cliente@raices.com',
      telefono: '+51 961 709 052',
      password: passwordCliente,
      rol: 'cliente',
    },
  });
  console.log('✅ 2 usuarios creados (admin y cliente)');

  // ========== MESAS ==========
  const mesas = [
    // Salón Principal (8 mesas)
    { numero: 'M01', zona: 'Salón Principal', capacidad: 4 },
    { numero: 'M02', zona: 'Salón Principal', capacidad: 4 },
    { numero: 'M03', zona: 'Salón Principal', capacidad: 4 },
    { numero: 'M04', zona: 'Salón Principal', capacidad: 6 },
    { numero: 'M05', zona: 'Salón Principal', capacidad: 6 },
    { numero: 'M06', zona: 'Salón Principal', capacidad: 2 },
    { numero: 'M07', zona: 'Salón Principal', capacidad: 2 },
    { numero: 'M08', zona: 'Salón Principal', capacidad: 8 },

    // Terraza (4 mesas)
    { numero: 'T01', zona: 'Terraza', capacidad: 4 },
    { numero: 'T02', zona: 'Terraza', capacidad: 4 },
    { numero: 'T03', zona: 'Terraza', capacidad: 6 },
    { numero: 'T04', zona: 'Terraza', capacidad: 2 },

    // Barra (2 mesas)
    { numero: 'B01', zona: 'Barra', capacidad: 2 },
    { numero: 'B02', zona: 'Barra', capacidad: 2 },

    // Zona Familiar (2 mesas)
    { numero: 'F01', zona: 'Zona Familiar', capacidad: 10 },
    { numero: 'F02', zona: 'Zona Familiar', capacidad: 12 },
  ];

  for (const mesa of mesas) {
    await prisma.mesa.upsert({
      where: { numero: mesa.numero },
      update: mesa,
      create: mesa,
    });
  }
  console.log(`✅ ${mesas.length} mesas creadas`);

  console.log('🎉 Seeds completados con éxito');
}

main()
  .catch((e) => {
    console.error('❌ Error en seeds:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
