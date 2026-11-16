import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'cream';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  cargando?: boolean;
  fullWidth?: boolean;
  iconoIzquierda?: ReactNode;
  iconoDerecha?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      cargando = false,
      fullWidth = false,
      className = '',
      disabled,
      iconoIzquierda,
      iconoDerecha,
      ...props
    },
    ref
  ) => {
    const loading = isLoading || cargando;

    const baseStyles =
      'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary: 'bg-[#CB1211] text-white hover:bg-[#a80e0e] focus:ring-[#CB1211]',
      secondary: 'bg-[#E47327] text-white hover:bg-[#c45f1a] focus:ring-[#E47327]',
      outline: 'border-2 border-[#CB1211] text-[#CB1211] hover:bg-[#CB1211] hover:text-white focus:ring-[#CB1211]',
      danger: 'bg-red-700 text-white hover:bg-red-800 focus:ring-red-600',
      ghost: 'text-[#FFE8AA] hover:bg-[#704427]/40 focus:ring-[#E47327]',
      cream: 'bg-[#FFE8AA] text-[#704427] hover:bg-[#f5d98a] focus:ring-[#E47327]',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${
          fullWidth ? 'w-full' : ''
        } ${className}`}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          iconoIzquierda && <span className="mr-2">{iconoIzquierda}</span>
        )}
        {children}
        {!loading && iconoDerecha && <span className="ml-2">{iconoDerecha}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
