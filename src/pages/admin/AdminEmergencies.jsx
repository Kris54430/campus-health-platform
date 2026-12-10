import React, { useState } from 'react';
import { AlertTriangle, Search, MapPin, Shield, Download, Eye } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { EmergencyTimeline } from '../../components/emergency/EmergencyTimeline';

export const AdminEmergencies = () => {
  const { emergencies } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIncident, setSelectedIncident] = useState(null);

  const filtered = emergencies.filter((e) => {
    return (
      e.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.emergencyType.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Emergency Incident Audit Log
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Campus security records, response dispatch times, and incident resolution notes.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          icon={Download}
          onClick={() => alert('Emergency audit records exported.')}
        >
          Export Safety Log
        </Button>
      </div>

      <div style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '1rem', boxShadow: 'var(--shadow-xs)' }}>
        <div style={{ position: 'relative', maxWidth: '380px' }}>
          <input
            type="text"
            className="form-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search emergency audits..."
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Incident ID</th>
              <th>Victim / Caller</th>
              <th>Location & Zone</th>
              <th>Emergency Type</th>
              <th>Severity</th>
              <th>Assigned Unit</th>
              <th>Reported</th>
              <th>Status</th>
              <th>Audit Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((e) => (
              <tr key={e.id}>
                <td style={{ fontWeight: 800, color: 'var(--danger)' }}>{e.id}</td>
                <td>
                  <strong style={{ color: 'var(--text-primary)' }}>{e.studentName}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{e.studentId} • {e.phone}</div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    <MapPin size={14} style={{ color: 'var(--danger)' }} /> {e.location}
                  </div>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>Zone: {e.zone}</div>
                </td>
                <td style={{ color: 'var(--text-secondary)' }}>{e.emergencyType}</td>
                <td><StatusBadge status={e.severity} /></td>
                <td style={{ color: 'var(--accent)', fontWeight: 600 }}>{e.assignedTeam}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{new Date(e.reportedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                <td><StatusBadge status={e.status} /></td>
                <td>
                  <Button size="sm" variant="outline" onClick={() => setSelectedIncident(e)} icon={Eye}>
                    Audit
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Audit Modal */}
      <Modal
        isOpen={!!selectedIncident}
        onClose={() => setSelectedIncident(null)}
        title={`Safety Audit File: ${selectedIncident?.id}`}
        subtitle={`${selectedIncident?.emergencyType} • ${selectedIncident?.severity}`}
        size="lg"
      >
        {selectedIncident && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem' }}>
            <div style={{ backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border)', padding: '1rem', borderRadius: '8px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
              <div><strong style={{ color: 'var(--text-muted)' }}>Student:</strong> <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{selectedIncident.studentName}</span></div>
              <div><strong style={{ color: 'var(--text-muted)' }}>Contact:</strong> <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{selectedIncident.phone}</span></div>
              <div><strong style={{ color: 'var(--text-muted)' }}>Campus Zone:</strong> <span style={{ color: 'var(--text-secondary)' }}>{selectedIncident.zone}</span></div>
              <div><strong style={{ color: 'var(--text-muted)' }}>Assigned Team:</strong> <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{selectedIncident.assignedTeam}</span></div>
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>Reported Situation:</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>{selectedIncident.description}</p>
            </div>
            {selectedIncident.notes && (
              <div style={{ backgroundColor: 'var(--primary-light)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: '8px' }}>
                <strong style={{ color: 'var(--primary)' }}>Coordinator Notes:</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>{selectedIncident.notes}</p>
              </div>
            )}
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>Dispatch Chronology:</strong>
              <div style={{ marginTop: '0.5rem' }}>
                <EmergencyTimeline timeline={selectedIncident.timeline || []} />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
