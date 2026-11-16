import { MapPin } from 'lucide-react';
import { MESAS_MOCK } from '../../data/mesasMock';

interface MapaMesasProps {
  personas: number;
  mesaSeleccionada: string | null;
  onSeleccionar: (id: string) => void;
}

export default function MapaMesas({ personas, mesaSeleccionada, onSeleccionar }: MapaMesasProps) {
  return (
    <div className="pt-4">
      <h3 className="text-sm font-bold text-marron-oscuro mb-3 flex items-center gap-2">
        <MapPin className="w-4 h-4 text-rojo"/> Selecciona tu mesa (Opcional)
      </h3>
      <div className="relative bg-white border border-marron/10 rounded-2xl h-56 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/imagenes/espacios/salon-principal.jpg')] bg-cover bg-center opacity-10 blur-sm" />

        {MESAS_MOCK.map((mesa) => {
          const isSelected = mesaSeleccionada === mesa.id;
          const isOcupada = mesa.estado === 'ocupada' || mesa.cap < personas;

          return (
            <button
              key={mesa.id}
              type="button"
              disabled={isOcupada}
              onClick={() => onSeleccionar(mesa.id)}
              style={{ left: `${mesa.x}%`, top: `${mesa.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-xl flex flex-col items-center justify-center font-bold text-[0.6rem] transition-all
                ${isOcupada ? 'bg-marron/10 text-marron/30 cursor-not-allowed' :
                  isSelected ? 'bg-rojo text-crema shadow-lg scale-110 z-10 ring-4 ring-rojo/30' :
                  'bg-white text-marron-oscuro border-2 border-marron/20 hover:border-rojo shadow-sm hover:scale-105'}`}
            >
              <span>{mesa.numero}</span>
              <span className="text-[0.5rem] font-normal">{mesa.cap}p</span>
            </button>
          );
        })}

        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-[0.65rem] border border-marron/10 flex gap-3 shadow-sm">
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-white border border-marron/30"></span> Libre</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rojo"></span> Seleccionada</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-marron/20"></span> Ocupada</div>
        </div>
      </div>
    </div>
  );
}
