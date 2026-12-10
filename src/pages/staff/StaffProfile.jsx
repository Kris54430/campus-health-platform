import React, { useState } from 'react';
import { Stethoscope, Award, MapPin, Calendar, Clock, Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

export const StaffProfile = () => {
  const { currentUser, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: currentUser?.name || 'Dr. Sarah Mitchell, MD',
    specialization: currentUser?.specialization || 'Family & Adolescent Medicine',
    room: currentUser?.room || 'Clinic Block A - Room 104',
    phone: currentUser?.phone || '+1 (555) 345-6789',
    experience: currentUser?.experience || '11 years',
    bio: currentUser?.bio || 'Specializing in young adult preventative healthcare, immune health, and academic lifestyle balance.'
  });

  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setSaved(true);
    addToast({
      title: 'Staff Profile Updated',
      message: 'Your clinic hours, credentials, and office room have been saved.',
      type: 'success'
    });
  };

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Healthcare Professional Profile
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
          Update your clinic room, medical credentials, and student consultation preferences.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Card>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face'}
                alt={formData.name}
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid var(--accent)'
                }}
              />
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>{formData.name}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--accent)', fontWeight: 600 }}>
                  {formData.specialization}
                </p>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Rating: 4.9 ★ (142 reviews) • Active Clinic Hours: Mon - Fri
                </div>
              </div>
            </div>
          </Card>

          <Card title="Clinical Practice Details" icon={Stethoscope}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Professional Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    setSaved(false);
                  }}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Specialization / Clinical Focus</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.specialization}
                  onChange={(e) => {
                    setFormData({ ...formData, specialization: e.target.value });
                    setSaved(false);
                  }}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Clinical Practice Room / Office</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.room}
                  onChange={(e) => {
                    setFormData({ ...formData, room: e.target.value });
                    setSaved(false);
                  }}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Clinical Experience</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.experience}
                  onChange={(e) => {
                    setFormData({ ...formData, experience: e.target.value });
                    setSaved(false);
                  }}
                  required
                />
              </div>

              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Practitioner Biography & Background</label>
                <textarea
                  className="form-textarea"
                  value={formData.bio}
                  onChange={(e) => {
                    setFormData({ ...formData, bio: e.target.value });
                    setSaved(false);
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem', alignItems: 'center' }}>
              {saved && (
                <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', fontWeight: 600 }}>
                  <CheckCircle2 size={16} /> Saved
                </span>
              )}
              <Button type="submit" variant="primary" icon={Save}>
                Save Staff Profile
              </Button>
            </div>
          </Card>
        </div>
      </form>
    </div>
  );
};
