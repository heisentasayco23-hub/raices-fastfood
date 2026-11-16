import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen?: boolean;
  abierto?: boolean; // Agregado para compatibilidad
  onClose?: () => void;
  onCerrar?: () => void; // Agregado para compatibilidad
  title?: string;
  titulo?: string; // Agregado para compatibilidad
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Modal({
  isOpen,
  abierto,
  onClose,
  onCerrar,
  title,
  titulo,
  children,
  size = 'md',
}: ModalProps) {
  const open = isOpen ?? abierto;
  const close = onClose ?? onCerrar;
  const modalTitle = title ?? titulo;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && close) close();
    };

    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open, close]);

  if (!open) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={close}
      />
      <div
        className={`relative bg-white rounded-xl shadow-xl w-full ${sizes[size]} max-h-[90vh] overflow-y-auto`}
      >
        {modalTitle && (
          <div className="flex items-center justify-between p-5 border-b border-stone-200">
            <h2 className="text-xl font-semibold text-stone-800">{modalTitle}</h2>
            <button
              onClick={close}
              className="p-1 rounded-lg hover:bg-stone-100 transition-colors"
            >
              <X className="h-5 w-5 text-stone-500" />
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
