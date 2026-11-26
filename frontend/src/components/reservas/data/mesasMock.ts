export interface MesaMock {
  id: string;
  numero: string;
  zona: string;
  cap: number;
  x: number;
  y: number;
  estado: 'libre' | 'ocupada';
}

export const MESAS_MOCK: MesaMock[] = [
  { id: 'm1', numero: 'M01', zona: 'Salón', cap: 4, x: 20, y: 30, estado: 'libre' },
  { id: 'm2', numero: 'M02', zona: 'Salón', cap: 4, x: 50, y: 30, estado: 'ocupada' },
  { id: 'm3', numero: 'M03', zona: 'Salón', cap: 2, x: 80, y: 30, estado: 'libre' },
  { id: 'm4', numero: 'T01', zona: 'Terraza', cap: 6, x: 20, y: 70, estado: 'libre' },
  { id: 'm5', numero: 'T02', zona: 'Terraza', cap: 4, x: 50, y: 70, estado: 'libre' },
  { id: 'm6', numero: 'B01', zona: 'Barra', cap: 2, x: 80, y: 70, estado: 'libre' },
];
