import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  Lock,
  Mail,
  User,
  ArrowRight,
  Shield,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Stethoscope,
  Radio,
  Sparkles,
  HeartPulse,
  Award
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';

export const Login = () => {
  const { login, quickLogin } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('student@campus.edu');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('Student');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const res = login(email, password, role);
      setLoading(false);

      if (res.success) {
        addToast({
          title: `Welcome, ${res.user.name}!`,
          message: `Logged in as ${res.user.role}.`,
          type: 'success'
        });

        if (res.user.role === 'Healthcare Staff') {
          navigate('/staff/dashboard');
        } else if (res.user.role === 'Emergency Coordinator') {
          navigate('/coordinator/dashboard');
        } else if (res.user.role === 'Administrator') {
          navigate('/admin/dashboard');
        } else {
          navigate('/student/dashboard');
        }
      }
    }, 350);
  };

  const handleQuickLogin = (roleType) => {
    quickLogin(roleType);
    addToast({
      title: 'Demo Sign In',
      message: `Signed in using ${roleType.toUpperCase()} test credentials.`,
      type: 'info'
    });

    if (roleType === 'staff') navigate('/staff/dashboard');
    else if (roleType === 'coordinator') navigate('/coordinator/dashboard');
    else if (roleType === 'admin') navigate('/admin/dashboard');
    else navigate('/student/dashboard');
  };

  const roleDemoCards = [
    {
      roleKey: 'student',
      title: 'Student',
      user: 'Alex Rivera',
      icon: User,
      desc: 'Book clinic visits, view appointments, review test notes, trigger SOS',
      color: 'var(--primary)',
      bg: 'var(--primary-light)',
      borderColor: 'rgba(2, 132, 199, 0.3)'
    },
    {
      roleKey: 'staff',
      title: 'Healthcare Staff',
      user: 'Dr. Sarah Mitchell, MD',
      icon: Stethoscope,
      desc: 'Daily consultation schedule, triage patients, input medical prescriptions',
      color: 'var(--accent)',
      bg: 'var(--accent-light)',
      borderColor: 'rgba(13, 148, 136, 0.3)'
    },
    {
      roleKey: 'coordinator',
      title: 'Emergency Coordinator',
      user: 'Marcus Vance',
      icon: Radio,
      desc: 'Command console, live incident dispatch, paramedic assignments, audit logs',
      color: 'var(--danger)',
      bg: 'var(--danger-light)',
      borderColor: 'rgba(239, 68, 68, 0.3)'
    },
    {
      roleKey: 'admin',
      title: 'Administrator',
      user: 'Dean Eleanor Hayes',
      icon: Award,
      desc: 'Campus health analytics, user provisioning, clinic capacity, quarterly KPIs',
      color: '#8b5cf6',
      bg: 'rgba(139, 92, 246, 0.12)',
      borderColor: 'rgba(139, 92, 246, 0.3)'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--background)' }}>
      {/* Disclaimer */}
      <div className="safety-disclaimer-banner">
        <AlertCircle size={15} style={{ flexShrink: 0 }} />
        <span>
          <strong>Emergency Notice:</strong> In life-threatening scenarios, call local 911 immediately.
        </span>
      </div>

      {/* Main Split-Screen Container */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', minHeight: 'calc(100vh - 40px)' }}>
        {/* Left Column: Visual Dashboard Showcase */}
        <div
          style={{
            gridColumn: 'span 5',
            backgroundColor: 'var(--surface)',
            borderRight: '1px solid var(--border)',
            padding: '3.5rem 3rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
          className="hidden-mobile"
        >
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '3rem' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  boxShadow: '0 4px 12px var(--primary-glow)'
                }}
              >
                <Activity size={24} />
              </div>
              <div>
                <span style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                  CAMPUS<span style={{ color: 'var(--primary)' }}>HEALTH</span>
                </span>
                <span style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block' }}>
                  Horizon State University
                </span>
              </div>
            </Link>

            <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.2, marginBottom: '1rem' }}>
              Modern healthcare operations for higher education.
            </h2>
            <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2.5rem' }}>
              Seamlessly orchestrating student appointments, physician triage, mental health consultations, and campus emergency dispatch.
            </p>

            {/* Feature Badges */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Shield size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>HIPAA & FERPA Certified</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>100% confidential student medical records</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <HeartPulse size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>8 Campus Clinics</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>From general medicine to crisis therapy</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'var(--danger-light)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Radio size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>Rapid Emergency Dispatch</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sub-4 minute average arrival on campus</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            © 2026 Horizon State University Health System.
          </div>
        </div>

        {/* Right Column: Authentication Form & 4 Role Cards */}
        <div
          style={{
            gridColumn: 'span 7',
            padding: '3rem 2.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'var(--background)'
          }}
          className="col-12-lg"
        >
          <div style={{ maxWidth: '540px', width: '100%' }}>
            {/* Form Card */}
            <div className="health-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                  Sign in to your portal
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Select your role and enter university credentials
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Account Role</label>
                  <select
                    className="form-select"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                  >
                    <option value="Student">Student</option>
                    <option value="Healthcare Staff">Healthcare Staff / Physician</option>
                    <option value="Emergency Coordinator">Emergency Coordinator</option>
                    <option value="Administrator">Administrator</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">University Email Address</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="email"
                      className="form-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. student@campus.edu"
                      required
                      style={{ paddingLeft: '2.5rem' }}
                    />
                    <Mail
                      size={17}
                      style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label className="form-label">Password</label>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotModalOpen(true);
                        setForgotSuccess(false);
                        setForgotEmail(email);
                      }}
                      style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600 }}
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      required
                      style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                    />
                    <Lock
                      size={17}
                      style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-light)',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', fontSize: '0.8125rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      style={{ accentColor: 'var(--primary)' }}
                    />
                    Keep me signed in on this device
                  </label>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={loading}
                  style={{ width: '100%' }}
                  icon={ArrowRight}
                >
                  Authenticate & Enter Portal
                </Button>
              </form>

              <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '1.25rem', paddingTop: '1rem', textAlign: 'center', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                Need a student health account?{' '}
                <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 700 }}>
                  Register here
                </Link>
              </div>
            </div>

            {/* Quick Demo Access - 4 Role Cards */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.875rem' }}>
                <Sparkles size={16} style={{ color: 'var(--primary)' }} />
                <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Quick Demo Access (1-Click Login)
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                {roleDemoCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.roleKey}
                      onClick={() => handleQuickLogin(card.roleKey)}
                      style={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-md)',
                        padding: '1rem',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.75rem'
                      }}
                      className="health-card"
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <div
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '8px',
                            backgroundColor: card.bg,
                            color: card.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}
                        >
                          <Icon size={18} />
                        </div>
                        <div>
                          <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                            {card.title}
                          </h4>
                          <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>
                            {card.user}
                          </span>
                        </div>
                      </div>

                      <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                        {card.desc}
                      </p>

                      <Button
                        size="sm"
                        variant="outline"
                        style={{ width: '100%', fontSize: '0.75rem', padding: '4px 8px' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickLogin(card.roleKey);
                        }}
                      >
                        Sign in as {card.title.split(' ')[0]}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={forgotModalOpen}
        onClose={() => setForgotModalOpen(false)}
        title="Reset University Credentials"
        subtitle="Horizon State University Single Sign-On Recovery"
        footer={
          <Button variant="outline" onClick={() => setForgotModalOpen(false)}>
            Close
          </Button>
        }
      >
        {forgotSuccess ? (
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <CheckCircle2 size={40} style={{ color: '#10b981', margin: '0 auto 0.75rem auto' }} />
            <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Reset Link Sent
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              A simulated password reset token has been dispatched to <strong>{forgotEmail}</strong>.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setForgotSuccess(true);
            }}
          >
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Enter your registered campus email address and we'll send you an authorized reset token.
            </p>
            <div className="form-group">
              <label className="form-label">Campus Email</label>
              <input
                type="email"
                className="form-input"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                required
              />
            </div>
            <Button type="submit" variant="primary" style={{ width: '100%' }}>
              Send Password Reset Link
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
};
