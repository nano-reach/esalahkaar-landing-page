import { Card } from './Card';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  featured?: boolean;
  iconBg: string;
}

export function FeatureCard({ icon, title, description, featured, iconBg }: FeatureCardProps) {
  return (
    <Card
      className={cn(
        featured &&
          'md:col-span-2 bg-gradient-to-br from-brand/[0.06] to-dark-card border-brand/10'
      )}
    >
      <div className="space-y-4">
        <div
          className="w-12 h-12 rounded-[14px] flex items-center justify-center text-2xl"
          style={{ backgroundColor: iconBg }}
        >
          {icon}
        </div>
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
      </div>
    </Card>
  );
}
