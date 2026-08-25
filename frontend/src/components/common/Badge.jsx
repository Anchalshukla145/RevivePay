import React from 'react';

const Badge = ({
  children,
  className = '',
  dot = false,
  dotClassName = ''
}) => {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full border ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotClassName}`} />}
      {children}
    </span>
  );
};

export default Badge;
