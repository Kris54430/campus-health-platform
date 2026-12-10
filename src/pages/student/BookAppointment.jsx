import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Activity,
  CheckCircle2,
  AlertCircle,
  Video,
  MapPin,
  ArrowRight,
  ArrowLeft,
  CalendarCheck,
  Download,
  CalendarPlus,
  Star,
  Award
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { DoctorCard } from '../../components/appointments/DoctorCard';
import { Modal } from '../../components/common/Modal';

export const BookAppointment = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { services, doctors, bookAppointment } = useAppData();

  const [currentStep, setCurrentStep] = useState(1);

  const initialServiceId = searchParams.get('service') || 'general-consultation';
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [appointmentType, setAppointmentType] = useState('In-person');
  const [reason, setReason] = useState('');
  const [symptoms, setSymptoms] = useState('');

  // Confirmation state
  const [bookedAppointment, setBookedAppointment] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const filteredDoctors = doctors.filter((doc) => doc.serviceId === selectedServiceId);
  const activeService = services.find((s) => s.id === selectedServiceId) || services[0];

  useEffect(() => {
    if (filteredDoctors.length > 0 && !selectedDoctor) {
      setSelectedDoctor(filteredDoctors[0]);
    }
  }, [selectedServiceId, filteredDoctors, selectedDoctor]);

  const handleServiceSelect = (serviceId) => {
    setSelectedServiceId(serviceId);
    const docs = doctors.filter((d) => d.serviceId === serviceId);
    setSelectedDoctor(docs[0] || null);
    setSelectedTimeSlot('');
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    if (!selectedDoctor) {
      alert('Please select a healthcare professional.');
      return;
    }
    if (!selectedTimeSlot) {
      alert('Please select an available time slot.');
      return;
    }
    if (!reason.trim()) {
      alert('Please enter a brief reason for visit.');
      return;
    }

    const appointment = bookAppointment({
      studentId: currentUser?.studentId || 'STU-2024-8841',
      studentName: currentUser?.name || 'Alex Rivera',
      studentEmail: currentUser?.email || 'student@campus.edu',
      studentPhone: currentUser?.phone || '+1 (555) 234-5678',
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorTitle: selectedDoctor.title,
      serviceId: activeService.id,
      serviceName: activeService.name,
      date: selectedDate,
      time: selectedTimeSlot,
      type: appointmentType,
      reason,
      symptoms,
      room: selectedDoctor.room
    });

    setBookedAppointment(appointment);
    setShowConfirmation(true);
  };

  const handleDownloadCalendar = () => {
    const icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:Campus Health: ${bookedAppointment?.serviceName} with ${bookedAppointment?.doctorName}\nDESCRIPTION:Reason: ${bookedAppointment?.reason}\nLOCATION:${bookedAppointment?.location}\nEND:VEVENT\nEND:VCALENDAR`;
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${bookedAppointment?.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
          Schedule a Clinic Appointment
        </h1>
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
          Choose your medical service, select a specialist, and confirm your preferred time slot.
        </p>
      </div>

      {/* Modern SaaS Step Progress Indicator */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          backgroundColor: 'var(--surface)',
          padding: '1.25rem 1.5rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-xs)',
          gap: '1rem'
        }}
      >
        {[
          { step: 1, tag: 'STEP 01', label: 'Choose Service' },
          { step: 2, tag: 'STEP 02', label: 'Choose Specialist' },
          { step: 3, tag: 'STEP 03', label: 'Choose Time' },
          { step: 4, tag: 'STEP 04', label: 'Confirm' }
        ].map((item) => {
          const isActive = currentStep === item.step;
          const isDone = currentStep > item.step;
          return (
            <div
              key={item.step}
              onClick={() => {
                if (item.step < currentStep) setCurrentStep(item.step);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: isDone ? 'pointer' : 'default',
                opacity: isActive ? 1 : isDone ? 0.9 : 0.45,
                transition: 'var(--transition-fast)'
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: isActive ? 'var(--primary)' : isDone ? 'var(--success)' : 'var(--surface-subtle)',
                  color: isActive || isDone ? '#ffffff' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8125rem',
                  fontWeight: 800,
                  flexShrink: 0
                }}
              >
                {isDone ? <CheckCircle2 size={16} /> : item.step}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: isActive ? 'var(--primary)' : 'var(--text-muted)', textTransform: 'uppercase' }}>
                  {item.tag}
                </div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Step 1: Choose Service */}
      {currentStep === 1 && (
        <Card title="Step 1: Choose Campus Healthcare Service" subtitle="Select from 8 certified university clinic specialties">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
            {services.map((srv) => {
              const isSelected = srv.id === selectedServiceId;
              return (
                <div
                  key={srv.id}
                  onClick={() => handleServiceSelect(srv.id)}
                  style={{
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-lg)',
                    border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border)',
                    backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--surface)',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                    boxShadow: isSelected ? '0 4px 14px var(--primary-glow)' : 'var(--shadow-xs)'
                  }}
                  className="health-card"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        backgroundColor: isSelected ? 'var(--primary)' : 'var(--surface-subtle)',
                        color: isSelected ? '#ffffff' : 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Activity size={18} />
                    </div>
                    {isSelected && <CheckCircle2 size={20} style={{ color: 'var(--primary)' }} />}
                  </div>

                  <h4 style={{ fontWeight: 800, fontSize: '0.9375rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {srv.name}
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '0.75rem' }}>
                    {srv.description}
                  </p>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--primary)', fontWeight: 600 }}>
                    📍 {srv.location}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <Button variant="primary" onClick={() => setCurrentStep(2)} icon={ArrowRight}>
              Continue to Specialist Selection
            </Button>
          </div>
        </Card>
      )}

      {/* Step 2: Choose Specialist */}
      {currentStep === 2 && (
        <Card
          title={`Step 2: Choose Specialist for ${activeService.name}`}
          subtitle="Select physician or psychologist based on credentials and reviews"
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginTop: '1rem' }}>
            {filteredDoctors.map((doc) => (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                isSelected={selectedDoctor?.id === doc.id}
                onSelect={(d) => setSelectedDoctor(d)}
              />
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
            <Button variant="outline" onClick={() => setCurrentStep(1)} icon={ArrowLeft}>
              Back to Services
            </Button>
            <Button
              variant="primary"
              disabled={!selectedDoctor}
              onClick={() => setCurrentStep(3)}
              icon={ArrowRight}
            >
              Choose Time Slot
            </Button>
          </div>
        </Card>
      )}

      {/* Step 3: Choose Time */}
      {currentStep === 3 && (
        <Card
          title={`Step 3: Choose Consultation Time with ${selectedDoctor?.name}`}
          subtitle="Select available morning or afternoon appointment chips"
        >
          <div className="grid-2" style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Consultation Date</label>
              <input
                type="date"
                className="form-input"
                value={selectedDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedTimeSlot('');
                }}
                required
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Clinic Days: {selectedDoctor?.availableDays?.join(', ')}
              </span>
            </div>

            {/* Chips for Time Slots */}
            <div>
              <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>
                Select Available Time Slot
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))', gap: '0.625rem' }}>
                {(selectedDoctor?.timeSlots || ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM']).map((slot) => {
                  const isSlotSelected = selectedTimeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      style={{
                        padding: '0.75rem 0.5rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSlotSelected ? '2px solid var(--primary)' : '1px solid var(--border)',
                        backgroundColor: isSlotSelected ? 'var(--primary)' : 'var(--surface)',
                        color: isSlotSelected ? '#ffffff' : 'var(--text-primary)',
                        fontWeight: 700,
                        fontSize: '0.8125rem',
                        boxShadow: isSlotSelected ? '0 2px 8px var(--primary-glow)' : 'none',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
            <Button variant="outline" onClick={() => setCurrentStep(2)} icon={ArrowLeft}>
              Back to Specialist
            </Button>
            <Button
              variant="primary"
              disabled={!selectedTimeSlot}
              onClick={() => setCurrentStep(4)}
              icon={ArrowRight}
            >
              Proceed to Confirmation
            </Button>
          </div>
        </Card>
      )}

      {/* Step 4: Confirm */}
      {currentStep === 4 && (
        <Card title="Step 4: Review & Confirm Booking" subtitle="Provide visit details for attending clinical staff">
          <form onSubmit={handleBookingSubmit}>
            <div className="form-group">
              <label className="form-label">Consultation Format *</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setAppointmentType('In-person')}
                  style={{
                    padding: '1.125rem',
                    borderRadius: 'var(--radius-lg)',
                    border: appointmentType === 'In-person' ? '2px solid var(--primary)' : '1px solid var(--border)',
                    backgroundColor: appointmentType === 'In-person' ? 'var(--primary-light)' : 'var(--surface)',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
                    <MapPin size={18} style={{ color: 'var(--primary)' }} /> In-Person Clinic Visit
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {selectedDoctor?.room || activeService.location}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setAppointmentType('Online consultation')}
                  style={{
                    padding: '1.125rem',
                    borderRadius: 'var(--radius-lg)',
                    border: appointmentType === 'Online consultation' ? '2px solid var(--primary)' : '1px solid var(--border)',
                    backgroundColor: appointmentType === 'Online consultation' ? 'var(--primary-light)' : 'var(--surface)',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
                    <Video size={18} style={{ color: 'var(--accent)' }} /> Private Telehealth Video
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Secure HD video consultation via university portal
                  </p>
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Reason for Visit *</label>
              <input
                type="text"
                className="form-input"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Migraine headache evaluation, medication review, annual checkup"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Symptoms & Background Notes (Optional)</label>
              <textarea
                className="form-textarea"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="How long have symptoms lasted? Any current medications or fever?"
              />
            </div>

            {/* Summary Review Receipt */}
            <div
              style={{
                backgroundColor: 'var(--surface-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                border: '1px solid var(--border)',
                marginBottom: '1.5rem'
              }}
            >
              <h5 style={{ fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Booking Summary:
              </h5>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                <div><strong>Service:</strong> {activeService.name}</div>
                <div><strong>Attending Doctor:</strong> {selectedDoctor?.name}</div>
                <div><strong>Date & Slot:</strong> {selectedDate} at {selectedTimeSlot}</div>
                <div><strong>Type:</strong> {appointmentType}</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button variant="outline" onClick={() => setCurrentStep(3)} icon={ArrowLeft}>
                Back to Time Slot
              </Button>
              <Button type="submit" variant="primary" size="lg" icon={CalendarCheck}>
                Confirm & Book Appointment
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Confirmation Screen / Receipt Modal */}
      <Modal
        isOpen={showConfirmation}
        onClose={() => {
          setShowConfirmation(false);
          navigate('/student/appointments');
        }}
        title="Appointment Confirmed"
        subtitle="Your appointment has been registered in the campus healthcare registry"
        footer={
          <div style={{ display: 'flex', gap: '0.75rem', width: '100%', justifyContent: 'flex-end' }}>
            <Button variant="outline" icon={Download} onClick={handleDownloadCalendar}>
              Add to Calendar (.ics)
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setShowConfirmation(false);
                navigate('/student/appointments');
              }}
            >
              View My Appointments
            </Button>
          </div>
        }
      >
        <div style={{ textAlign: 'center', padding: '1rem 0' }}>
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: 'var(--success-light)',
              color: 'var(--success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto'
            }}
          >
            <CheckCircle2 size={34} />
          </div>

          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
            Booking Confirmed
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            Reference Record ID: <strong>{bookedAppointment?.id}</strong>
          </p>

          <div
            style={{
              backgroundColor: 'var(--surface-subtle)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.625rem',
              fontSize: '0.875rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Specialist:</span>
              <strong>{bookedAppointment?.doctorName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Clinic Service:</span>
              <strong>{bookedAppointment?.serviceName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Date & Slot:</span>
              <strong>{bookedAppointment?.date} at {bookedAppointment?.time}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Clinic Location:</span>
              <strong>{bookedAppointment?.location}</strong>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
