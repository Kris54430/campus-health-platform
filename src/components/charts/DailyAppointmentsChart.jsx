import React from 'react';

export const DailyAppointmentsChart = ({ data = [] }) => {
  const defaultData = [
    { day: 'Mon', count: 18 },
    { day: 'Tue', count: 24 },
    { day: 'Wed', count: 29 },
    { day: 'Thu', count: 22 },
    { day: 'Fri', count: 35 },
    { day: 'Sat', count: 12 },
    { day: 'Sun', count: 5 }
  ];

  const chartData = data.length ? data : defaultData;
  const maxCount = Math.max(...chartData.map((d) => d.count), 35);
  const height = 180;
  const barWidth = 36;
  const gap = 24;

  return (
    <div style={{ width: '100%', overflowX: 'auto', padding: '0.5rem 0' }}>
      <svg
        viewBox={`0 0 ${chartData.length * (barWidth + gap) + 40} ${height + 40}`}
        style={{ width: '100%', minWidth: '320px', height: '220px', overflow: 'visible' }}
      >
        {/* Horizontal grid lines */}
        {[0, 10, 20, 30, 40].map((val) => {
          const y = height - (val / 40) * (height - 20) + 10;
          return (
            <g key={val}>
              <line x1="30" y1={y} x2={chartData.length * (barWidth + gap) + 20} y2={y} stroke="#f1f5f9" strokeDasharray="3 3" />
              <text x="24" y={y + 4} textAnchor="end" fontSize="10" fill="#94a3b8">
                {val}
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {chartData.map((item, index) => {
          const barHeight = (item.count / 40) * (height - 20);
          const x = 40 + index * (barWidth + gap);
          const y = height - barHeight + 10;

          return (
            <g key={item.day} className="chart-bar-group">
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx="6"
                fill="url(#primaryGradient)"
                style={{ transition: 'all 0.3s ease' }}
              />
              <text
                x={x + barWidth / 2}
                y={y - 6}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0284c7"
              >
                {item.count}
              </text>
              <text
                x={x + barWidth / 2}
                y={height + 26}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="#64748b"
              >
                {item.day}
              </text>
            </g>
          );
        })}

        <defs>
          <linearGradient id="primaryGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
