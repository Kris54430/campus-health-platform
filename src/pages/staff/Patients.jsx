import React, { useState } from 'react';
import { Users, Search, Heart, Shield, Calendar, Eye, Phone, Mail } from 'lucide-react';
import { getStoredStudents } from '../../utils/localStorage';
import { useAppData } from '../../context/AppDataContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';

export const Patients = () => {
  const students = getStoredStudents();
  const { appointments } = useAppData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);

  const filtered = students.filter((stu) => {
    return (
      stu.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stu.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stu.department.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Calculate patient's appointments
  const getPatientAppointments = (studentId, email) => {
    return appointments.filter((a) => a.studentId === studentId || a.studentEmail === email);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Campus Patient Records Roster
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
          Registered student health profiles, documented medical allergies, and consultation visit records.
        </p>
      </div>

      {/* Search */}
      <div
        style={{
          backgroundColor: 'var(--surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          padding: '1rem',
          display: 'flex',
          gap: '1rem',
          boxShadow: 'var(--shadow-xs)'
        }}
      >
        <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
          <input
            type="text"
            className="form-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, ID, or department..."
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
        </div>
      </div>

      {/* Patient Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {filtered.map((patient) => {
          const patientAppts = getPatientAppointments(patient.studentId, patient.email);
          return (
            <div
              key={patient.id}
              className="health-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                  <img
                    src={patient.avatar}
                    alt={patient.name}
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--border)'
                    }}
                  />
                  <div>
                    <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {patient.name}
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}>
                      {patient.studentId}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {patient.department} • {patient.year}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border)',
                    padding: '0.75rem',
                    fontSize: '0.8125rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    marginBottom: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Blood Group:</span>
                    <strong style={{ color: 'var(--text-primary)' }}>{patient.bloodGroup || 'O+'}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Allergies:</span>
                    <strong style={{ color: patient.allergies !== 'None' ? 'var(--danger)' : 'var(--success)' }}>
                      {patient.allergies || 'None recorded'}
                    </strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Campus Visits:</span>
                    <strong style={{ color: 'var(--primary)' }}>{patientAppts.length} appointments</strong>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedPatient(patient)}
                style={{ width: '100%' }}
                icon={Eye}
              >
                View Complete Health File
              </Button>
            </div>
          );
        })}
      </div>

      {/* Patient Health File Modal */}
      <Modal
        isOpen={!!selectedPatient}
        onClose={() => setSelectedPatient(null)}
        title="Student Health Record Dossier"
        subtitle={`Patient: ${selectedPatient?.name} (${selectedPatient?.studentId})`}
        size="lg"
        footer={
          <Button variant="outline" onClick={() => setSelectedPatient(null)}>
            Close Dossier
          </Button>
        }
      >
        {selectedPatient && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.875rem' }}>
            {/* Header info */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border)', padding: '1rem', borderRadius: '10px' }}>
              <img
                src={selectedPatient.avatar}
                alt={selectedPatient.name}
                style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <h4 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)' }}>{selectedPatient.name}</h4>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>
                  {selectedPatient.email} • {selectedPatient.phone}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '2px' }}>
                  {selectedPatient.department} • {selectedPatient.year}
                </div>
              </div>
            </div>

            {/* Medical Snapshot */}
            <div className="grid-3">
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Blood Group</span>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)' }}>{selectedPatient.bloodGroup || 'O+'}</div>
              </div>

              <div style={{ padding: '0.75rem', backgroundColor: 'var(--danger-light)', border: '1px solid var(--border)', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.6875rem', color: 'var(--danger)', textTransform: 'uppercase', fontWeight: 700 }}>Documented Allergies</span>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--danger)' }}>{selectedPatient.allergies || 'None'}</div>
              </div>

              <div style={{ padding: '0.75rem', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Chronic Issues</span>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>{selectedPatient.chronicConditions || 'None'}</div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div style={{ padding: '0.875rem', backgroundColor: 'var(--primary-light)', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <strong style={{ color: 'var(--primary)', display: 'block', marginBottom: '4px' }}>
                Designated Emergency Contact:
              </strong>
              <div style={{ color: 'var(--text-secondary)' }}>
                {selectedPatient.emergencyContact?.name || 'Elena Rivera'} ({selectedPatient.emergencyContact?.relationship || 'Mother'}) — Phone: {selectedPatient.emergencyContact?.phone || '+1 (555) 987-6543'}
              </div>
            </div>

            {/* Past Consultations */}
            <div>
              <h5 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Campus Consultation History ({getPatientAppointments(selectedPatient.studentId, selectedPatient.email).length})
              </h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '180px', overflowY: 'auto' }}>
                {getPatientAppointments(selectedPatient.studentId, selectedPatient.email).map((apt) => (
                  <div
                    key={apt.id}
                    style={{
                      padding: '0.625rem 0.875rem',
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--surface)',
                      borderRadius: '6px',
                      fontSize: '0.8125rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div>
                      <strong style={{ color: 'var(--text-primary)' }}>{apt.serviceName}</strong> • <span style={{ color: 'var(--text-secondary)' }}>{apt.doctorName}</span>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {apt.date} at {apt.time} — Reason: {apt.reason}
                      </div>
                      {apt.notes && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--success)', marginTop: '2px' }}>
                          Notes: {apt.notes}
                        </div>
                      )}
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)' }}>
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
