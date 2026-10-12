export const NEGOCIO = {
  nombre: 'Raíces',
  eslogan: 'Fast Food',
  nombreCompleto: 'Raíces Fast Food',
  whatsapp: '+51961709052',
  whatsappDisplay: '+51 961 709 052',
  email: 'raices.chinchaa@gmail.com',
  direccion: 'Av. Fátima 198 - Chincha Alta',
  ciudad: 'Chincha Alta',
  pais: 'Perú',
  instagram: 'https://www.instagram.com/raices.chincha',
  facebook: 'https://www.facebook.com/raices.chincha',
  tiktok: 'https://www.tiktok.com/@raices.chinchaa',
  mapsUrl: 'https://maps.app.goo.gl/ghg8rQT2wcLtkAhe9',
  coords: {
    lat: -13.4227374,
    lng: -76.1318121,
  },
} as const;

export const HORARIOS = {
  lunes: { apertura: '11:00', cierre: '22:00' },
  martes: { apertura: '11:00', cierre: '22:00' },
  miercoles: { apertura: '11:00', cierre: '22:00' },
  jueves: { apertura: '11:00', cierre: '22:00' },
  viernes: { apertura: '11:00', cierre: '22:00' },
  sabado: { apertura: '16:00', cierre: '23:00' },
  domingo: { apertura: '11:00', cierre: '22:00' },
} as const;

export const DELIVERY = {
  zonas: ['Chincha Alta'],
  costo: null, // TODO: confirmar costo
  minimo: 30,
} as const;

export const RESERVAS = {
  anticipacionMinHoras: 24,
  cancelacionMinHoras: 12,
  minPersonas: 4,
  maxPersonas: 25,
  toleranciaMin: 15,
  mesasTotales: 16,
  requiereAprobacion: true,
} as const;

export const PAGOS = ['efectivo', 'yape', 'transferencia'] as const;

export const MONEDA = 'PEN';
export const LOCALE = 'es-PE';
export const WHATSAPP_BASE = `https://wa.me/${NEGOCIO.whatsapp.replace('+', '')}`;
