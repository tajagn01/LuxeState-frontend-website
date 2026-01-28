import { TrendingUp } from 'lucide-react';

interface StatCardProps {
  value: string;
  label: string;
  trend?: string;
}

export function StatCard({ value, label, trend }: StatCardProps) {
  return (
    <div className="glass-dark rounded-xl p-6 shadow-xl transition-all duration-500 hover:scale-105 hover:shadow-emerald-500/20 hover:border-[#10B981]/30">
      <div className="flex items-start justify-between mb-2">
        <div className="text-4xl font-bold text-white">{value}</div>
        {trend && (
          <div className="flex items-center gap-1 text-[#10B981] text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>{trend}</span>
          </div>
        )}
      </div>
      <p className="text-gray-400 text-sm">{label}</p>
    </div>
  );
}
