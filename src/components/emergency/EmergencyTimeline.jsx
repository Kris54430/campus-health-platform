import React from 'react';
import { CheckCircle2, Clock, CircleAlert, Navigation, ShieldCheck } from 'lucide-react';

export const EmergencyTimeline = ({ timeline = [] }) => {
  const getStepIcon = (stepName, completed) => {
    if (completed) {
      return <CheckCircle2 size={18} style={{ color: '#10b981' }} />;
    }
    if (stepName.includes('En Route')) {
      return <Navigation size={18} style={{ color: '#0284c7' }} />;
    }
    if (stepName.includes('Assistance Provided')) {
      return <ShieldCheck size={18} style={{ color: '#94a3b8' }} />;
    }
    return <Clock size={18} style={{ color: '#94a3b8' }} />;
  };

  return (
    <div style={{ padding: '0.5rem 0' }}>
      <div style={{ position: 'relative' }}>
        {timeline.map((item, index) => {
          const isLast = index === timeline.length - 1;
          return (
            <div
              key={index}
              style={{
                display: 'flex',
                gap: '1rem',
                position: 'relative',
                paddingBottom: isLast ? 0 : '1.5rem'
              }}
            >
              {/* Connecting line */}
              {!isLast && (
                <div
                  style={{
                    position: 'absolute',
                    top: '24px',
                    left: '12px',
                    bottom: '0px',
                    width: '2px',
                    backgroundColor: item.completed ? 'var(--success)' : 'var(--border)',
                    transition: 'background-color 0.3s'
                  }}
                />
              )}

              {/* Node Icon */}
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: item.completed ? 'var(--success-light)' : 'var(--surface-subtle)',
                  border: item.completed ? '2px solid var(--success)' : '2px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                  flexShrink: 0
                }}
              >
                {getStepIcon(item.step, item.completed)}
              </div>

              {/* Content */}
              <div style={{ flex: 1, marginTop: '-2px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem' }}>
                  <h5
                    style={{
                      fontSize: '0.9375rem',
                      fontWeight: 700,
                      color: item.completed ? 'var(--text-primary)' : 'var(--text-muted)'
                    }}
                  >
                    {item.step}
                  </h5>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: item.completed ? 'var(--primary)' : 'var(--text-light)',
                      backgroundColor: item.completed ? 'var(--primary-light)' : 'var(--surface-subtle)',
                      padding: '2px 8px',
                      borderRadius: '12px'
                    }}
                  >
                    {item.time || 'Pending'}
                  </span>
                </div>
                {item.details && (
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '3px', lineHeight: 1.4 }}>
                    {item.details}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
