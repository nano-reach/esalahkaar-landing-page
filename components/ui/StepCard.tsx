import { Card } from './Card';

interface StepCardProps {
  number: string;
  icon: string;
  title: string;
  description: string;
}

export function StepCard({ number, icon, title, description }: StepCardProps) {
  return (
    <Card>
      <div className="relative">
        <div className="absolute -top-2 -left-2 font-mono text-[48px] font-bold text-brand/10 select-none">
          {number}
        </div>
        <div className="relative space-y-4">
          <div className="w-12 h-12 rounded-[14px] bg-brand/10 flex items-center justify-center text-2xl">
            {icon}
          </div>
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  );
}
