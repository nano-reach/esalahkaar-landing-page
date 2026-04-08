import { cn } from '@/lib/utils';

interface SectionLabelProps {
  children: string;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        'text-brand text-[13px] font-bold uppercase tracking-[3px] mb-4',
        className
      )}
    >
      {children}
    </p>
  );
}
