import React, { useState } from 'react';
import { Search, Filter, Calendar, Download, Eye } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';

export const AllAppointments = () => {
  const { appointments } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedApt, setSelectedApt] = useState(null);

  const filtered = appointments.filter((a) => {
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    const matchesSearch =
      a.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.serviceName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Campus All Appointments Master Registry
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Comprehensive scheduling records across all university clinics, physicians, and students.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          icon={Download}
          onClick={() => alert('Appointments master registry exported to CSV.')}
        >
          Export CSV Registry
        </Button>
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
            placeholder="Search by ID, student, doctor, or clinic..."
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['All', 'Upcoming', 'Confirmed', 'Completed', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                backgroundColor: statusFilter === st ? 'var(--primary)' : 'var(--surface-subtle)',
                color: statusFilter === st ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid var(--border)',
                transition: 'all 0.15s'
              }}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Patient</th>
              <th>Clinic Service</th>
              <th>Attending Doctor</th>
              <th>Date & Time</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((apt) => (
              <tr key={apt.id}>
                <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{apt.id}</td>
                <td>
                  <strong style={{ color: 'var(--text-primary)' }}>{apt.studentName}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{apt.studentId}</div>
                </td>
                <td style={{ color: 'var(--text-primary)' }}>{apt.serviceName}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{apt.doctorName}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{apt.date} at {apt.time}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{apt.type}</td>
                <td><StatusBadge status={apt.status} /></td>
                <td>
                  <Button size="sm" variant="outline" onClick={() => setSelectedApt(apt)} icon={Eye}>
                    Review
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={!!selectedApt}
        onClose={() => setSelectedApt(null)}
        title={`Appointment Record: ${selectedApt?.id}`}
        subtitle={`${selectedApt?.serviceName} • ${selectedApt?.status}`}
      >
        {selectedApt && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', fontSize: '0.875rem' }}>
            <div style={{ backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border)', padding: '1rem', borderRadius: '8px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
              <div><strong style={{ color: 'var(--text-muted)' }}>Student:</strong> <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{selectedApt.studentName} ({selectedApt.studentId})</span></div>
              <div><strong style={{ color: 'var(--text-muted)' }}>Doctor:</strong> <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{selectedApt.doctorName}</span></div>
              <div><strong style={{ color: 'var(--text-muted)' }}>Schedule:</strong> <span style={{ color: 'var(--text-secondary)' }}>{selectedApt.date} at {selectedApt.time}</span></div>
              <div><strong style={{ color: 'var(--text-muted)' }}>Format:</strong> <span style={{ color: 'var(--text-secondary)' }}>{selectedApt.type}</span></div>
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>Student Reason:</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>{selectedApt.reason}</p>
            </div>
            {selectedApt.notes && (
              <div style={{ backgroundColor: 'var(--success-light)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: '8px' }}>
                <strong style={{ color: 'var(--success)' }}>Physician Consultation Notes:</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>{selectedApt.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
