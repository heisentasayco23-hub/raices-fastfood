import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  iconoIzquierda?: ReactNode;
  iconoDerecha?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      iconoIzquierda,
      iconoDerecha,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s/g, '-');

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-bold text-marron-oscuro uppercase tracking-wider mb-2"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {iconoIzquierda && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-marron/50 pointer-events-none">
              {iconoIzquierda}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            className={`
              w-full py-3 bg-crema/30 border border-marron/15 rounded-xl text-sm text-marron-oscuro placeholder:text-marron/40
              focus:outline-none focus:border-rojo focus:ring-4 focus:ring-rojo/15 focus:bg-white transition-all
              disabled:opacity-50 disabled:cursor-not-allowed
              ${iconoIzquierda ? 'pl-10' : 'pl-3.5'}
              ${iconoDerecha ? 'pr-11' : 'pr-3.5'}
              ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15' : ''}
              ${className}
            `}
            {...props}
          />

          {iconoDerecha && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-marron/50">
              {iconoDerecha}
            </div>
          )}
        </div>

        {error && (
          <p className="mt-1.5 text-xs text-red-600 font-medium">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1.5 text-xs text-stone-500">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
