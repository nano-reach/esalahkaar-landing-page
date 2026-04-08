import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        'bg-dark-card border border-white/[0.04] rounded-2xl p-8',
        hover &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-brand/15 hover:shadow-card',
        className
      )}
    >
      {children}
    </div>
  );
}
