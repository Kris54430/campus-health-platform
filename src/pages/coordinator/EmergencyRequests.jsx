import React, { useState } from 'react';
import { Search, Filter, AlertTriangle, MapPin, Clock, Shield, Send, CheckCircle2, Eye } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { EmergencyTimeline } from '../../components/emergency/EmergencyTimeline';

export const EmergencyRequests = () => {
  const { emergencies, responseTeams, assignEmergencyTeam, updateEmergencyStatus } = useAppData();

  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [resolveModalOpen, setResolveModalOpen] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState('');

  const filtered = emergencies.filter((e) => {
    const matchesSev = severityFilter === 'All' || e.severity === severityFilter;
    const matchesStatus = statusFilter === 'All' || e.status === statusFilter;
    const matchesSearch =
      e.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.emergencyType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSev && matchesStatus && matchesSearch;
  });

  const handleOpenAssign = (inc) => {
    setSelectedIncident(inc);
    setSelectedTeamId(responseTeams[0]?.id || '');
    setAssignModalOpen(true);
  };

  const handleConfirmAssign = (e) => {
    e.preventDefault();
    const team = responseTeams.find((t) => t.id === selectedTeamId);
    if (selectedIncident && team) {
      assignEmergencyTeam(selectedIncident.id, team.id, team.name);
      setAssignModalOpen(false);
    }
  };

  const handleOpenResolve = (inc) => {
    setSelectedIncident(inc);
    setResolutionNotes('');
    setResolveModalOpen(true);
  };

  const handleConfirmResolve = (e) => {
    e.preventDefault();
    if (selectedIncident) {
      updateEmergencyStatus(selectedIncident.id, 'Resolved', resolutionNotes || 'Handled by emergency response team.');
      setResolveModalOpen(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Emergency Dispatch Master Log
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
          Real-time triage ledger of all campus distress calls, active response units, and historical incident resolutions.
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
            placeholder="Search by ID, caller student, location, or crisis type..."
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
        </div>

        {/* Severity filter */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['All', 'Critical', 'High', 'Medium', 'Low'].map((sev) => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                backgroundColor: severityFilter === sev ? 'var(--danger-light)' : 'var(--surface-subtle)',
                color: severityFilter === sev ? 'var(--danger)' : 'var(--text-secondary)',
                border: '1px solid var(--border)'
              }}
            >
              {sev}
            </button>
          ))}
        </div>

        {/* Status filter */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['All', 'Critical', 'Responding', 'Assigned', 'Resolved'].map((st) => (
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
                border: '1px solid var(--border)'
              }}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Incident Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Location</th>
              <th>Type</th>
              <th>Severity</th>
              <th>Time</th>
              <th>Status</th>
              <th>Team</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inc) => (
              <tr key={inc.id}>
                <td style={{ fontWeight: 800, color: 'var(--danger)' }}>{inc.id}</td>
                <td>
                  <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{inc.studentName}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{inc.phone}</div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    <MapPin size={14} style={{ color: 'var(--danger)' }} /> {inc.location}
                  </div>
                </td>
                <td style={{ color: 'var(--text-secondary)' }}>{inc.emergencyType}</td>
                <td><StatusBadge status={inc.severity} /></td>
                <td style={{ color: 'var(--text-secondary)' }}>
                  {new Date(inc.reportedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </td>
                <td><StatusBadge status={inc.status} /></td>
                <td>
                  <span style={{ fontWeight: 600, color: inc.assignedTeam === 'Pending Dispatch' ? 'var(--danger)' : 'var(--accent)' }}>
                    {inc.assignedTeam}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedIncident(inc);
                        setDetailsModalOpen(true);
                      }}
                    >
                      Track
                    </Button>
                    {inc.status !== 'Resolved' && (
                      <>
                        <Button size="sm" variant="primary" onClick={() => handleOpenAssign(inc)}>
                          Dispatch
                        </Button>
                        <Button size="sm" variant="secondary" onClick={() => handleOpenResolve(inc)}>
                          Resolve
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

      {/* Assign Modal */}
      <Modal
        isOpen={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        title="Deploy Emergency Response Team"
        subtitle={`Incident: ${selectedIncident?.id}`}
      >
        <form onSubmit={handleConfirmAssign}>
          <div className="form-group">
            <label className="form-label">Available Response Team</label>
            <select
              className="form-select"
              value={selectedTeamId}
              onChange={(e) => setSelectedTeamId(e.target.value)}
              required
            >
              {responseTeams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name} ({team.type}) — {team.currentZone}
                </option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <Button variant="outline" type="button" onClick={() => setAssignModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Confirm Dispatch
            </Button>
          </div>
        </form>
      </Modal>

      {/* Resolve Modal */}
      <Modal
        isOpen={resolveModalOpen}
        onClose={() => setResolveModalOpen(false)}
        title="Close & Resolve Emergency Incident"
        subtitle={`Incident ${selectedIncident?.id}`}
      >
        <form onSubmit={handleConfirmResolve}>
          <div className="form-group">
            <label className="form-label">Incident Resolution Notes</label>
            <textarea
              className="form-textarea"
              value={resolutionNotes}
              onChange={(e) => setResolutionNotes(e.target.value)}
              placeholder="Summary of medical care provided and student outcome..."
              required
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <Button variant="outline" type="button" onClick={() => setResolveModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="secondary" type="submit">
              Resolve Incident
            </Button>
          </div>
        </form>
      </Modal>

      {/* Details Modal */}
      <Modal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        title={`Incident Details: ${selectedIncident?.id}`}
        subtitle={selectedIncident?.location}
        size="lg"
      >
        {selectedIncident && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ backgroundColor: 'var(--surface-subtle)', padding: '1rem', borderRadius: '8px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.8125rem' }}>
              <div><strong style={{ color: 'var(--text-muted)' }}>Caller:</strong> <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{selectedIncident.studentName} ({selectedIncident.phone})</span></div>
              <div><strong style={{ color: 'var(--text-muted)' }}>Category:</strong> <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{selectedIncident.emergencyType}</span></div>
              <div><strong style={{ color: 'var(--text-muted)' }}>Severity:</strong> <StatusBadge status={selectedIncident.severity} /></div>
              <div><strong style={{ color: 'var(--text-muted)' }}>Status:</strong> <StatusBadge status={selectedIncident.status} /></div>
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>Description:</strong>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '4px' }}>{selectedIncident.description}</p>
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>Dispatch Timeline:</strong>
              <div style={{ marginTop: '0.75rem' }}>
                <EmergencyTimeline timeline={selectedIncident.timeline || []} />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
