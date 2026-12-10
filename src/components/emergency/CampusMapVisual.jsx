import React from 'react';
import { MapPin, Navigation, Shield, Radio } from 'lucide-react';

export const CampusMapVisual = ({ incidentLocation = 'Science Library', teamName = 'Paramedic Unit Alpha', status = 'Responding' }) => {
  return (
    <div
      style={{
        backgroundColor: 'var(--surface-subtle)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          <Radio size={14} style={{ color: 'var(--danger)' }} />
          <span>SIMULATED CAMPUS DISPATCH MAP (ZONE RADAR)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.6875rem', fontWeight: 700, color: '#10b981' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', animation: 'beacon-ping 1.6s infinite' }} />
          GPS SIMULATION ACTIVE
        </div>
      </div>

      {/* SVG Campus Map Graphic */}
      <div style={{ width: '100%', height: '220px', position: 'relative', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'var(--surface)' }}>
        <svg viewBox="0 0 500 220" style={{ width: '100%', height: '100%' }}>
          {/* Grid Background */}
          <pattern id="campusGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border)" strokeWidth="0.8" strokeDasharray="2 2" />
          </pattern>
          <rect width="500" height="220" fill="url(#campusGrid)" />

          {/* Campus Roads/Pathways */}
          <path d="M 40 110 L 460 110" stroke="var(--border)" strokeWidth="6" strokeLinecap="round" />
          <path d="M 250 20 L 250 200" stroke="var(--border)" strokeWidth="6" strokeLinecap="round" />
          <path d="M 120 40 L 380 180" stroke="var(--border)" strokeWidth="4" strokeDasharray="4 4" />

          {/* Buildings & Landmarks */}
          {/* Science Quad / Library */}
          <rect x="80" y="30" width="80" height="50" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="120" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-secondary)">Science Library</text>

          {/* Student Union */}
          <rect x="210" y="70" width="80" height="50" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="250" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-secondary)">Student Union</text>

          {/* Engineering Complex */}
          <rect x="340" y="30" width="90" height="50" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="385" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-secondary)">Engineering Hall</text>

          {/* Residential Quad B */}
          <rect x="80" y="140" width="90" height="50" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="125" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-secondary)">Dorm Village B</text>

          {/* Clinic Block A */}
          <rect x="340" y="140" width="90" height="50" rx="6" fill="var(--primary-light)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="385" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--primary-dark)">Clinic Block A</text>

          {/* Animated Route Line from Clinic to Incident */}
          <path
            d="M 380 140 Q 260 140 140 80"
            fill="none"
            stroke="var(--danger)"
            strokeWidth="3"
            strokeDasharray="6 4"
          >
            <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
          </path>

          {/* Incident Pin (Pulsing Red Marker) */}
          <circle cx="120" cy="55" r="14" fill="rgba(239, 68, 68, 0.25)">
            <animate attributeName="r" values="10;18;10" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="120" cy="55" r="7" fill="#ef4444" />

          {/* Responding Vehicle / Unit Marker */}
          <circle cx="260" cy="110" r="10" fill="var(--primary)" />
          <circle cx="260" cy="110" r="4" fill="#ffffff" />
        </svg>

        {/* Legend Overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            left: '8px',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '4px 8px',
            fontSize: '0.6875rem',
            display: 'flex',
            gap: '12px',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
            <span>Incident Point ({incidentLocation.split('-')[0]})</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
            <span>{teamName} En Route</span>
          </div>
        </div>
      </div>
    </div>
  );
};
