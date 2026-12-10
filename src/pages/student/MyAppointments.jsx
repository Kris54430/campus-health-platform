import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CalendarPlus,
  Search,
  Filter,
  RefreshCw,
  XCircle,
  Eye,
  MapPin,
  Clock,
  Video,
  FileText,
  User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { AppointmentCard } from '../../components/appointments/AppointmentCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { ConfirmationModal } from '../../components/common/ConfirmationModal';

export const MyAppointments = () => {
  const { currentUser } = useAuth();
  const { appointments, cancelAppointment, rescheduleAppointment } = useAppData();

  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'

  // Modals state
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  
  const [rescheduleModalOpen, setRescheduleModalOpen] = useState(false);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('10:00 AM');

  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('Schedule conflict with academic lab');

  // Filter student appointments
  const studentAppointments = appointments.filter(
    (a) => a.studentId === currentUser?.studentId || a.studentEmail === currentUser?.email
  );

  const filteredAppointments = studentAppointments.filter((item) => {
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    const matchesSearch =
      item.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.reason.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleOpenCancel = (apt) => {
    setSelectedAppointment(apt);
    setCancelModalOpen(true);
  };

  const handleConfirmCancel = () => {
    if (selectedAppointment) {
      cancelAppointment(selectedAppointment.id, cancelReason);
      setCancelModalOpen(false);
    }
  };

  const handleOpenReschedule = (apt) => {
    setSelectedAppointment(apt);
    setNewDate(apt.date);
    setNewTime(apt.time);
    setRescheduleModalOpen(true);
  };

  const handleConfirmReschedule = (e) => {
    e.preventDefault();
    if (selectedAppointment && newDate && newTime) {
      rescheduleAppointment(selectedAppointment.id, newDate, newTime);
      setRescheduleModalOpen(false);
    }
  };

  const handleViewDetails = (apt) => {
    setSelectedAppointment(apt);
    setDetailsModalOpen(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>My Healthcare Appointments</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Review, reschedule, or cancel your clinic visits and view past medical consultation summaries.
          </p>
        </div>
        <Link to="/student/book-appointment">
          <Button variant="primary" icon={CalendarPlus}>
            Book New Appointment
          </Button>
        </Link>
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
        {/* Search */}
        <div style={{ position: 'relative', minWidth: '260px', flex: 1 }}>
          <input
            type="text"
            className="form-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by doctor, service, or appointment ID..."
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
        </div>

        {/* Status Filter Tabs */}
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

        {/* View mode toggle */}
        <div style={{ display: 'flex', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
          <button
            onClick={() => setViewMode('cards')}
            style={{
              padding: '6px 12px',
              fontSize: '0.75rem',
              fontWeight: 700,
              backgroundColor: viewMode === 'cards' ? 'var(--primary-light)' : 'var(--surface)',
              color: viewMode === 'cards' ? 'var(--primary)' : 'var(--text-muted)',
              borderRight: '1px solid var(--border)'
            }}
          >
            Cards
          </button>
          <button
            onClick={() => setViewMode('table')}
            style={{
              padding: '6px 12px',
              fontSize: '0.75rem',
              fontWeight: 700,
              backgroundColor: viewMode === 'table' ? 'var(--primary-light)' : 'var(--surface)',
              color: viewMode === 'table' ? 'var(--primary)' : 'var(--text-muted)'
            }}
          >
            Table
          </button>
        </div>
      </div>

      {/* Appointment Display */}
      {filteredAppointments.length === 0 ? (
        <div
          style={{
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            padding: '3.5rem 1.5rem',
            textAlign: 'center',
            color: 'var(--text-muted)'
          }}
        >
          <Calendar size={44} style={{ color: 'var(--text-light)', margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
            No appointments found
          </h3>
          <p style={{ fontSize: '0.875rem', marginBottom: '1.25rem' }}>
            {searchQuery || statusFilter !== 'All'
              ? 'Try adjusting your filters or search query.'
              : "You haven't scheduled any campus health appointments yet."}
          </p>
          <Link to="/student/book-appointment">
            <Button variant="primary">Book Appointment</Button>
          </Link>
        </div>
      ) : viewMode === 'cards' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {filteredAppointments.map((apt) => (
            <AppointmentCard
              key={apt.id}
              appointment={apt}
              onCancel={handleOpenCancel}
              onReschedule={handleOpenReschedule}
              onViewDetails={handleViewDetails}
              role="Student"
            />
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Service</th>
                <th>Doctor</th>
                <th>Date & Time</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((apt) => (
                <tr key={apt.id}>
                  <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{apt.id}</td>
                  <td style={{ color: 'var(--text-primary)' }}>{apt.serviceName}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{apt.doctorName}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{apt.date} at {apt.time}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{apt.type}</td>
                  <td><StatusBadge status={apt.status} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <Button size="sm" variant="outline" onClick={() => handleViewDetails(apt)}>
                        View
                      </Button>
                      {apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
                        <>
                          <Button size="sm" variant="outline" onClick={() => handleOpenReschedule(apt)}>
                            Reschedule
                          </Button>
                          <Button size="sm" variant="danger" onClick={() => handleOpenCancel(apt)}>
                            Cancel
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Appointment Details Modal */}
      <Modal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        title="Appointment Record Details"
        subtitle={`Reference ID: ${selectedAppointment?.id}`}
        footer={
          <Button variant="outline" onClick={() => setDetailsModalOpen(false)}>
            Close
          </Button>
        }
      >
        {selectedAppointment && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {selectedAppointment.serviceName}
                </h4>
                <p style={{ color: 'var(--primary)', fontWeight: 600 }}>{selectedAppointment.doctorName}</p>
              </div>
              <StatusBadge status={selectedAppointment.status} />
            </div>

            <div style={{ backgroundColor: 'var(--surface-subtle)', padding: '1rem', borderRadius: '8px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', border: '1px solid var(--border)' }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600 }}>Date & Time</span>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{selectedAppointment.date} at {selectedAppointment.time}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600 }}>Format</span>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{selectedAppointment.type}</div>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600 }}>Location</span>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{selectedAppointment.location}</div>
              </div>
            </div>

            <div>
              <strong style={{ display: 'block', marginBottom: '4px', color: 'var(--text-primary)' }}>Reason for Consultation:</strong>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{selectedAppointment.reason}</p>
            </div>

            {selectedAppointment.symptoms && (
              <div>
                <strong style={{ display: 'block', marginBottom: '4px', color: 'var(--text-primary)' }}>Symptoms Reported:</strong>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{selectedAppointment.symptoms}</p>
              </div>
            )}

            {selectedAppointment.notes && (
              <div style={{ backgroundColor: 'var(--success-light)', border: '1px solid var(--border)', padding: '0.875rem', borderRadius: '8px' }}>
                <strong style={{ display: 'block', marginBottom: '4px', color: 'var(--success)' }}>Physician Consultation Notes & Prescription:</strong>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{selectedAppointment.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Reschedule Modal */}
      <Modal
        isOpen={rescheduleModalOpen}
        onClose={() => setRescheduleModalOpen(false)}
        title="Reschedule Appointment"
        subtitle={`Modify booking for ${selectedAppointment?.id}`}
      >
        <form onSubmit={handleConfirmReschedule}>
          <div className="form-group">
            <label className="form-label">New Date</label>
            <input
              type="date"
              className="form-input"
              value={newDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setNewDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">New Time Slot</label>
            <select
              className="form-select"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              required
            >
              {['09:00 AM', '10:00 AM', '11:30 AM', '01:30 PM', '02:30 PM', '03:30 PM', '04:30 PM'].map((slot) => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" type="button" onClick={() => setRescheduleModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save New Schedule
            </Button>
          </div>
        </form>
      </Modal>

      {/* Cancel Confirmation Modal */}
      <ConfirmationModal
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        onConfirm={handleConfirmCancel}
        title="Cancel Appointment"
        message={`Are you sure you want to cancel your appointment (${selectedAppointment?.id}) with ${selectedAppointment?.doctorName}?`}
        confirmText="Confirm Cancellation"
        variant="danger"
      >
        <div className="form-group" style={{ marginTop: '0.75rem' }}>
          <label className="form-label">Reason for Cancellation</label>
          <input
            type="text"
            className="form-input"
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            placeholder="e.g. Conflict with class, recovered already"
          />
        </div>
      </ConfirmationModal>
    </div>
  );
};
