import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CalendarPlus,
  Calendar,
  AlertTriangle,
  BookOpen,
  User,
  Heart,
  Activity,
  Clock,
  Shield,
  CheckCircle2,
  Phone,
  ArrowRight,
  Stethoscope,
  ChevronRight,
  TrendingUp,
  FileText,
  Sparkles,
  Video,
  MapPin
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';

export const StudentDashboard = () => {
  const { currentUser } = useAuth();
  const { appointments, cancelAppointment, rescheduleAppointment } = useAppData();
  const navigate = useNavigate();

  // Modals
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [rescheduleModalOpen, setRescheduleModalOpen] = useState(false);
  const [newDate, setNewDate] = useState('2026-09-25');
  const [newTime, setNewTime] = useState('11:00 AM');

  const studentAppointments = appointments.filter(
    (a) => a.studentId === currentUser?.studentId || a.studentEmail === currentUser?.email
  );

  const upcomingAppointment = studentAppointments.find(
    (a) => a.status === 'Upcoming' || a.status === 'Confirmed'
  );

  const completedVisits = studentAppointments.filter((a) => a.status === 'Completed').length;
  const pendingRequests = studentAppointments.filter((a) => a.status === 'Upcoming').length;

  const handleConfirmReschedule = (e) => {
    e.preventDefault();
    if (upcomingAppointment) {
      rescheduleAppointment(upcomingAppointment.id, newDate, newTime);
      setRescheduleModalOpen(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Top Greeting */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Sparkles size={13} /> Student Health Console
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginTop: '2px' }}>
            Good morning, {currentUser?.name?.split(' ')[0] || 'Alex'}
          </h1>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
            Here's your personal health and clinic consultation overview.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/student/book-appointment">
            <Button variant="primary" icon={CalendarPlus}>
              Book Appointment
            </Button>
          </Link>
          <Link to="/student/emergency">
            <Button variant="emergency" icon={AlertTriangle}>
              SOS Emergency
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Rich KPI Cards */}
      <div className="grid-4">
        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            <Calendar size={22} />
          </div>
          <div className="stat-info">
            <h4>Upcoming Appointment</h4>
            <div className="stat-value" style={{ fontSize: '1.25rem' }}>
              {upcomingAppointment ? `${upcomingAppointment.date.split('-')[1]}/${upcomingAppointment.date.split('-')[2]}` : 'None'}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {upcomingAppointment ? upcomingAppointment.time : 'Ready to schedule'}
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
            <Activity size={22} />
          </div>
          <div className="stat-info">
            <h4>Health Visits</h4>
            <div className="stat-value">{completedVisits}</div>
            <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>● Recorded History</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)' }}>
            <Clock size={22} />
          </div>
          <div className="stat-info">
            <h4>Pending Requests</h4>
            <div className="stat-value">{pendingRequests}</div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Awaiting clinic time</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6' }}>
            <BookOpen size={22} />
          </div>
          <div className="stat-info">
            <h4>Health Resources</h4>
            <div className="stat-value">7 Guides</div>
            <span style={{ fontSize: '0.75rem', color: '#8b5cf6', fontWeight: 600 }}>Midterm Wellness</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left (Large Card: Next Appointment) + Right (Quick Actions) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
        {/* Left / Large Card: Next Appointment */}
        <div style={{ gridColumn: 'span 8' }} className="col-12-lg">
          <Card
            title="Next Scheduled Appointment"
            subtitle="Real-time consultation status and room access"
            action={
              <Link to="/student/appointments" style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}>
                All Appointments ({studentAppointments.length}) →
              </Link>
            }
          >
            {upcomingAppointment ? (
              <div
                style={{
                  backgroundColor: 'var(--surface-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img
                      src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=160&h=160&fit=crop&crop=face"
                      alt={upcomingAppointment.doctorName}
                      style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border)' }}
                    />
                    <div>
                      <span style={{ fontSize: '0.6875rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                        {upcomingAppointment.id}
                      </span>
                      <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                        {upcomingAppointment.doctorName}
                      </h3>
                      <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                        {upcomingAppointment.serviceName} • {upcomingAppointment.doctorTitle || 'Campus Specialist'}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={upcomingAppointment.status} />
                </div>

                <div
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '1rem',
                    fontSize: '0.8125rem'
                  }}
                >
                  <div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase', fontWeight: 700 }}>Date & Time</span>
                    <div style={{ fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
                      {upcomingAppointment.date} at {upcomingAppointment.time}
                    </div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase', fontWeight: 700 }}>Clinic Location</span>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                      {upcomingAppointment.location}
                    </div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase', fontWeight: 700 }}>Consultation Format</span>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                      {upcomingAppointment.type}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                  <Button variant="outline" size="sm" onClick={() => setDetailsModalOpen(true)}>
                    View Details
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => setRescheduleModalOpen(true)}>
                    Reschedule Slot
                  </Button>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                <Calendar size={38} style={{ margin: '0 auto 0.5rem auto', opacity: 0.4 }} />
                <h4 style={{ fontWeight: 700, color: 'var(--text-primary)' }}>No Upcoming Appointment</h4>
                <p style={{ fontSize: '0.8125rem', marginBottom: '1rem' }}>
                  Need a checkup, counseling session, or vaccination booster?
                </p>
                <Link to="/student/book-appointment">
                  <Button variant="primary" size="sm">Schedule Clinic Visit</Button>
                </Link>
              </div>
            )}
          </Card>
        </div>

        {/* Right Card: Quick Actions */}
        <div style={{ gridColumn: 'span 4' }} className="col-12-lg">
          <Card title="Quick Actions" subtitle="One-tap campus healthcare workflows">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <Link
                to="/student/book-appointment"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0.875rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface-subtle)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  transition: 'var(--transition-fast)'
                }}
              >
                <div style={{ width: '34px', height: '34px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CalendarPlus size={18} />
                </div>
                <span>Book Appointment</span>
                <ChevronRight size={16} style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} />
              </Link>

              <Link
                to="/student/emergency"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0.875rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--danger-light)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: 'var(--danger-dark)',
                  fontWeight: 700,
                  fontSize: '0.875rem'
                }}
              >
                <div style={{ width: '34px', height: '34px', borderRadius: '8px', backgroundColor: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AlertTriangle size={18} />
                </div>
                <span>Emergency SOS Help</span>
                <ChevronRight size={16} style={{ marginLeft: 'auto', color: 'var(--danger)' }} />
              </Link>

              <Link
                to="/student/appointments"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0.875rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface-subtle)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.875rem'
                }}
              >
                <div style={{ width: '34px', height: '34px', borderRadius: '8px', backgroundColor: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Calendar size={18} />
                </div>
                <span>My Appointments</span>
                <ChevronRight size={16} style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} />
              </Link>

              <Link
                to="/student/resources"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0.875rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface-subtle)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.875rem'
                }}
              >
                <div style={{ width: '34px', height: '34px', borderRadius: '8px', backgroundColor: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BookOpen size={18} />
                </div>
                <span>Health Resources</span>
                <ChevronRight size={16} style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} />
              </Link>
            </div>
          </Card>
        </div>
      </div>

      {/* HEALTH OVERVIEW: Vitals, Sparklines & Health Summary */}
      <Card title="Health Overview & Vitals Summary" icon={Heart}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          {/* Heart Rate */}
          <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backgroundColor: 'var(--surface-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Heart Rate</span>
              <Activity size={16} style={{ color: '#ef4444' }} />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--text-primary)', marginTop: '4px' }}>72 <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)' }}>bpm</span></div>
            {/* Sparkline SVG */}
            <svg viewBox="0 0 100 24" style={{ width: '100%', height: '24px', marginTop: '6px' }}>
              <path d="M0,16 Q15,4 30,14 T60,8 T85,16 T100,12" fill="none" stroke="#ef4444" strokeWidth="2.5" />
            </svg>
            <div style={{ fontSize: '0.6875rem', color: '#10b981', fontWeight: 700, marginTop: '4px' }}>● Normal Resting Rhythm</div>
          </div>

          {/* Blood Pressure */}
          <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backgroundColor: 'var(--surface-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Blood Pressure</span>
              <Heart size={16} style={{ color: 'var(--primary)' }} />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--text-primary)', marginTop: '4px' }}>118/76 <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)' }}>mmHg</span></div>
            <svg viewBox="0 0 100 24" style={{ width: '100%', height: '24px', marginTop: '6px' }}>
              <path d="M0,12 Q25,18 50,10 T100,14" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
            </svg>
            <div style={{ fontSize: '0.6875rem', color: '#10b981', fontWeight: 700, marginTop: '4px' }}>● Optimal Category</div>
          </div>

          {/* BMI */}
          <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backgroundColor: 'var(--surface-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Body Mass Index</span>
              <Shield size={16} style={{ color: 'var(--accent)' }} />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--text-primary)', marginTop: '4px' }}>22.4 <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)' }}>BMI</span></div>
            <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', marginTop: '12px' }}>
              <div style={{ width: '58%', height: '100%', backgroundColor: 'var(--accent)', borderRadius: '3px' }} />
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--accent)', fontWeight: 700, marginTop: '8px' }}>● Healthy Weight Range</div>
          </div>

          {/* Last Checkup */}
          <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backgroundColor: 'var(--surface-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Last Campus Checkup</span>
              <CheckCircle2 size={16} style={{ color: '#10b981' }} />
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>Aug 25, 2026</div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>
              Flu Immunization with Dr. Elena Rostova
            </p>
            <div style={{ fontSize: '0.6875rem', color: '#10b981', fontWeight: 700, marginTop: '8px' }}>● Clear Health Status</div>
          </div>
        </div>
      </Card>

      {/* Details Modal */}
      <Modal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        title={`Appointment: ${upcomingAppointment?.id}`}
        subtitle={`${upcomingAppointment?.serviceName} • ${upcomingAppointment?.doctorName}`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem' }}>
          <div style={{ backgroundColor: 'var(--surface-subtle)', padding: '1rem', borderRadius: '8px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
            <div><strong>Attending Doctor:</strong> {upcomingAppointment?.doctorName}</div>
            <div><strong>Schedule:</strong> {upcomingAppointment?.date} at {upcomingAppointment?.time}</div>
            <div><strong>Clinic:</strong> {upcomingAppointment?.location}</div>
            <div><strong>Format:</strong> {upcomingAppointment?.type}</div>
          </div>
          <div>
            <strong>Reason for Visit:</strong>
            <p style={{ color: 'var(--text-secondary)', marginTop: '3px' }}>{upcomingAppointment?.reason}</p>
          </div>
        </div>
      </Modal>

      {/* Reschedule Modal */}
      <Modal
        isOpen={rescheduleModalOpen}
        onClose={() => setRescheduleModalOpen(false)}
        title="Reschedule Next Appointment"
        subtitle={`Select new time for ${upcomingAppointment?.id}`}
      >
        <form onSubmit={handleConfirmReschedule}>
          <div className="form-group">
            <label className="form-label">New Consultation Date</label>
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
              {['09:00 AM', '10:00 AM', '11:00 AM', '01:30 PM', '02:30 PM', '03:30 PM', '04:30 PM'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" type="button" onClick={() => setRescheduleModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Confirm Reschedule
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
