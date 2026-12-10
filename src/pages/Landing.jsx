import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Heart,
  Calendar,
  AlertTriangle,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  MapPin,
  Stethoscope,
  Video,
  ChevronRight,
  Shield,
  Zap,
  Sun,
  Moon
} from 'lucide-react';
import { INITIAL_SERVICES } from '../data/mockData';
import { Button } from '../components/common/Button';
import { useTheme } from '../context/ThemeContext';

export const Landing = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--background)' }}>
      {/* Top Disclaimer */}
      <div className="safety-disclaimer-banner">
        <AlertTriangle size={15} style={{ flexShrink: 0 }} />
        <span>
          <strong>Emergency Notice:</strong> For acute life-threatening situations, dial 911 immediately. This platform provides internal campus triage, first-aid dispatch, and clinic appointments.
        </span>
      </div>

      {/* Modern Public Header */}
      <header
        style={{
          height: '72px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem',
          position: 'sticky',
          top: 0,
          backgroundColor: 'var(--surface)',
          backdropFilter: 'blur(10px)',
          zIndex: 40
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 2px 8px var(--primary-glow)'
            }}
          >
            <Activity size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>
              CAMPUS<span style={{ color: 'var(--primary)' }}>HEALTH</span>
            </div>
            <div style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              Horizon State University
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="hidden-mobile">
          <a href="#home" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Home</a>
          <a href="#services" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Services</a>
          <a href="#how-it-works" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>How It Works</a>
          <a href="#emergency" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <AlertTriangle size={15} /> Emergency
          </a>
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={toggleTheme}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={17} style={{ color: '#fbbf24' }} /> : <Moon size={17} />}
          </button>

          <Link to="/login">
            <Button variant="outline" size="sm">Sign In</Button>
          </Link>
          <Link to="/register">
            <Button variant="primary" size="sm">Register</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        style={{
          padding: '4.5rem 2rem 5rem 2rem',
          maxWidth: '1320px',
          margin: '0 auto',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '3rem',
          alignItems: 'center'
        }}
      >
        {/* Left Hero Column */}
        <div style={{ gridColumn: 'span 6' }} className="col-12-lg">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary-dark)',
              fontSize: '0.75rem',
              fontWeight: 700,
              marginBottom: '1.25rem'
            }}
          >
            <Sparkles size={13} /> Campus Health Services
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.4rem, 4.2vw, 3.75rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.035em',
              lineHeight: 1.12,
              marginBottom: '1.25rem'
            }}
          >
            Healthcare for your campus.{' '}
            <span style={{ color: 'var(--primary)', display: 'block' }}>Simplified.</span>
          </h1>

          <p
            style={{
              fontSize: '1.125rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '2rem',
              maxWidth: '520px'
            }}
          >
            Connect instantly with campus physicians, confidential psychological counselors, and on-demand rapid emergency responders in one unified medical coordination network.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <Link to="/student/book-appointment">
              <Button variant="primary" size="lg" icon={Calendar}>
                Book an Appointment
              </Button>
            </Link>
            <Link to="/student/emergency">
              <Button variant="emergency" size="lg" icon={AlertTriangle}>
                Emergency Assistance
              </Button>
            </Link>
          </div>

          {/* Trust Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
            <div style={{ display: 'flex', color: '#10b981' }}>
              <ShieldCheck size={20} />
            </div>
            <span>Trusted campus healthcare coordination • FERPA & HIPAA verified</span>
          </div>
        </div>

        {/* Right Hero Column: Sophisticated Healthcare Dashboard Preview Mockup */}
        <div style={{ gridColumn: 'span 6', position: 'relative' }} className="col-12-lg">
          {/* Ambient Glow */}
          <div
            style={{
              position: 'absolute',
              top: '10%',
              left: '10%',
              width: '80%',
              height: '80%',
              background: 'radial-gradient(circle, var(--primary-glow) 0%, rgba(2, 132, 199, 0) 70%)',
              filter: 'blur(40px)',
              zIndex: 0
            }}
          />

          {/* Main Mockup Container */}
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-xl)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}
          >
            {/* Mockup Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.875rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginLeft: '8px' }}>
                  portal.campushealth.edu
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#10b981', fontWeight: 700 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                Clinic Open
              </div>
            </div>

            {/* Upcoming Appointment Card */}
            <div
              style={{
                backgroundColor: 'var(--surface-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                border: '1px solid var(--border)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Next Consultation
                </span>
                <span style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)', fontSize: '0.6875rem', fontWeight: 700, padding: '2px 8px', borderRadius: '10px' }}>
                  Confirmed
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face"
                  alt="Doctor"
                  style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    Dr. Sarah Mitchell, MD
                  </h4>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                    General Consultation • Clinic Block A - Rm 104
                  </p>
                </div>
              </div>

              <div style={{ marginTop: '0.875rem', display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} style={{ color: 'var(--primary)' }} /> Thursday, Sept 18
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={14} style={{ color: 'var(--accent)' }} /> 10:00 AM
                </span>
              </div>
            </div>

            {/* Health Statistics Mini Vitals */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
              <div style={{ padding: '0.875rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
                <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', fontWeight: 600 }}>Heart Rate</span>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>72 bpm</div>
                <div style={{ fontSize: '0.6875rem', color: '#10b981', fontWeight: 600 }}>● Resting Normal</div>
              </div>

              <div style={{ padding: '0.875rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
                <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', fontWeight: 600 }}>Blood Pressure</span>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>118/76</div>
                <div style={{ fontSize: '0.6875rem', color: '#10b981', fontWeight: 600 }}>● Optimal</div>
              </div>

              <div style={{ padding: '0.875rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
                <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', fontWeight: 600 }}>Avg Triage</span>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--primary)', marginTop: '2px' }}>3.8m</div>
                <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>Fast Dispatch</div>
              </div>
            </div>

            {/* Floating Micro Badge: Emergency Response Status */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--danger-light)',
                border: '1px solid rgba(239, 68, 68, 0.3)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444', animation: 'beacon-ping 1.8s infinite' }} />
                <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--danger-dark)' }}>
                  Campus Paramedic Unit Alpha
                </span>
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--danger)' }}>
                Patrolling North Quad
              </span>
            </div>
          </div>

          {/* Floating UI Card 1 (Top Right) */}
          <div
            className="animate-float hidden-mobile"
            style={{
              position: 'absolute',
              top: '-18px',
              right: '-18px',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '0.75rem 1rem',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              zIndex: 2
            }}
          >
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--success-light)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={18} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>Flu Shot Cleared</div>
              <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>Immunization Complete</div>
            </div>
          </div>

          {/* Floating UI Card 2 (Bottom Left) */}
          <div
            className="animate-float hidden-mobile"
            style={{
              position: 'absolute',
              bottom: '-20px',
              left: '-20px',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '0.75rem 1rem',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              zIndex: 2,
              animationDelay: '1.5s'
            }}
          >
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Video size={16} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>Telehealth Ready</div>
              <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>Confidential Session</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ padding: '5rem 2rem', backgroundColor: 'var(--surface-subtle)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              University Clinics
            </span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '6px', letterSpacing: '-0.02em' }}>
              Specialized Care for Academic Life
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0.5rem auto 0 auto', fontSize: '0.9375rem' }}>
              Eight on-campus health clinics staffed by board-certified physicians, licensed psychologists, and physical therapists.
            </p>
          </div>

          <div className="grid-4">
            {INITIAL_SERVICES.map((serv) => (
              <div
                key={serv.id}
                className="health-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--surface)',
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        backgroundColor: 'var(--primary-light)',
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Activity size={20} />
                    </div>
                    <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} /> Available
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.0625rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    {serv.name}
                  </h3>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                    {serv.description}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.875rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    <span>{serv.location}</span>
                    <span style={{ fontWeight: 600, color: 'var(--primary)' }}>Wait: {serv.avgWait}</span>
                  </div>
                  <Link to={`/student/book-appointment?service=${serv.id}`}>
                    <Button variant="outline" size="sm" style={{ width: '100%', justifyContent: 'space-between' }}>
                      <span>Schedule Visit</span>
                      <ArrowRight size={14} />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" style={{ padding: '5rem 2rem', backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Simple 4-Step Flow
            </span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '6px', letterSpacing: '-0.02em' }}>
              How Campus Health Works
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0.5rem auto 0 auto', fontSize: '0.9375rem' }}>
              Navigating healthcare while taking university courses is effortless.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', position: 'relative' }}>
            {[
              { num: '01', title: 'Discover', desc: 'Browse available campus clinics and review physician ratings, credentials, and wait times.' },
              { num: '02', title: 'Schedule', desc: 'Select an in-person or telehealth slot that syncs seamlessly with your academic calendar.' },
              { num: '03', title: 'Receive Care', desc: 'Visit the clinic room or launch private HD video consultation with full medical privacy.' },
              { num: '04', title: 'Stay Connected', desc: 'Access electronic aftercare notes, prescriptions, and follow-up reminders anytime.' }
            ].map((step, idx) => (
              <div
                key={step.num}
                style={{
                  padding: '1.75rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--surface-subtle)',
                  position: 'relative'
                }}
              >
                <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--primary)', letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
                  {step.num}
                </div>
                <h4 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  {step.title}
                </h4>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section
        id="emergency"
        style={{
          padding: '5rem 2rem',
          backgroundColor: 'var(--danger-light)',
          borderTop: '1px solid rgba(239, 68, 68, 0.25)',
          borderBottom: '1px solid rgba(239, 68, 68, 0.25)'
        }}
      >
        <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              color: 'var(--danger)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto'
            }}
          >
            <AlertTriangle size={28} />
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--danger-dark)', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>
            Help is closer than you think.
          </h2>

          <p style={{ fontSize: '1.0625rem', color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 auto 2rem auto', lineHeight: 1.6 }}>
            Accidents, acute injuries, and psychological distress require rapid intervention. Campus Health unites certified university paramedics, rapid triage officers, and site safety escorts.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <Link to="/student/emergency">
              <Button variant="emergency" size="lg" icon={AlertTriangle}>
                REQUEST EMERGENCY HELP
              </Button>
            </Link>
            <a href="tel:5559114357">
              <Button variant="outline" size="lg" icon={Phone}>
                Hotline: (555) 911-CAMPUS
              </Button>
            </a>
          </div>

          {/* Response metrics box */}
          <div
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              textAlign: 'left'
            }}
          >
            <div>
              <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average Response Arrival</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--danger-dark)' }}>3.8 minutes</div>
            </div>
            <div>
              <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Active Units On Scene</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>4 Rapid Units</div>
            </div>
            <div>
              <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>GPS Zone Tracking</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10b981' }}>Simulated Real-Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '3.5rem 2rem 2rem 2rem', marginTop: 'auto' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                <Activity size={22} style={{ color: 'var(--primary)' }} />
                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                  CAMPUS<span style={{ color: 'var(--primary)' }}>HEALTH</span>
                </span>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Horizon State University Digital Health Services Scheduling and Emergency Response Platform.
              </p>
            </div>

            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem', textTransform: 'uppercase' }}>
                Portals
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                <Link to="/student/dashboard">Student Health Home</Link>
                <Link to="/staff/dashboard">Physician Queue</Link>
                <Link to="/coordinator/dashboard">Emergency Dispatch</Link>
                <Link to="/admin/dashboard">University Intelligence</Link>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem', textTransform: 'uppercase' }}>
                Emergency Numbers
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                <div>Campus Safety: (555) 911-2278</div>
                <div>24/7 Crisis Line: 988 or Ext. 4444</div>
                <div>Urgent Care Clinic Block A</div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <div>© 2026 Horizon State University. Academic demonstration software.</div>
            <div>Simulated campus emergency response and clinical scheduling system.</div>
          </div>
        </div>
      </footer>
    </div>
  );
};
