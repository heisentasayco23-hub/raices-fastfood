import dayjs from 'dayjs';
import 'dayjs/locale/es';

dayjs.locale('es');

export function formatFecha(fecha: string): string {
  return dayjs(fecha).format('DD/MM/YYYY');
}

export function formatFechaHora(fecha: string): string {
  return dayjs(fecha).format('DD/MM/YYYY HH:mm');
}

export function formatHora(fecha: string): string {
  return dayjs(fecha).format('HH:mm');
}

export function formatFechaLarga(fecha: string): string {
  return dayjs(fecha).format('dddd, D [de] MMMM [de] YYYY');
}

export function esFechaPasada(fecha: string): boolean {
  return dayjs(fecha).isBefore(dayjs(), 'day');
}

export function hoyISO(): string {
  return dayjs().format('YYYY-MM-DD');
}
