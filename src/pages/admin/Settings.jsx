import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, CheckCircle2, Shield, Phone, Clock, MapPin } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

export const Settings = () => {
  const { settings, setSettings } = useAppData();

  const [formData, setFormData] = useState({
    campusName: settings.campusName || 'Horizon State University Campus Health Center',
    clinicHours: settings.clinicHours || 'Mon - Fri: 8:00 AM - 6:00 PM | Sat: 9:00 AM - 2:00 PM',
    emergencyPhone: settings.emergencyPhone || '+1 (555) 911-CAMPUS',
    urgentCareLocation: settings.urgentCareLocation || 'Health Services Building A, North Central Campus',
    allowOnlineBooking: settings.allowOnlineBooking ?? true,
    maintenanceMode: settings.maintenanceMode ?? false
  });

  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Platform Configuration & System Settings
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
          Configure university operational clinic hours, campus safety dispatch contact, and access control.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Card title="Campus Clinic Operational Preferences" icon={SettingsIcon}>
            <div className="form-group">
              <label className="form-label">University / Clinic Entity Name</label>
              <input
                type="text"
                className="form-input"
                value={formData.campusName}
                onChange={(e) => setFormData({ ...formData, campusName: e.target.value })}
                required
              />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Clinic Operational Hours</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.clinicHours}
                  onChange={(e) => setFormData({ ...formData, clinicHours: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Emergency Safety Dispatch Hotline</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.emergencyPhone}
                  onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Central Urgent Care Facility Location</label>
              <input
                type="text"
                className="form-input"
                value={formData.urgentCareLocation}
                onChange={(e) => setFormData({ ...formData, urgentCareLocation: e.target.value })}
                required
              />
            </div>
          </Card>

          <Card title="System Control Toggles" icon={Shield}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', padding: '0.5rem 0' }}>
                <div>
                  <strong style={{ color: 'var(--text-primary)', display: 'block' }}>Allow Online Student Self-Scheduling</strong>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                    Permit registered students to select physicians and book appointments directly.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.allowOnlineBooking}
                  onChange={(e) => setFormData({ ...formData, allowOnlineBooking: e.target.checked })}
                  style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }}
                />
              </label>

              <div style={{ borderTop: '1px solid var(--border)' }} />

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', padding: '0.5rem 0' }}>
                <div>
                  <strong style={{ color: 'var(--danger)', display: 'block' }}>Maintenance Mode</strong>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                    Display maintenance notice to non-admin visitors during term maintenance.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.maintenanceMode}
                  onChange={(e) => setFormData({ ...formData, maintenanceMode: e.target.checked })}
                  style={{ width: '20px', height: '20px', accentColor: 'var(--danger)' }}
                />
              </label>
            </div>
          </Card>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', alignItems: 'center' }}>
            {saved && (
              <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', fontWeight: 600 }}>
                <CheckCircle2 size={16} /> Saved
              </span>
            )}
            <Button type="submit" variant="primary" size="lg" icon={Save}>
              Save Platform Settings
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};
