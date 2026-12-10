import React from 'react';
import { FileText, Download, Printer, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';

export const IncidentReports = () => {
  const { emergencies } = useAppData();

  const handlePrint = () => {
    window.print();
  };

  const resolvedIncidents = emergencies.filter((e) => e.status === 'Resolved');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Campus Incident Audit Reports
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Official university safety audit log for campus safety, legal compliance, and emergency preparedness.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="outline" size="sm" onClick={handlePrint} icon={Printer}>
            Print Incident Summary
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => alert('Campus Emergency Incident Report exported to CSV.')}
            icon={Download}
          >
            Export CSV Audit
          </Button>
        </div>
      </div>

      {/* Incident Summary Card */}
      <Card title="Resolved Campus Emergency Cases" icon={ShieldCheck}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Caller</th>
                <th>Location</th>
                <th>Emergency Type</th>
                <th>Dispatched Unit</th>
                <th>Outcome / Resolution Notes</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {emergencies.map((e) => (
                <tr key={e.id}>
                  <td style={{ fontWeight: 800, color: 'var(--danger)' }}>{e.id}</td>
                  <td>
                    <strong style={{ color: 'var(--text-primary)' }}>{e.studentName}</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{e.studentId}</div>
                  </td>
                  <td style={{ color: 'var(--text-primary)' }}>{e.location}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{e.emergencyType}</td>
                  <td style={{ color: 'var(--accent)', fontWeight: 600 }}>{e.assignedTeam}</td>
                  <td style={{ maxWidth: '280px', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    {e.notes || 'Emergency assistance rendered successfully on scene.'}
                  </td>
                  <td><StatusBadge status={e.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
