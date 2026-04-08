import { Button } from './Button';

interface ConsultantCardMiniProps {
  name: string;
  college: string;
  initials: string;
  color: string;
  status: 'online' | 'busy';
  exam: string;
  rate: string;
  ctaLabel: string;
  ctaVariant: 'primary' | 'secondary';
}

export function ConsultantCardMini({
  name,
  college,
  initials,
  color,
  status,
  exam,
  rate,
  ctaLabel,
  ctaVariant,
}: ConsultantCardMiniProps) {
  return (
    <div className="bg-dark-elevated border border-white/[0.04] rounded-xl p-4 space-y-3">
      <div className="flex items-start gap-3">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
          style={{ backgroundColor: color }}
        >
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-bold text-white truncate">{name}</h4>
          <p className="text-xs text-gray-400 truncate">{college}</p>
          <div className="flex items-center gap-2 mt-1">
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-medium ${
                status === 'online' ? 'text-success' : 'text-gray-400'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  status === 'online' ? 'bg-success animate-pulse-dot' : 'bg-gray-400'
                }`}
              />
              {status === 'online' ? 'Online' : 'Busy'}
            </span>
            <span className="text-[10px] px-2 py-0.5 bg-brand/10 text-brand rounded">
              {exam}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm font-bold text-white">{rate}</span>
        <Button variant={ctaVariant} size="sm" className="text-xs px-3 py-1.5">
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
