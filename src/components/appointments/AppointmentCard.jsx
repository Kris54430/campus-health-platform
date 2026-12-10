import React from 'react';
import { Calendar, Clock, MapPin, Video, FileText, User, XCircle, RefreshCw, Eye } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { Button } from '../common/Button';

export const AppointmentCard = ({
  appointment,
  onCancel,
  onReschedule,
  onViewDetails,
  showActions = true,
  role = 'Student'
}) => {
  const isPastOrFinished = appointment.status === 'Completed' || appointment.status === 'Cancelled';

  return (
    <div
      style={{
        backgroundColor: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'all 0.2s ease'
      }}
      className="health-card"
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.875rem' }}>
          <div>
            <span
              style={{
                fontSize: '0.6875rem',
                fontWeight: 700,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              {appointment.id}
            </span>
            <h4 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>
              {role === 'Healthcare Staff' ? appointment.studentName : appointment.serviceName}
            </h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}>
              {role === 'Healthcare Staff' ? `Service: ${appointment.serviceName}` : appointment.doctorName}
            </p>
          </div>
          <StatusBadge status={appointment.status} />
        </div>

        <div
          style={{
            backgroundColor: 'var(--surface-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '0.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0.5rem',
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)',
            marginBottom: '0.875rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={15} style={{ color: 'var(--primary)' }} />
            <span>{appointment.date}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={15} style={{ color: 'var(--accent)' }} />
            <span>{appointment.time}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', gridColumn: 'span 2' }}>
            {appointment.type === 'Online consultation' ? (
              <Video size={15} style={{ color: '#8b5cf6' }} />
            ) : (
              <MapPin size={15} style={{ color: 'var(--danger)' }} />
            )}
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {appointment.type} • {appointment.location}
            </span>
          </div>
        </div>

        {appointment.reason && (
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '0.875rem', lineHeight: 1.4 }}>
            <strong style={{ color: 'var(--text-primary)' }}>Reason:</strong> {appointment.reason}
          </div>
        )}

        {appointment.notes && (
          <div
            style={{
              fontSize: '0.75rem',
              color: 'var(--text-primary)',
              backgroundColor: 'var(--primary-light)',
              padding: '0.625rem',
              borderRadius: '6px',
              borderLeft: '3px solid var(--primary)',
              marginBottom: '0.875rem'
            }}
          >
            <strong>Consultation Notes:</strong> {appointment.notes}
          </div>
        )}
      </div>

      {showActions && (
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '0.875rem',
            marginTop: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            flexWrap: 'wrap'
          }}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails && onViewDetails(appointment)}
            icon={Eye}
          >
            Details
          </Button>

          {!isPastOrFinished && role === 'Student' && (
            <div style={{ display: 'flex', gap: '0.375rem' }}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onReschedule && onReschedule(appointment)}
                icon={RefreshCw}
              >
                Reschedule
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => onCancel && onCancel(appointment)}
                icon={XCircle}
              >
                Cancel
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
