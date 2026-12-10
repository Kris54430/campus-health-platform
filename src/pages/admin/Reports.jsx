import React from 'react';
import { FileText, Download, Printer, TrendingUp, Award, Calendar, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { DailyAppointmentsChart } from '../../components/charts/DailyAppointmentsChart';
import { ServiceDistributionChart, SeverityDistributionChart } from '../../components/charts/ServiceDistributionChart';
import { useAppData } from '../../context/AppDataContext';

export const Reports = () => {
  const { emergencies } = useAppData();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Quarterly University Health Analytics & Reports
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Comprehensive healthcare delivery statistics, mental health utilization, and emergency dispatch audits.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="outline" size="sm" onClick={() => window.print()} icon={Printer}>
            Print Report
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => alert('Official Q3 Campus Health Report generated (PDF).')}
            icon={Download}
          >
            Export Comprehensive PDF
          </Button>
        </div>
      </div>

      <div className="grid-2">
        <Card title="Appointment Velocity Trends" subtitle="Daily patient volume pattern analysis">
          <DailyAppointmentsChart />
        </Card>

        <Card title="Service Line Utilization" subtitle="Percentage of demand across campus clinics">
          <ServiceDistributionChart />
        </Card>
      </div>

      <Card title="Campus Emergency Triage Distribution" subtitle="Risk classification of all distress reports">
        <SeverityDistributionChart emergencies={emergencies} />
      </Card>

      {/* Executive Summary Card */}
      <Card title="Executive Medical Director Summary" icon={Award}>
        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          <p style={{ marginBottom: '0.75rem' }}>
            During the Fall 2026 academic term, Campus Health Services recorded an average emergency response arrival time of <strong style={{ color: 'var(--text-primary)' }}>3.8 minutes</strong> across all campus quads, well within the target threshold of 5 minutes.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Mental Health Counseling saw a <strong style={{ color: 'var(--text-primary)' }}>24% rise in utilization</strong> leading into midterm examinations, primarily supported by peer crisis response units and online telehealth options. Preventative annual influenza vaccinations exceeded the university target with over <strong style={{ color: 'var(--text-primary)' }}>3,400 students immunized</strong>.
          </p>
          <p style={{ fontWeight: 600, color: 'var(--primary)' }}>
            Prepared by: Dean Eleanor Hayes, MD, MPH — Director of University Health & Safety.
          </p>
        </div>
      </Card>
    </div>
  );
};
