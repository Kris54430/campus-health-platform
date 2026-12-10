import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Stethoscope,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Activity,
  ShieldAlert,
  Settings,
  ArrowRight,
  Sparkles,
  Zap,
  BarChart3,
  PieChart
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { getStoredStudents } from '../../utils/localStorage';
import { StatCard } from '../../components/common/StatCard';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { DailyAppointmentsChart } from '../../components/charts/DailyAppointmentsChart';
import { ServiceDistributionChart, SeverityDistributionChart } from '../../components/charts/ServiceDistributionChart';

export const AdminDashboard = () => {
  const { appointments, emergencies, doctors } = useAppData();
  const students = getStoredStudents();

  const [dateRange, setDateRange] = useState('Current Term (Fall 2026)');

  const totalStudents = students.length || 18450;
  const totalStaff = doctors.length || 8;
  const totalAppointments = appointments.length;
  const activeEmergencies = emergencies.filter((e) => e.status !== 'Resolved').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Sparkles size={13} /> Executive Health Intelligence
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', marginTop: '2px' }}>
            Campus Health Intelligence & Analytics
          </h1>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
            Real-time higher education medical operations, capacity distribution, and emergency logs.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <select
            className="form-select"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            style={{ width: 'auto', fontSize: '0.8125rem' }}
          >
            <option value="Current Term (Fall 2026)">Current Term (Fall 2026)</option>
            <option value="Past 30 Days">Past 30 Days</option>
            <option value="Past Academic Year">Past Academic Year</option>
          </select>

          <Link to="/admin/reports">
            <Button variant="outline">Export Reports</Button>
          </Link>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid-4">
        <StatCard
          title="Total Enrolled Students"
          value={totalStudents}
          icon={Users}
          color="blue"
          trend={+4.8}
        />
        <StatCard
          title="Healthcare Appointments"
          value={totalAppointments}
          icon={Calendar}
          color="purple"
          trend={+14}
        />
        <StatCard
          title="Active Medical Staff"
          value={totalStaff}
          icon={Stethoscope}
          color="teal"
        />
        <StatCard
          title="Active Emergencies"
          value={activeEmergencies}
          icon={AlertTriangle}
          color="red"
        />
      </div>

      {/* Campus Health Intelligence Insights Banner */}
      <div
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.5rem',
          boxShadow: 'var(--shadow-xs)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '6px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={16} />
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Campus Health Intelligence Insights
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendingUp size={14} /> +14% Volume
            </div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
              Appointments increased 14% this month
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.4 }}>
              Midterm exam schedules stimulated high booking demand in psychological and primary care.
            </p>
          </div>

          <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#8b5cf6', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Activity size={14} /> 92% Peak Load
            </div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
              Mental health counseling has highest utilization
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.4 }}>
              Wellness Pavilion counseling staff are operating at optimal patient capacity.
            </p>
          </div>

          <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={14} /> -32s Arrival
            </div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
              Average response time improved to 3.8m
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.4 }}>
              Campus electric rapid carts deployed in Student Union reduced North Quad transit times.
            </p>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
        <div style={{ gridColumn: 'span 7' }} className="col-12-lg">
          <Card
            title="Daily Appointment Volume"
            subtitle="Patient throughput velocity over the past 7 days"
          >
            <DailyAppointmentsChart />
          </Card>
        </div>

        <div style={{ gridColumn: 'span 5' }} className="col-12-lg">
          <Card
            title="Clinic Service Distribution"
            subtitle="Patient breakdown by specialized clinic"
          >
            <ServiceDistributionChart />
          </Card>
        </div>

        <div style={{ gridColumn: 'span 6' }} className="col-12-lg">
          <Card
            title="Emergency Incident Severity"
            subtitle="Campus safety triage classification"
          >
            <SeverityDistributionChart emergencies={emergencies} />
          </Card>
        </div>

        <div style={{ gridColumn: 'span 6' }} className="col-12-lg">
          <Card
            title="Staff Utilization & Clinic Capacity"
            subtitle="Facility operational thresholds"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '0.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Clinic Block A (Primary Care)</span>
                  <strong style={{ color: 'var(--primary)' }}>84% Capacity</strong>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-subtle)', borderRadius: '4px' }}>
                  <div style={{ width: '84%', height: '100%', backgroundColor: 'var(--primary)', borderRadius: '4px' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Wellness Pavilion (Counseling)</span>
                  <strong style={{ color: '#8b5cf6' }}>92% Peak Load</strong>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-subtle)', borderRadius: '4px' }}>
                  <div style={{ width: '92%', height: '100%', backgroundColor: '#8b5cf6', borderRadius: '4px' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Athletic Center (Rehab)</span>
                  <strong style={{ color: 'var(--warning)' }}>68% Available</strong>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-subtle)', borderRadius: '4px' }}>
                  <div style={{ width: '68%', height: '100%', backgroundColor: 'var(--warning)', borderRadius: '4px' }} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
