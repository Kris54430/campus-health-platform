import React from 'react';
import { AlertCircle, MapPin, Clock, Shield, Phone, ArrowRight } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { Button } from '../common/Button';

export const EmergencyCard = ({ emergency, onViewDetails, onAssignTeam, onResolve, role = 'Student' }) => {
  const isCritical = emergency.severity === 'Critical';

  return (
    <div
      style={{
        backgroundColor: 'var(--surface)',
        border: isCritical ? '2px solid var(--danger)' : '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        boxShadow: isCritical ? '0 4px 14px rgba(239, 68, 68, 0.18)' : 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'var(--transition-fast)'
      }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.875rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--danger)', letterSpacing: '0.04em' }}>
                {emergency.id}
              </span>
              <StatusBadge status={emergency.severity} />
            </div>
            <h4 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>
              {emergency.emergencyType}
            </h4>
          </div>
          <StatusBadge status={emergency.status} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.8125rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', color: 'var(--text-primary)' }}>
            <MapPin size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: '2px' }} />
            <span style={{ fontWeight: 600 }}>{emergency.location}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
            <Clock size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
            <span>Reported at: {new Date(emergency.reportedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
            <Shield size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <span>
              Response Team: <strong style={{ color: 'var(--text-primary)' }}>{emergency.assignedTeam || 'Pending Dispatch'}</strong>
            </span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'var(--surface-subtle)',
            borderLeft: isCritical ? '3px solid var(--danger)' : '3px solid var(--primary)',
            padding: '0.625rem 0.875rem',
            borderRadius: '4px',
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.4,
            marginBottom: '1rem'
          }}
        >
          {emergency.description}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>Caller: <strong>{emergency.studentName}</strong></span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Phone size={12} /> {emergency.phone}
          </span>
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '0.875rem',
          marginTop: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem'
        }}
      >
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: emergency.status === 'Resolved' ? '#10b981' : '#f59e0b' }}>
          ETA: {emergency.estimatedResponseTime}
        </span>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {role === 'Emergency Coordinator' && emergency.status !== 'Resolved' && (
            <>
              {emergency.status === 'Critical' && onAssignTeam && (
                <Button size="sm" variant="primary" onClick={() => onAssignTeam(emergency)}>
                  Assign Team
                </Button>
              )}
              {onResolve && (
                <Button size="sm" variant="secondary" onClick={() => onResolve(emergency)}>
                  Resolve
                </Button>
              )}
            </>
          )}

          <Button
            size="sm"
            variant="outline"
            onClick={() => onViewDetails && onViewDetails(emergency)}
            icon={ArrowRight}
          >
            Track
          </Button>
        </div>
      </div>
    </div>
  );
};
