import { initials, avatarColor } from '../../lib/utils';

export default function Avatar({ name, size = 'md', className = '' }) {
  const dims = size === 'sm' ? 'w-8 h-8 text-[11px]' : size === 'lg' ? 'w-12 h-12 text-base' : 'w-10 h-10 text-[13px]';
  return (
    <div
      className={`${dims} ${avatarColor(name)} rounded-xl flex items-center justify-center font-bold shrink-0 ${className}`}
    >
      {initials(name)}
    </div>
  );
}
