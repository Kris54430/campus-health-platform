import React from 'react';

export const Card = ({
  title,
  subtitle,
  icon: Icon,
  action,
  children,
  className = '',
  style = {},
  noPadding = false
}) => {
  return (
    <div
      className={`health-card ${className}`}
      style={{
        padding: noPadding ? 0 : undefined,
        ...style
      }}
    >
      {(title || action) && (
        <div className="health-card-header" style={{ padding: noPadding ? '1.25rem 1.5rem' : undefined }}>
          <div>
            <h3 className="health-card-title">
              {Icon && <Icon size={20} className="text-primary" style={{ color: 'var(--primary)' }} />}
              {title}
            </h3>
            {subtitle && (
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                {subtitle}
              </p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div style={{ padding: noPadding ? '0 1.5rem 1.5rem 1.5rem' : undefined }}>
        {children}
      </div>
    </div>
  );
};
