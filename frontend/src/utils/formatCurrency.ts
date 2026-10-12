import { LOCALE, MONEDA } from './constantes';

export function formatCurrency(valor: number): string {
  return new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency: MONEDA,
    minimumFractionDigits: 2,
  }).format(valor);
}
