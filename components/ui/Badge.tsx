import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'brand' | 'success' | 'default';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    brand: 'border-brand text-brand bg-brand/5',
    success: 'border-success text-success bg-success/5',
    default: 'border-white/20 text-gray-300 bg-white/5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
