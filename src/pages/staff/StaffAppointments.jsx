import React, { useState } from 'react';
import { Search, Filter, Calendar, FileText, CheckCircle2, XCircle, User } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';

export const StaffAppointments = () => {
  const { appointments, updateAppointmentStatus } = useAppData();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');

  // Modal
  const [selectedApt, setSelectedApt] = useState(null);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [notes, setNotes] = useState('');

  const filteredAppointments = appointments.filter((apt) => {
    const matchesStatus = statusFilter === 'All' || apt.status === statusFilter;
    const matchesDate = !dateFilter || apt.date === dateFilter;
    const matchesSearch =
      apt.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.serviceName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesDate && matchesSearch;
  });

  const handleOpenConsult = (apt) => {
    setSelectedApt(apt);
    setNotes(apt.notes || '');
    setConsultModalOpen(true);
  };

  const handleSaveConsultation = (e) => {
    e.preventDefault();
    if (selectedApt) {
      updateAppointmentStatus(selectedApt.id, 'Completed', notes);
      setConsultModalOpen(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Appointments Management Queue
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
          Review scheduled student consultations, update appointment statuses, and input clinical documentation.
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
        <div style={{ position: 'relative', minWidth: '240px', flex: 1 }}>
          <input
            type="text"
            className="form-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, ID, or appointment code..."
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="date"
            className="form-input"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            style={{ width: 'auto' }}
          />
          {dateFilter && (
            <button
              onClick={() => setDateFilter('')}
              style={{ fontSize: '0.75rem', color: 'var(--danger)', fontWeight: 600 }}
            >
              Clear Date
            </button>
          )}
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

      {/* Appointment Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Patient</th>
              <th>Service</th>
              <th>Date & Slot</th>
              <th>Type</th>
              <th>Reason & Symptoms</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  No appointments found matching current filters.
                </td>
              </tr>
            ) : (
              filteredAppointments.map((apt) => (
                <tr key={apt.id}>
                  <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{apt.id}</td>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{apt.studentName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {apt.studentId} • {apt.studentPhone}
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-primary)' }}>{apt.serviceName}</td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{apt.date}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>{apt.time}</div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{apt.type}</td>
                  <td style={{ maxWidth: '220px' }}>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', fontWeight: 600 }}>{apt.reason}</div>
                    {apt.symptoms && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        Symptoms: {apt.symptoms}
                      </div>
                    )}
                  </td>
                  <td><StatusBadge status={apt.status} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {apt.status === 'Upcoming' && (
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => updateAppointmentStatus(apt.id, 'Confirmed')}
                        >
                          Accept
                        </Button>
                      )}

                      {apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleOpenConsult(apt)}
                          icon={FileText}
                        >
                          Complete
                        </Button>
                      )}

                      {apt.status !== 'Cancelled' && apt.status !== 'Completed' && (
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => updateAppointmentStatus(apt.id, 'Cancelled', 'Cancelled by attending medical staff')}
                        >
                          Decline
                        </Button>
                      )}

                      {apt.status === 'Completed' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleOpenConsult(apt)}
                          icon={FileText}
                        >
                          Notes
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Consultation Modal */}
      <Modal
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
        title="Consultation Summary & Notes"
        subtitle={`Patient: ${selectedApt?.studentName} • ${selectedApt?.id}`}
        size="lg"
      >
        <form onSubmit={handleSaveConsultation}>
          <div className="form-group">
            <label className="form-label">Doctor Consultation Notes, Diagnosis & Advice</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: '140px' }}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Record findings, medication prescription, and student advice..."
              required
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" type="button" onClick={() => setConsultModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary" type="submit">
              Save Notes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
