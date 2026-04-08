import { Card } from './Card';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  detail: string;
  initials: string;
  color: string;
  rating: number;
  quote: string;
}

export function TestimonialCard({
  name,
  detail,
  initials,
  color,
  rating,
  quote,
}: TestimonialCardProps) {
  return (
    <Card>
      <div className="space-y-4">
        <div className="flex gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-brand text-brand" />
          ))}
        </div>
        <p className="text-[15px] text-gray-200 leading-relaxed">&ldquo;{quote}&rdquo;</p>
        <div className="flex items-center gap-3 pt-2">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
            style={{ backgroundColor: color }}
          >
            {initials}
          </div>
          <div>
            <p className="text-sm font-bold text-white">{name}</p>
            <p className="text-xs text-gray-400">{detail}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
