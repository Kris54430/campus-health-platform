import React, { useState } from 'react';
import { User, Mail, Phone, Hash, Shield, Heart, Save, CheckCircle2, Camera } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

export const Profile = () => {
  const { currentUser, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    studentId: currentUser?.studentId || currentUser?.staffId || currentUser?.coordId || '',
    department: currentUser?.department || '',
    year: currentUser?.year || '3rd Year (Junior)',
    bloodGroup: currentUser?.bloodGroup || 'O+',
    allergies: currentUser?.allergies || '',
    chronicConditions: currentUser?.chronicConditions || '',
    emergencyContactName: currentUser?.emergencyContact?.name || '',
    emergencyContactRelation: currentUser?.emergencyContact?.relationship || '',
    emergencyContactPhone: currentUser?.emergencyContact?.phone || '',
    avatar: currentUser?.avatar || ''
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setIsSaved(false);
  };

  const handleAvatarChange = (avatarUrl) => {
    setFormData({ ...formData, avatar: avatarUrl });
    setIsSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    updateProfile({
      name: formData.name,
      phone: formData.phone,
      department: formData.department,
      year: formData.year,
      bloodGroup: formData.bloodGroup,
      allergies: formData.allergies,
      chronicConditions: formData.chronicConditions,
      avatar: formData.avatar,
      emergencyContact: {
        name: formData.emergencyContactName,
        relationship: formData.emergencyContactRelation,
        phone: formData.emergencyContactPhone
      }
    });

    setIsSaved(true);
    addToast({
      title: 'Profile Updated',
      message: 'Your health records and personal information have been saved.',
      type: 'success'
    });
  };

  const avatarOptions = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face'
  ];

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          User Health Profile & Records
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
          Keep your medical records, allergy disclosures, and emergency contact details updated.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Avatar & Identity Card */}
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <img
                  src={formData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face'}
                  alt={formData.name}
                  style={{
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid var(--primary)'
                  }}
                />
              </div>

              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>{formData.name}</h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                  {formData.studentId} • Role: <strong style={{ color: 'var(--text-primary)' }}>{currentUser?.role}</strong>
                </p>

                <div style={{ marginTop: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    Choose Avatar:
                  </span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {avatarOptions.map((url, i) => (
                      <img
                        key={i}
                        src={url}
                        alt="Avatar choice"
                        onClick={() => handleAvatarChange(url)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          cursor: 'pointer',
                          border: formData.avatar === url ? '2px solid var(--primary)' : '1px solid var(--border)'
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Academic & Contact Information */}
          <Card title="Academic & Contact Information" icon={User}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Campus Identification ID</label>
                <input
                  type="text"
                  name="studentId"
                  className="form-input"
                  value={formData.studentId}
                  disabled
                  style={{ backgroundColor: 'var(--surface-subtle)', cursor: 'not-allowed', color: 'var(--text-secondary)' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Campus Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  disabled
                  style={{ backgroundColor: 'var(--surface-subtle)', cursor: 'not-allowed', color: 'var(--text-secondary)' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Department / School</label>
                <input
                  type="text"
                  name="department"
                  className="form-input"
                  value={formData.department}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Year of Study</label>
                <input
                  type="text"
                  name="year"
                  className="form-input"
                  value={formData.year}
                  onChange={handleChange}
                />
              </div>
            </div>
          </Card>

          {/* Medical Records & Allergy Snapshot */}
          <Card title="Medical Snapshot & Health Disclosures" icon={Heart}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Blood Type</label>
                <select
                  name="bloodGroup"
                  className="form-select"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                >
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="Unknown">Unknown</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Known Allergies (Medications & Food)</label>
                <input
                  type="text"
                  name="allergies"
                  className="form-input"
                  value={formData.allergies}
                  onChange={handleChange}
                  placeholder="e.g. Penicillin, Peanuts, Sulfa drugs"
                />
              </div>

              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Chronic Conditions / Medical Notes</label>
                <input
                  type="text"
                  name="chronicConditions"
                  className="form-input"
                  value={formData.chronicConditions}
                  onChange={handleChange}
                  placeholder="e.g. Asthma (carries inhaler), Type 1 Diabetes"
                />
              </div>
            </div>
          </Card>

          {/* Emergency Contact */}
          <Card title="Primary Emergency Contact" icon={Shield}>
            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Contact Full Name</label>
                <input
                  type="text"
                  name="emergencyContactName"
                  className="form-input"
                  value={formData.emergencyContactName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Relationship</label>
                <input
                  type="text"
                  name="emergencyContactRelation"
                  className="form-input"
                  value={formData.emergencyContactRelation}
                  onChange={handleChange}
                  placeholder="e.g. Parent, Guardian, Spouse"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Contact Phone</label>
                <input
                  type="tel"
                  name="emergencyContactPhone"
                  className="form-input"
                  value={formData.emergencyContactPhone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </Card>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', alignItems: 'center' }}>
            {isSaved && (
              <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', fontWeight: 600 }}>
                <CheckCircle2 size={16} /> All changes saved
              </span>
            )}
            <Button type="submit" variant="primary" size="lg" icon={Save}>
              Save Profile Changes
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};
