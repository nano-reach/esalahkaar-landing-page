import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  icon,
  children,
  className,
  external = false,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-xl font-heading font-bold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0';

  const variants = {
    primary: 'bg-brand text-dark hover:bg-brand-dark hover:shadow-glow-brand',
    secondary:
      'bg-dark-elevated text-white border border-white/8 hover:border-white/12 hover:bg-dark-elevated/80',
    ghost: 'bg-transparent text-white hover:bg-white/5',
    outline: 'bg-transparent text-brand border border-brand hover:bg-brand/10',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {icon}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {icon}
      {children}
    </button>
  );
}
