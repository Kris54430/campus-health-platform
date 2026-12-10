import React from 'react';

export const ServiceDistributionChart = ({ servicesData = [] }) => {
  const defaultServices = [
    { name: 'General Consultation', count: 48, color: '#0284c7' },
    { name: 'Mental Health Counseling', count: 36, color: '#8b5cf6' },
    { name: 'First Aid & Urgent Care', count: 28, color: '#ef4444' },
    { name: 'Vaccination & Shots', count: 22, color: '#10b981' },
    { name: 'Dental Care', count: 16, color: '#0d9488' },
    { name: 'Women’s Health', count: 14, color: '#ec4899' },
    { name: 'Physiotherapy', count: 12, color: '#f59e0b' }
  ];

  const data = servicesData.length ? servicesData : defaultServices;
  const total = data.reduce((acc, curr) => acc + curr.count, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
      {data.map((item) => {
        const pct = Math.round((item.count / total) * 100);
        return (
          <div key={item.name}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '4px' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{item.name}</span>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                {item.count} <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>({pct}%)</span>
              </span>
            </div>
            <div
              style={{
                width: '100%',
                height: '8px',
                backgroundColor: 'var(--surface-subtle)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  backgroundColor: item.color,
                  borderRadius: '4px',
                  transition: 'width 0.5s ease-out'
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const SeverityDistributionChart = ({ emergencies = [] }) => {
  const counts = {
    Critical: 0,
    High: 0,
    Medium: 0,
    Low: 0
  };

  emergencies.forEach((e) => {
    if (counts[e.severity] !== undefined) {
      counts[e.severity]++;
    } else {
      counts.Medium++;
    }
  });

  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;

  const severities = [
    { label: 'Critical', count: counts.Critical, color: '#ef4444', desc: 'Immediate Life Safety / Code Red' },
    { label: 'High', count: counts.High, color: '#f59e0b', desc: 'Urgent Medical Attention' },
    { label: 'Medium', count: counts.Medium, color: '#0284c7', desc: 'Non-life threatening injuries' },
    { label: 'Low', count: counts.Low, color: '#64748b', desc: 'Routine campus escort / triage' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', height: '18px', borderRadius: '9px', overflow: 'hidden', width: '100%' }}>
        {severities.map((item) => {
          const width = (item.count / total) * 100;
          if (width === 0) return null;
          return (
            <div
              key={item.label}
              style={{
                width: `${width}%`,
                backgroundColor: item.color,
                transition: 'width 0.4s ease'
              }}
              title={`${item.label}: ${item.count}`}
            />
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
        {severities.map((item) => (
          <div
            key={item.label}
            style={{
              padding: '0.75rem',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--surface)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color }} />
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.label}</span>
              <span style={{ marginLeft: 'auto', fontSize: '0.875rem', fontWeight: 800, color: item.color }}>
                {item.count}
              </span>
            </div>
            <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
