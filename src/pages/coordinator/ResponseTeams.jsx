import React from 'react';
import { Radio, Shield, Users, Phone, MapPin, Truck, CheckCircle2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';

export const ResponseTeams = () => {
  const { responseTeams } = useAppData();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Campus Emergency Response Teams
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
          Real-time unit readiness, radio tactical frequencies, patrol vehicles, and active field assignments.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {responseTeams.map((team) => (
          <div
            key={team.id}
            className="health-card"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)' }}>{team.name}</h3>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}>{team.type}</p>
                </div>
                <StatusBadge status={team.status} />
              </div>

              <div
                style={{
                  backgroundColor: 'var(--surface-subtle)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  padding: '1rem',
                  fontSize: '0.8125rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.625rem',
                  marginBottom: '1rem',
                  color: 'var(--text-secondary)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Shield size={16} style={{ color: 'var(--accent)' }} />
                  <span>Team Lead: <strong style={{ color: 'var(--text-primary)' }}>{team.lead}</strong></span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Users size={16} style={{ color: 'var(--primary)' }} />
                  <span>Personnel: <strong style={{ color: 'var(--text-primary)' }}>{team.membersCount} Certified Responders</strong></span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Truck size={16} style={{ color: 'var(--warning)' }} />
                  <span>Vehicle: <strong style={{ color: 'var(--text-primary)' }}>{team.vehicle}</strong></span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Radio size={16} style={{ color: '#8b5cf6' }} />
                  <span>Radio Frequency: <strong style={{ color: 'var(--text-primary)' }}>{team.radio}</strong></span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={16} style={{ color: 'var(--danger)' }} />
                  <span>Current Patrol Zone: <strong style={{ color: 'var(--text-primary)' }}>{team.currentZone}</strong></span>
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.875rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Active calls: <strong style={{ color: 'var(--text-primary)' }}>{team.activeIncidents || 0}</strong>
              </span>
              <a href={`tel:${team.contact}`}>
                <Button size="sm" variant="outline" icon={Phone}>
                  Radio Call
                </Button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
