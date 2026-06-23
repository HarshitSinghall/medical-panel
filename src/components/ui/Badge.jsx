const variants = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  warning: 'bg-amber-50 text-amber-700 border-amber-100',
  danger: 'bg-red-50 text-red-600 border-red-100',
  info: 'bg-blue-50 text-blue-700 border-blue-100',
  primary: 'bg-primary-50 text-primary-700 border-primary-100',
  neutral: 'bg-gray-100 text-gray-600 border-gray-200',
  violet: 'bg-violet-50 text-violet-700 border-violet-100',
};

export default function Badge({ variant = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
