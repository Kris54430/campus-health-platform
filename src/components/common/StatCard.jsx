import React from 'react';

export const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendLabel = 'vs last week',
  color = 'blue',
  onClick
}) => {
  const getColorStyles = () => {
    switch (color) {
      case 'red':
        return { bg: '#fee2e2', text: '#b91c1c' };
      case 'green':
        return { bg: '#dcfce7', text: '#15803d' };
      case 'amber':
        return { bg: '#fef3c7', text: '#b45309' };
      case 'purple':
        return { bg: '#f3e8ff', text: '#6b21a8' };
      case 'teal':
        return { bg: '#ccfbf1', text: '#0f766e' };
      default:
        return { bg: '#e0f2fe', text: '#0369a1' };
    }
  };

  const { bg, text } = getColorStyles();

  return (
    <div
      className="stat-card"
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className="stat-icon-wrapper" style={{ backgroundColor: bg, color: text }}>
        {Icon && <Icon size={26} />}
      </div>
      <div className="stat-info" style={{ flex: 1 }}>
        <h4>{title}</h4>
        <div className="stat-value">{value}</div>
        {trend !== undefined && (
          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontWeight: 600, color: trend >= 0 ? '#10b981' : '#ef4444' }}>
              {trend >= 0 ? `+${trend}%` : `${trend}%`}
            </span>
            <span>{trendLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
};
