import React from 'react';

const colors = [
  'from-violet-400 to-purple-600',
  'from-blue-400 to-indigo-600',
  'from-emerald-400 to-teal-600',
  'from-amber-400 to-orange-600',
  'from-rose-400 to-pink-600',
  'from-accent-400 to-accent-600',
];

const getColor = (name = '') => {
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
};

const Avatar = ({ name = '', src = '', size = 40, className = '' }) => {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const fontSize = Math.round(size * 0.36);

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        className={`rounded-full object-cover ${className}`}
        style={{ width: size, height: size, minWidth: size }}
        onError={(e) => { e.target.style.display = 'none'; }}
      />
    );
  }

  return (
    <div
      className={`rounded-full bg-gradient-to-br ${getColor(name)} flex items-center justify-center text-white font-semibold select-none ${className}`}
      style={{ width: size, height: size, minWidth: size, fontSize }}
      aria-label={name}
    >
      {initials || '?'}
    </div>
  );
};

export default Avatar;
