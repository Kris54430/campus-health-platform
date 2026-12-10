import React, { useState } from 'react';
import {
  AlertTriangle,
  MapPin,
  Compass,
  Phone,
  Clock,
  Shield,
  CheckCircle2,
  Radio,
  Send,
  ArrowRight,
  Info,
  ShieldAlert,
  Zap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmergencyTimeline } from '../../components/emergency/EmergencyTimeline';
import { CampusMapVisual } from '../../components/emergency/CampusMapVisual';
import { Modal } from '../../components/common/Modal';

export const Emergency = () => {
  const { currentUser } = useAuth();
  const { emergencies, requestEmergency, locations, responseTeams } = useAppData();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeEmergency, setActiveEmergency] = useState(null);

  // Form states
  const [studentName, setStudentName] = useState(currentUser?.name || 'Alex Rivera');
  const [studentId, setStudentId] = useState(currentUser?.studentId || 'STU-2024-8841');
  const [phone, setPhone] = useState(currentUser?.phone || '+1 (555) 234-5678');
  const [selectedLocation, setSelectedLocation] = useState(locations[0].name);
  const [selectedZone, setSelectedZone] = useState(locations[0].zone);
  const [isLocating, setIsLocating] = useState(false);
  const [emergencyType, setEmergencyType] = useState('Medical Emergency');
  const [severity, setSeverity] = useState('Critical');
  const [description, setDescription] = useState('');

  // Find active or recent incident
  const userEmergencies = emergencies.filter(
    (e) => e.studentName === currentUser?.name || e.studentId === currentUser?.studentId
  );
  const currentActiveIncident = activeEmergency || userEmergencies.find((e) => e.status !== 'Resolved') || emergencies[0];

  const handleSimulateLocation = () => {
    setIsLocating(true);
    setTimeout(() => {
      const randomLoc = locations[Math.floor(Math.random() * locations.length)];
      setSelectedLocation(randomLoc.name);
      setSelectedZone(randomLoc.zone);
      setIsLocating(false);
    }, 500);
  };

  const handleEmergencySubmit = (e) => {
    e.preventDefault();

    const created = requestEmergency({
      studentName,
      studentId,
      phone,
      location: selectedLocation,
      zone: selectedZone,
      emergencyType,
      severity,
      description: description || `Immediate ${emergencyType} dispatch reported by ${studentName}.`
    });

    setActiveEmergency(created);
    setIsFormOpen(false);
  };

  const availableTeamsCount = responseTeams.filter((t) => t.status === 'Available').length;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Prominent Legal Safety Notice */}
      <div
        style={{
          backgroundColor: 'var(--danger-light)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: 'var(--radius-lg)',
          padding: '1rem 1.25rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '12px'
        }}
      >
        <AlertTriangle size={22} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: '2px' }} />
        <div style={{ fontSize: '0.8125rem', color: 'var(--danger-dark)', lineHeight: 1.5 }}>
          <strong>Important Emergency Notice:</strong> For acute life-threatening situations, dial 911 immediately. This platform is a university campus coordination and internal triage system. Never delay contacting local 911 services.
        </div>
      </div>

      {/* Large Central SOS Button & Campus Status */}
      <div
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          padding: '3.5rem 2rem',
          textAlign: 'center',
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          position: 'relative'
        }}
      >
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--danger)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Campus Emergency Coordination
          </span>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginTop: '4px' }}>
            Immediate Triage & Response Dispatch
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0.5rem auto 0 auto', fontSize: '0.9375rem' }}>
            Tap the dispatch trigger below to signal all on-duty campus paramedics and crisis coordinators.
          </p>
        </div>

        {/* Pulsing Emergency SOS Button */}
        <button
          type="button"
          onClick={() => setIsFormOpen(true)}
          style={{
            padding: '1.25rem 2.75rem',
            backgroundColor: 'var(--danger)',
            color: '#ffffff',
            fontSize: '1.25rem',
            fontWeight: 900,
            borderRadius: 'var(--radius-xl)',
            border: '2px solid rgba(255, 255, 255, 0.4)',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            letterSpacing: '0.02em',
            boxShadow: '0 8px 30px rgba(239, 68, 68, 0.45)'
          }}
          className="animate-emergency-pulse"
        >
          <AlertTriangle size={26} />
          REQUEST EMERGENCY HELP
        </button>

        {/* Live Operational Readouts */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
            width: '100%',
            maxWidth: '680px',
            backgroundColor: 'var(--surface-subtle)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            padding: '1rem',
            textAlign: 'center',
            marginTop: '0.5rem'
          }}
        >
          <div>
            <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Campus Status
            </span>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: '#10b981', marginTop: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              Active Monitoring
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Teams Available
            </span>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
              {availableTeamsCount} / {responseTeams.length} Ready
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Avg Response Time
            </span>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary)', marginTop: '2px' }}>
              3.8 minutes
            </div>
          </div>
        </div>
      </div>

      {/* Live Tracking Interface with Simulated Campus Map */}
      {currentActiveIncident && (
        <div className="health-card" style={{ border: '2px solid rgba(2, 132, 199, 0.35)', backgroundColor: 'var(--surface)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.04em' }}>
                  ACTIVE DISPATCH CASE: {currentActiveIncident.id}
                </span>
                <StatusBadge status={currentActiveIncident.severity} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
                {currentActiveIncident.emergencyType}
              </h3>
            </div>
            <StatusBadge status={currentActiveIncident.status} />
          </div>

          {/* Key Incident Metadata */}
          <div
            style={{
              backgroundColor: 'var(--surface-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '1.25rem',
              fontSize: '0.8125rem'
            }}
          >
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase' }}>Campus Location</span>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                <MapPin size={14} style={{ color: 'var(--danger)' }} /> {currentActiveIncident.location}
              </div>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase' }}>Response Team</span>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                <Shield size={14} style={{ color: 'var(--accent)' }} /> {currentActiveIncident.assignedTeam || 'Triage Assigning...'}
              </div>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase' }}>Estimated Arrival</span>
              <div style={{ fontWeight: 800, color: currentActiveIncident.status === 'Resolved' ? 'var(--success)' : 'var(--warning)', fontSize: '1rem', marginTop: '2px' }}>
                {currentActiveIncident.estimatedResponseTime || '3-5 mins'}
              </div>
            </div>
          </div>

          {/* Simulated Campus Radar Map */}
          <CampusMapVisual
            incidentLocation={currentActiveIncident.location}
            teamName={currentActiveIncident.assignedTeam || 'Paramedic Unit Alpha'}
            status={currentActiveIncident.status}
          />

          {/* 5-Step Live Timeline */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.25rem', marginTop: '1.25rem' }}>
            <h4 style={{ fontSize: '0.9375rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.875rem' }}>
              Incident Response Chronology
            </h4>
            <EmergencyTimeline timeline={currentActiveIncident.timeline || []} />
          </div>
        </div>
      )}

      {/* Emergency Form Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Trigger Campus Emergency Dispatch"
        subtitle="Provide immediate incident details for rapid triage response"
        size="lg"
      >
        <form onSubmit={handleEmergencySubmit}>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Caller Name *</label>
              <input
                type="text"
                className="form-input"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Student ID *</label>
              <input
                type="text"
                className="form-input"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Contact Phone *</label>
              <input
                type="tel"
                className="form-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Emergency Category *</label>
              <select
                className="form-select"
                value={emergencyType}
                onChange={(e) => setEmergencyType(e.target.value)}
                required
              >
                <option value="Medical Emergency">Medical Emergency</option>
                <option value="Accident/Injury">Accident / Injury</option>
                <option value="Mental Health Crisis">Mental Health Crisis</option>
                <option value="Fire">Fire</option>
                <option value="Security Emergency">Security Emergency</option>
                <option value="Other">Other Emergency</option>
              </select>
            </div>
          </div>

          {/* Location with Share Campus Location */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Campus Landmark / Location *</label>
              <button
                type="button"
                onClick={handleSimulateLocation}
                disabled={isLocating}
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Compass size={14} />
                {isLocating ? 'Detecting Campus GPS...' : 'Share Campus Location (Simulated GPS)'}
              </button>
            </div>
            <select
              className="form-select"
              value={selectedLocation}
              onChange={(e) => {
                setSelectedLocation(e.target.value);
                const loc = locations.find((l) => l.name === e.target.value);
                if (loc) setSelectedZone(loc.zone);
              }}
              required
            >
              {locations.map((loc) => (
                <option key={loc.name} value={loc.name}>
                  {loc.name} ({loc.zone})
                </option>
              ))}
            </select>
          </div>

          {/* Severity */}
          <div className="form-group">
            <label className="form-label">Incident Severity *</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
              {[
                { val: 'Critical', color: 'var(--danger)', text: 'Critical' },
                { val: 'High', color: 'var(--warning)', text: 'High' },
                { val: 'Medium', color: 'var(--primary)', text: 'Medium' },
                { val: 'Low', color: 'var(--text-muted)', text: 'Low' }
              ].map((s) => (
                <button
                  key={s.val}
                  type="button"
                  onClick={() => setSeverity(s.val)}
                  style={{
                    padding: '8px',
                    borderRadius: 'var(--radius-md)',
                    border: severity === s.val ? `2px solid ${s.color}` : '1px solid var(--border)',
                    backgroundColor: severity === s.val ? 'var(--surface-subtle)' : 'var(--surface)',
                    color: severity === s.val ? s.color : 'var(--text-secondary)',
                    fontWeight: 700,
                    fontSize: '0.8125rem'
                  }}
                >
                  {s.text}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Situation Description & Hazards</label>
            <textarea
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="State victim count, injuries, consciousness, or active environmental hazards..."
              required
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" type="button" onClick={() => setIsFormOpen(false)}>
              Cancel
            </Button>
            <Button variant="emergency" type="submit" icon={Send}>
              Authorize Dispatch Alert
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
