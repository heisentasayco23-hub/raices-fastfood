export function esEmailValido(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function esTelefonoValido(telefono: string): boolean {
  return /^(\+?51)?\s?9\d{8}$/.test(telefono.replace(/\s/g, ''));
}

export function esPasswordValida(password: string): boolean {
  return password.length >= 6;
}

export function estaVacio(valor: string | undefined | null): boolean {
  return !valor || valor.trim().length === 0;
}
