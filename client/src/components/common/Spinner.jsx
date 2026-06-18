import React from 'react';

const sizes = {
  sm: 'w-4 h-4 border-2',
  md: 'w-7 h-7 border-2',
  lg: 'w-12 h-12 border-3',
};

const Spinner = ({ size = 'md', className = '' }) => (
  <div
    className={`${sizes[size]} ${className} rounded-full border-ink-200 dark:border-ink-700 border-t-accent-500 animate-spin`}
    role="status"
    aria-label="Loading"
  />
);

export default Spinner;
