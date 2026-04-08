import { cn } from '@/lib/utils';

interface FloatingBadgeProps {
  icon: string;
  title: string;
  subtitle: string;
  position: 'top-left' | 'bottom-right';
}

export function FloatingBadge({ icon, title, subtitle, position }: FloatingBadgeProps) {
  const positions = {
    'top-left': 'top-8 -left-16',
    'bottom-right': 'bottom-8 -right-16',
  };

  return (
    <div
      className={cn(
        'absolute hidden lg:block bg-dark-card border border-white/[0.04] rounded-lg px-4 py-3 shadow-card animate-float',
        positions[position]
      )}
    >
      <div className="flex items-center gap-2">
        <span className="text-xl">{icon}</span>
        <div>
          <p className="text-xs font-bold text-white">{title}</p>
          <p className="text-[10px] text-gray-400">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
