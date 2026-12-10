import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Activity,
  Bell,
  AlertTriangle,
  User,
  LogOut,
  ChevronDown,
  Menu,
  Sun,
  Moon,
  Search,
  HelpCircle,
  Layers,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { useTheme } from '../../context/ThemeContext';
import { StatusBadge } from './StatusBadge';
import { NotificationPanel } from '../notifications/NotificationPanel';
import { Modal } from './Modal';
import { Button } from './Button';

export const Navbar = ({ onToggleSidebar, isSidebarCollapsed, onToggleCollapse }) => {
  const { currentUser, quickLogin, logout } = useAuth();
  const { unreadNotificationsCount } = useAppData();
  const { theme, toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleRoleSwitch = (roleKey) => {
    quickLogin(roleKey);
    setIsRoleMenuOpen(false);
    setIsUserMenuOpen(false);

    switch (roleKey) {
      case 'student':
        navigate('/student/dashboard');
        break;
      case 'staff':
        navigate('/staff/dashboard');
        break;
      case 'coordinator':
        navigate('/coordinator/dashboard');
        break;
      case 'admin':
        navigate('/admin/dashboard');
        break;
      default:
        navigate('/student/dashboard');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Generate breadcrumbs from pathname
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const formatSegment = (seg) =>
    seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <>
      <header
        style={{
          height: '64px',
          backgroundColor: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 1.5rem',
          position: 'sticky',
          top: 0,
          zIndex: 40,
          boxShadow: 'var(--shadow-xs)'
        }}
      >
        {/* Left Section: Mobile toggle & Breadcrumbs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px',
                borderRadius: '6px',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)'
              }}
              aria-label="Toggle navigation drawer"
            >
              <Menu size={18} />
            </button>
          )}

          {/* Breadcrumbs (Linear / Vercel style) */}
          <nav aria-label="Breadcrumb" className="hidden-mobile">
            <ol style={{ display: 'flex', alignItems: 'center', listStyle: 'none', gap: '6px', fontSize: '0.8125rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
                <Link to="/" style={{ color: 'var(--text-muted)' }}>Home</Link>
                <ChevronRight size={14} />
              </li>
              {pathSegments.map((segment, idx) => {
                const isLast = idx === pathSegments.length - 1;
                return (
                  <li
                    key={segment}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: isLast ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontWeight: isLast ? 700 : 500
                    }}
                  >
                    <span>{formatSegment(segment)}</span>
                    {!isLast && <ChevronRight size={14} />}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        {/* Center: Search input */}
        <div style={{ position: 'relative', maxWidth: '320px', width: '100%' }} className="hidden-mobile">
          <input
            type="text"
            className="form-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search platform... (Ctrl + K)"
            style={{
              paddingLeft: '2.25rem',
              paddingTop: '0.45rem',
              paddingBottom: '0.45rem',
              fontSize: '0.8125rem',
              borderRadius: 'var(--radius-full)'
            }}
          />
          <Search
            size={15}
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }}
          />
        </div>

        {/* Right Section: Theme Toggle, SOS, Notifications, Role Switcher, Avatar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={17} style={{ color: '#fbbf24' }} /> : <Moon size={17} />}
          </button>

          {/* Help Info Popover */}
          <button
            onClick={() => setIsHelpOpen(true)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title="Campus Health Assistance"
            aria-label="Help and documentation"
          >
            <HelpCircle size={17} />
          </button>

          {/* Emergency Quick SOS Pill */}
          <Link
            to="/student/emergency"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'var(--danger-light)',
              color: 'var(--danger)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              padding: '6px 12px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8125rem',
              fontWeight: 700
            }}
            title="Campus Emergency Response SOS"
          >
            <AlertTriangle size={14} />
            <span>SOS</span>
          </Link>

          {/* Notifications Trigger */}
          <button
            onClick={() => setIsNotificationsOpen(true)}
            style={{
              position: 'relative',
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="Open notifications"
          >
            <Bell size={17} />
            {unreadNotificationsCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-3px',
                  right: '-3px',
                  width: '18px',
                  height: '18px',
                  backgroundColor: 'var(--danger)',
                  color: '#ffffff',
                  fontSize: '0.6875rem',
                  fontWeight: 800,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 4px rgba(239, 68, 68, 0.4)'
                }}
              >
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Quick Demo Role Switcher */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 10px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface-subtle)',
                border: '1px solid var(--border)',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--text-primary)'
              }}
              title="Switch demo evaluation role"
            >
              <Layers size={14} style={{ color: 'var(--primary)' }} />
              <span>{currentUser?.role || 'Student'}</span>
              <ChevronDown size={14} />
            </button>

            {isRoleMenuOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '110%',
                  right: 0,
                  width: '240px',
                  backgroundColor: 'var(--surface)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-xl)',
                  border: '1px solid var(--border)',
                  padding: '6px',
                  zIndex: 60
                }}
              >
                <div style={{ padding: '6px 10px', fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Demo Persona Switcher
                </div>
                <button
                  onClick={() => handleRoleSwitch('student')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: currentUser?.role === 'Student' ? 'var(--primary-light)' : 'transparent',
                    color: currentUser?.role === 'Student' ? 'var(--primary)' : 'var(--text-primary)'
                  }}
                >
                  <span>Student (Alex)</span>
                  <StatusBadge status="Student" />
                </button>
                <button
                  onClick={() => handleRoleSwitch('staff')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: currentUser?.role === 'Healthcare Staff' ? 'var(--accent-light)' : 'transparent',
                    color: currentUser?.role === 'Healthcare Staff' ? 'var(--accent)' : 'var(--text-primary)'
                  }}
                >
                  <span>Staff (Dr. Sarah)</span>
                  <StatusBadge status="Healthcare Staff" />
                </button>
                <button
                  onClick={() => handleRoleSwitch('coordinator')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: currentUser?.role === 'Emergency Coordinator' ? 'var(--danger-light)' : 'transparent',
                    color: currentUser?.role === 'Emergency Coordinator' ? 'var(--danger)' : 'var(--text-primary)'
                  }}
                >
                  <span>Coordinator (Marcus)</span>
                  <StatusBadge status="Emergency Coordinator" />
                </button>
                <button
                  onClick={() => handleRoleSwitch('admin')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: currentUser?.role === 'Administrator' ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                    color: currentUser?.role === 'Administrator' ? '#8b5cf6' : 'var(--text-primary)'
                  }}
                >
                  <span>Admin (Dean Hayes)</span>
                  <StatusBadge status="Administrator" />
                </button>
              </div>
            )}
          </div>

          {/* User Profile Avatar & Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '3px 6px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'transparent'
              }}
              aria-label="User account menu"
            >
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'}
                alt={currentUser?.name || 'User'}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid var(--border)'
                }}
              />
              <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
            </button>

            {isUserMenuOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '110%',
                  right: 0,
                  width: '240px',
                  backgroundColor: 'var(--surface)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-xl)',
                  border: '1px solid var(--border)',
                  padding: '8px',
                  zIndex: 60
                }}
              >
                <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)', marginBottom: '6px' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                    {currentUser?.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{currentUser?.email}</div>
                  <div style={{ marginTop: '6px' }}>
                    <StatusBadge status={currentUser?.role} />
                  </div>
                </div>

                <Link
                  to={currentUser?.role === 'Healthcare Staff' ? '/staff/profile' : '/student/profile'}
                  onClick={() => setIsUserMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    fontSize: '0.8125rem',
                    color: 'var(--text-primary)'
                  }}
                >
                  <User size={16} /> My Health Profile
                </Link>

                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    fontSize: '0.8125rem',
                    color: 'var(--danger)',
                    marginTop: '4px'
                  }}
                >
                  <LogOut size={16} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Notifications Drawer */}
      <NotificationPanel isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />

      {/* Platform Assistance Help Modal */}
      <Modal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        title="Campus Health Services Platform Guide"
        subtitle="Quick reference for student appointments and emergency response"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <div style={{ backgroundColor: 'var(--surface-subtle)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
              Clinic Appointments
            </h4>
            <p>
              Students can book in-person visits or secure telehealth consultations across 8 campus clinic specialties. Once booked, consultation notes and prescription records will appear in your dashboard.
            </p>
          </div>

          <div style={{ backgroundColor: 'var(--danger-light)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <h4 style={{ fontWeight: 700, color: 'var(--danger)', marginBottom: '4px' }}>
              Campus Emergency SOS Simulation
            </h4>
            <p style={{ color: 'var(--danger-dark)' }}>
              The emergency trigger coordinates campus paramedics and first responders. For life-threatening emergencies, always dial 911 immediately.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <Button variant="primary" onClick={() => setIsHelpOpen(false)}>
              Got It
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
