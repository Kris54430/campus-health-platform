import React from 'react';

export const SkeletonCard = ({ height = '140px', className = '' }) => {
  return (
    <div
      className={`skeleton ${className}`}
      style={{
        width: '100%',
        height,
        borderRadius: 'var(--radius-lg)'
      }}
    />
  );
};

export const LoadingSpinner = ({ size = 20, color = 'var(--primary)' }) => {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          border: '2px solid var(--border)',
          borderTopColor: color,
          borderRadius: '50%',
          animation: 'spin 0.7s linear infinite'
        }}
      />
    </div>
  );
};
