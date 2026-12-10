import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  UserCheck,
  XCircle,
  FileText,
  Users,
  CheckCircle2,
  Stethoscope,
  ChevronRight,
  AlertCircle,
  Coffee,
  Sparkles,
  Heart,
  Pill,
  Video,
  MapPin
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { StatCard } from '../../components/common/StatCard';
import { Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';

export const StaffDashboard = () => {
  const { currentUser } = useAuth();
  const { appointments, updateAppointmentStatus } = useAppData();

  // Consultation state
  const [selectedApt, setSelectedApt] = useState(null);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [diagnosis, setDiagnosis] = useState('');
  const [prescriptions, setPrescriptions] = useState('');
  const [followUp, setFollowUp] = useState('No follow-up required');

  const staffAppointments = appointments.filter((a) => {
    if (currentUser?.email === 'dr.sarah@campus.edu' || currentUser?.role === 'Healthcare Staff') {
      return a.doctorId === 'doc-1' || a.doctorName.includes('Sarah');
    }
    return true;
  });

  const waitingPatients = staffAppointments.filter((a) => a.status === 'Confirmed' || a.status === 'Upcoming').length;
  const completedCount = staffAppointments.filter((a) => a.status === 'Completed').length;
  const pendingRequests = staffAppointments.filter((a) => a.status === 'Upcoming').length;

  const handleOpenConsult = (apt) => {
    setSelectedApt(apt);
    setDiagnosis(apt.notes ? apt.notes.split('|')[0] || '' : '');
    setPrescriptions('');
    setConsultModalOpen(true);
  };

  const handleSaveConsultation = (e) => {
    e.preventDefault();
    if (selectedApt) {
      const fullNotes = `Diagnosis: ${diagnosis} | Prescriptions: ${prescriptions || 'None'} | Follow-up: ${followUp}`;
      updateAppointmentStatus(selectedApt.id, 'Completed', fullNotes);
      setConsultModalOpen(false);
    }
  };

  // Structured timeline for today's schedule
  const scheduleTimeline = [
    { time: '09:00 AM', isBreak: false, apt: staffAppointments[0] },
    { time: '10:00 AM', isBreak: false, apt: staffAppointments[1] },
    { time: '11:30 AM', isBreak: false, apt: staffAppointments[2] },
    { time: '01:00 PM', isBreak: true, title: 'Clinical Staff Lunch & Case Briefing' },
    { time: '02:00 PM', isBreak: false, apt: staffAppointments[3] }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Top Welcome Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Sparkles size={13} /> Attending Clinical Console
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginTop: '2px' }}>
            Good morning, {currentUser?.name?.split(',')[0] || 'Dr. Sarah'}
          </h1>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
            Lead Campus Physician • Clinic Block A - Room 104
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/staff/appointments">
            <Button variant="primary" icon={Calendar}>
              All Appointments ({staffAppointments.length})
            </Button>
          </Link>
          <Link to="/staff/patients">
            <Button variant="outline" icon={Users}>
              Patient Dossiers
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-4">
        <StatCard
          title="Today's Appointments"
          value={staffAppointments.length}
          icon={Calendar}
          color="teal"
          trend={+10}
        />
        <StatCard
          title="Waiting Patients"
          value={waitingPatients}
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="Completed Consults"
          value={completedCount}
          icon={CheckCircle2}
          color="green"
        />
        <StatCard
          title="Pending Requests"
          value={pendingRequests}
          icon={Users}
          color="blue"
        />
      </div>

      {/* Today's Schedule Timeline */}
      <Card
        title="Today's Clinical Schedule Timeline"
        subtitle="Chronological student patient consultations and scheduled breaks"
        action={
          <Link to="/staff/appointments" style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}>
            Queue Registry →
          </Link>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
          {scheduleTimeline.map((item, idx) => {
            if (item.isBreak) {
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    padding: '0.875rem 1.25rem',
                    backgroundColor: 'var(--surface-subtle)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px dashed var(--border)',
                    color: 'var(--text-muted)'
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: '0.8125rem', color: 'var(--text-primary)', width: '75px' }}>
                    {item.time}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8125rem', fontWeight: 600 }}>
                    <Coffee size={16} /> {item.title}
                  </div>
                </div>
              );
            }

            const apt = item.apt;
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.125rem 1.25rem',
                  backgroundColor: 'var(--surface)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-xs)',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
                className="health-card"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.9375rem', color: 'var(--primary)', width: '75px' }}>
                    {item.time}
                  </div>

                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face"
                    alt="Student"
                    style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border)' }}
                  />

                  <div>
                    <h4 style={{ fontSize: '0.9375rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                      {apt ? apt.studentName : 'Student Consultation'}
                    </h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {apt ? `${apt.serviceName} • Format: ${apt.type}` : 'General Consultation Slot'}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {apt && <StatusBadge status={apt.status} />}

                  <div style={{ display: 'flex', gap: '6px' }}>
                    {apt && apt.status !== 'Completed' && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleOpenConsult(apt)}
                        icon={FileText}
                      >
                        Consult & Prescribe
                      </Button>
                    )}
                    {apt && apt.status === 'Completed' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleOpenConsult(apt)}
                        icon={FileText}
                      >
                        Clinical Summary
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Redesigned Clinical Consultation Modal */}
      <Modal
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
        title="Clinical Consultation & Medical Prescription Form"
        subtitle={`Patient: ${selectedApt?.studentName} (${selectedApt?.studentId}) • Ref: ${selectedApt?.id}`}
        size="lg"
      >
        <form onSubmit={handleSaveConsultation}>
          <div
            style={{
              backgroundColor: 'var(--surface-subtle)',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              marginBottom: '1.25rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.75rem',
              fontSize: '0.8125rem'
            }}
          >
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Clinic Specialty:</span>
              <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{selectedApt?.serviceName}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Scheduled Slot:</span>
              <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{selectedApt?.date} at {selectedApt?.time}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Format:</span>
              <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{selectedApt?.type}</strong>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Clinical Assessment & Diagnosis *</label>
            <textarea
              className="form-textarea"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="Detail examination findings, differential diagnosis, and clinical observations..."
              required
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Prescription Medications / Dosage</label>
              <input
                type="text"
                className="form-input"
                value={prescriptions}
                onChange={(e) => setPrescriptions(e.target.value)}
                placeholder="e.g. Amoxicillin 500mg TID x 7 days"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Follow-Up Requirement</label>
              <select
                className="form-select"
                value={followUp}
                onChange={(e) => setFollowUp(e.target.value)}
              >
                <option value="No follow-up required">No follow-up required</option>
                <option value="Return in 1 week if symptoms persist">Return in 1 week</option>
                <option value="Referral to physical therapy clinic">Referral to Physical Therapy</option>
                <option value="Referral to psychological counseling">Referral to Psychological Counseling</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" type="button" onClick={() => setConsultModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary" type="submit" icon={CheckCircle2}>
              Save Consultation & Sign Record
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
