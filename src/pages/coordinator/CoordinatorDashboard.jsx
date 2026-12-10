import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Radio,
  Clock,
  Shield,
  CheckCircle2,
  Users,
  MapPin,
  FileText,
  Send,
  ArrowRight,
  Phone,
  Activity,
  Layers,
  Sparkles
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { StatCard } from '../../components/common/StatCard';
import { Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { EmergencyTimeline } from '../../components/emergency/EmergencyTimeline';
import { CampusMapVisual } from '../../components/emergency/CampusMapVisual';

export const CoordinatorDashboard = () => {
  const { emergencies, responseTeams, assignEmergencyTeam, updateEmergencyStatus } = useAppData();

  const [selectedIncident, setSelectedIncident] = useState(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState('');

  const [resolveModalOpen, setResolveModalOpen] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState('');

  // Metrics
  const activeEmergencies = emergencies.filter((e) => e.status !== 'Resolved');
  const criticalEmergencies = emergencies.filter((e) => e.severity === 'Critical' && e.status !== 'Resolved');
  const teamsResponding = responseTeams.filter((t) => t.status === 'Responding').length;

  // Primary active incident to display on the map
  const topActiveIncident = activeEmergencies[0] || emergencies[0];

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
      updateEmergencyStatus(selectedIncident.id, 'Resolved', resolutionNotes || 'Incident handled by campus safety.');
      setResolveModalOpen(false);
    }
  };

  const handleViewIncident = (inc) => {
    setSelectedIncident(inc);
    setDetailsModalOpen(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.75rem 2rem',
          color: '#ffffff',
          boxShadow: '0 10px 25px rgba(185, 28, 28, 0.25)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}
      >
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(255, 255, 255, 0.2)', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            <Radio size={14} /> Campus Dispatch & Safety Triage
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            Emergency Command Console
          </h1>
          <p style={{ fontSize: '0.875rem', opacity: 0.9, marginTop: '4px' }}>
            Central Triage Officer: <strong>Marcus Vance</strong> • Primary Channel: Tac-4 Central • Status: Operational
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/coordinator/teams">
            <Button variant="outline" style={{ backgroundColor: '#ffffff', color: '#991b1b', borderColor: '#ffffff', fontWeight: 700 }}>
              Response Units ({responseTeams.length})
            </Button>
          </Link>
          <Link to="/coordinator/emergencies">
            <Button variant="secondary" style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)', borderColor: 'rgba(255, 255, 255, 0.2)', color: '#ffffff' }}>
              Active Incidents ({activeEmergencies.length})
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid-4">
        <StatCard
          title="Total Active Emergencies"
          value={activeEmergencies.length}
          icon={AlertTriangle}
          color="red"
          change={activeEmergencies.length > 0 ? "Requires active triage" : "All clear"}
          trend="neutral"
        />
        <StatCard
          title="Critical Severities"
          value={criticalEmergencies.length}
          icon={Clock}
          color="amber"
          change="Immediate priority"
          trend="down"
        />
        <StatCard
          title="Units Responding"
          value={teamsResponding}
          icon={Radio}
          color="teal"
          change={`${responseTeams.length} total units registered`}
          trend="up"
        />
        <StatCard
          title="Average Response Time"
          value="3.8 mins"
          icon={CheckCircle2}
          color="green"
          change="Target: Under 5 mins"
          trend="up"
        />
      </div>

      {/* Map & Live Radar Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        <div>
          <CampusMapVisual
            incidentLocation={topActiveIncident ? topActiveIncident.location : 'Campus Quad'}
            teamName={topActiveIncident?.assignedTeam || 'Patrol Unit Alpha'}
            status={topActiveIncident?.status || 'Active'}
          />
        </div>

        <Card
          title="Field Unit Readiness Radar"
          subtitle="Tactical status of university EMT, crisis counseling & campus safety units"
          action={
            <Link to="/coordinator/teams" style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}>
              Manage Units →
            </Link>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {responseTeams.map((team) => (
              <div
                key={team.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface-subtle)',
                  border: '1px solid var(--border)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                      {team.name}
                    </span>
                    <span style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      {team.type}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px', display: 'flex', gap: '12px' }}>
                    <span>Lead: <strong>{team.lead}</strong></span>
                    <span>Zone: <strong>{team.currentZone}</strong></span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <StatusBadge status={team.status} />
                  <a href={`tel:${team.contact}`} title="Direct radio link">
                    <Button size="sm" variant="outline" icon={Phone} style={{ padding: '4px 8px' }} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Live Emergency Requests Table */}
      <Card
        title="Live Incident Triage & Dispatch Table"
        subtitle="Manage student SOS signals, assign mobile rapid responders, and track on-scene status"
        action={
          <Link to="/coordinator/emergencies" style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}>
            View Full Incident Log ({emergencies.length}) →
          </Link>
        }
      >
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Student Caller</th>
                <th>Campus Location</th>
                <th>Emergency Type</th>
                <th>Severity</th>
                <th>Reported Time</th>
                <th>Status</th>
                <th>Assigned Unit</th>
                <th>Coordinator Actions</th>
              </tr>
            </thead>
            <tbody>
              {emergencies.map((inc) => (
                <tr key={inc.id}>
                  <td style={{ fontWeight: 800, color: 'var(--danger)' }}>{inc.id}</td>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{inc.studentName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{inc.studentId} • {inc.phone}</div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: 'var(--text-primary)' }}>
                      <MapPin size={14} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                      <span>{inc.location}</span>
                    </div>
                    <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>Zone: {inc.zone}</div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{inc.emergencyType}</span>
                  </td>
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
                      <Button size="sm" variant="outline" onClick={() => handleViewIncident(inc)}>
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
      </Card>

      {/* Assign Team Modal */}
      <Modal
        isOpen={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        title="Dispatch Response Unit"
        subtitle={`Incident ${selectedIncident?.id}: ${selectedIncident?.emergencyType} at ${selectedIncident?.location}`}
      >
        <form onSubmit={handleConfirmAssign}>
          <div className="form-group">
            <label className="form-label">Select Response Team</label>
            <select
              className="form-select"
              value={selectedTeamId}
              onChange={(e) => setSelectedTeamId(e.target.value)}
              required
            >
              {responseTeams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name} ({team.type}) — Status: {team.status} ({team.currentZone})
                </option>
              ))}
            </select>
          </div>

          <div style={{ backgroundColor: 'var(--success-light)', border: '1px solid var(--border)', padding: '0.875rem', borderRadius: '8px', fontSize: '0.8125rem', color: 'var(--success)', marginBottom: '1.25rem' }}>
            Assigning a response team updates the student incident tracker, calculates estimated travel time, and logs the dispatcher broadcast.
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="outline" type="button" onClick={() => setAssignModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" icon={Send}>
              Authorize Dispatch
            </Button>
          </div>
        </form>
      </Modal>

      {/* Resolve Incident Modal */}
      <Modal
        isOpen={resolveModalOpen}
        onClose={() => setResolveModalOpen(false)}
        title="Mark Incident Resolved"
        subtitle={`Incident: ${selectedIncident?.id}`}
      >
        <form onSubmit={handleConfirmResolve}>
          <div className="form-group">
            <label className="form-label">Incident Resolution Summary Notes *</label>
            <textarea
              className="form-textarea"
              value={resolutionNotes}
              onChange={(e) => setResolutionNotes(e.target.value)}
              placeholder="Detail medical care rendered, hospital transfer if any, or scene safety verification..."
              required
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <Button variant="outline" type="button" onClick={() => setResolveModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="secondary" type="submit" icon={CheckCircle2}>
              Mark as Resolved
            </Button>
          </div>
        </form>
      </Modal>

      {/* Incident Details & Timeline Modal */}
      <Modal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        title={`Incident Live Tracker: ${selectedIncident?.id}`}
        subtitle={`${selectedIncident?.emergencyType} • ${selectedIncident?.severity}`}
        size="lg"
        footer={
          <Button variant="outline" onClick={() => setDetailsModalOpen(false)}>
            Close
          </Button>
        }
      >
        {selectedIncident && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ backgroundColor: 'var(--surface-subtle)', padding: '1rem', borderRadius: '8px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.8125rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Caller Student:</span>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{selectedIncident.studentName} ({selectedIncident.studentId})</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Caller Phone:</span>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{selectedIncident.phone}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Exact Location:</span>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{selectedIncident.location}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Assigned Unit:</span>
                <strong style={{ display: 'block', color: 'var(--primary)' }}>{selectedIncident.assignedTeam}</strong>
              </div>
            </div>

            <div>
              <h5 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>Incident Description</h5>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {selectedIncident.description}
              </p>
            </div>

            <div>
              <h5 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>Dispatch Timeline</h5>
              <EmergencyTimeline timeline={selectedIncident.timeline || []} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
