interface StatItemProps {
  value: string;
  label: string;
}

export function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="flex flex-col">
      <span className="font-mono text-[28px] font-extrabold text-white">{value}</span>
      <span className="text-[13px] text-gray-400">{label}</span>
    </div>
  );
}
