import type { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

export default function Card({
  children,
  padding = 'md',
  hover = false,
  className = '',
  ...props
}: CardProps) {
  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-8',
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-stone-200 ${paddings[padding]} ${hover ? 'hover:shadow-lg hover:border-stone-300 transition-all duration-300' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
