export default function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 shadow-sm shadow-gray-200/40 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
