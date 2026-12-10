import React, { useState } from 'react';
import { Stethoscope, Search, Star, MapPin, Award, Calendar } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

export const StaffDirectory = () => {
  const { doctors, services } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [serviceFilter, setServiceFilter] = useState('All');

  const filtered = doctors.filter((doc) => {
    const matchesService = serviceFilter === 'All' || doc.serviceId === serviceFilter;
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.room.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesService && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Healthcare Staff Directory
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
          Roster of licensed university physicians, clinical psychologists, physical therapists, and nurses.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div
        style={{
          backgroundColor: 'var(--surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          padding: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          boxShadow: 'var(--shadow-xs)'
        }}
      >
        <div style={{ position: 'relative', minWidth: '260px', flex: 1 }}>
          <input
            type="text"
            className="form-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by doctor name, specialty, or office..."
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
        </div>

        <select
          className="form-select"
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          style={{ width: 'auto', minWidth: '200px' }}
        >
          <option value="All">All Healthcare Services</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      {/* Doctor Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {filtered.map((doc) => (
          <div
            key={doc.id}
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
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <img
                  src={doc.avatar}
                  alt={doc.name}
                  style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border)' }}
                />
                <div>
                  <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--text-primary)' }}>{doc.name}</h3>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}>{doc.specialization}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px', fontSize: '0.75rem' }}>
                    <Star size={14} style={{ fill: '#f59e0b', color: '#f59e0b' }} />
                    <strong style={{ color: 'var(--text-primary)' }}>{doc.rating}</strong>
                    <span style={{ color: 'var(--text-muted)' }}>({doc.reviewCount} student reviews)</span>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8125rem', display: 'flex', flexDirection: 'column', gap: '0.375rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                <div><strong style={{ color: 'var(--text-primary)' }}>Office:</strong> {doc.room}</div>
                <div><strong style={{ color: 'var(--text-primary)' }}>Experience:</strong> {doc.experience}</div>
                <div><strong style={{ color: 'var(--text-primary)' }}>Email:</strong> {doc.email}</div>
                <div><strong style={{ color: 'var(--text-primary)' }}>Service Wing:</strong> {doc.serviceName}</div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.875rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600 }}>
                ● Active on campus schedule
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
