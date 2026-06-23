import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const colors = {
  primary: 'bg-primary-50 text-primary-600',
  blue: 'bg-blue-50 text-blue-600',
  amber: 'bg-amber-50 text-amber-600',
  violet: 'bg-violet-50 text-violet-600',
  rose: 'bg-rose-50 text-rose-600',
  emerald: 'bg-emerald-50 text-emerald-600',
};

export default function StatCard({ icon: Icon, label, value, change, suffix, color = 'primary' }) {
  const positive = change >= 0;
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm shadow-gray-200/40 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${colors[color]}`}>
          <Icon size={20} />
        </div>
        {change !== undefined && change !== null && (
          <span
            className={`inline-flex items-center gap-0.5 text-[11px] font-bold px-2 py-1 rounded-lg ${
              positive ? 'text-emerald-600 bg-emerald-50' : 'text-red-500 bg-red-50'
            }`}
          >
            {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(change)}%
          </span>
        )}
      </div>
      <p className="mt-4 text-2xl font-extrabold text-gray-900 tracking-tight">
        {value}
        {suffix && <span className="text-sm font-semibold text-gray-400 ml-1">{suffix}</span>}
      </p>
      <p className="text-[13px] text-gray-500 font-medium mt-0.5">{label}</p>
    </div>
  );
}
