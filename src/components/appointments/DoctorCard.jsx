import React from 'react';
import { Star, MapPin, Award, Calendar, Check } from 'lucide-react';
import { Button } from '../common/Button';

export const DoctorCard = ({ doctor, isSelected = false, onSelect }) => {
  return (
    <div
      style={{
        border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--surface)',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        boxShadow: isSelected ? '0 4px 12px rgba(2, 132, 199, 0.15)' : 'var(--shadow-sm)'
      }}
      onClick={() => onSelect && onSelect(doctor)}
    >
      {isSelected && (
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            backgroundColor: 'var(--primary)',
            color: '#fff',
            borderRadius: '50%',
            width: '24px',
            height: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
          }}
        >
          <Check size={14} />
        </div>
      )}

      <div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
          <img
            src={doctor.avatar}
            alt={doctor.name}
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid var(--border)'
            }}
          />
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>{doctor.name}</h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}>
              {doctor.specialization}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
              <Star size={14} style={{ fill: '#f59e0b', color: '#f59e0b' }} />
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {doctor.rating}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                ({doctor.reviewCount} reviews)
              </span>
            </div>
          </div>
        </div>

        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.4 }}>
          {doctor.bio}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Award size={14} style={{ color: 'var(--primary)' }} />
            <span><strong>Experience:</strong> {doctor.experience}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={14} style={{ color: 'var(--accent)' }} />
            <span>{doctor.room}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={14} style={{ color: '#8b5cf6' }} />
            <span>Available: {doctor.availableDays ? doctor.availableDays.slice(0, 3).join(', ') + '...' : 'Weekdays'}</span>
          </div>
        </div>
      </div>

      <Button
        variant={isSelected ? 'primary' : 'outline'}
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          onSelect && onSelect(doctor);
        }}
        style={{ width: '100%' }}
      >
        {isSelected ? 'Selected Professional' : 'Choose Professional'}
      </Button>
    </div>
  );
};
