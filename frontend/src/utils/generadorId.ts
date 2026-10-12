export function generarId(prefijo = ''): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefijo}${timestamp}${random}`.toUpperCase();
}

export function generarCodigoPedido(): string {
  return generarId('PED-');
}

export function generarCodigoReserva(): string {
  return generarId('RES-');
}
