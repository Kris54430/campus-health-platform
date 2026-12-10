import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarPlus,
  Calendar,
  AlertTriangle,
  BookOpen,
  Bell,
  User,
  LogOut,
  Users,
  Shield,
  FileText,
  Settings,
  Stethoscope,
  Activity,
  Radio,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Building
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { StatusBadge } from './StatusBadge';

export const Sidebar = ({ isOpen, onClose, isCollapsed = false, onToggleCollapse }) => {
  const { currentUser, logout } = useAuth();
  const { unreadNotificationsCount } = useAppData();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavItems = () => {
    const role = currentUser?.role;

    if (role === 'Healthcare Staff') {
      return [
        { label: 'Clinical Dashboard', path: '/staff/dashboard', icon: LayoutDashboard },
        { label: 'Appointments Queue', path: '/staff/appointments', icon: Calendar },
        { label: 'Patient Directory', path: '/staff/patients', icon: Users },
        { label: 'Notifications', path: '/student/notifications', icon: Bell, badge: unreadNotificationsCount },
        { label: 'Physician Profile', path: '/staff/profile', icon: User }
      ];
    }

    if (role === 'Emergency Coordinator') {
      return [
        { label: 'Command Console', path: '/coordinator/dashboard', icon: LayoutDashboard },
        { label: 'Emergency Requests', path: '/coordinator/emergencies', icon: AlertTriangle, badge: 'Live' },
        { label: 'Response Units', path: '/coordinator/teams', icon: Radio },
        { label: 'Incident Reports', path: '/coordinator/reports', icon: FileText },
        { label: 'Notifications', path: '/student/notifications', icon: Bell, badge: unreadNotificationsCount },
        { label: 'Officer Profile', path: '/student/profile', icon: User }
      ];
    }

    if (role === 'Administrator') {
      return [
        { label: 'Health Analytics', path: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'User Management', path: '/admin/users', icon: Users },
        { label: 'All Appointments', path: '/admin/appointments', icon: Calendar },
        { label: 'Healthcare Staff', path: '/admin/staff', icon: Stethoscope },
        { label: 'Safety Incidents', path: '/admin/emergencies', icon: AlertTriangle },
        { label: 'Audit Reports', path: '/admin/reports', icon: FileText },
        { label: 'System Settings', path: '/admin/settings', icon: Settings }
      ];
    }

    // Default: Student
    return [
      { label: 'My Health Home', path: '/student/dashboard', icon: LayoutDashboard },
      { label: 'Book Appointment', path: '/student/book-appointment', icon: CalendarPlus },
      { label: 'My Appointments', path: '/student/appointments', icon: Calendar },
      { label: 'Emergency SOS', path: '/student/emergency', icon: AlertTriangle, isEmergency: true },
      { label: 'Wellness Resources', path: '/student/resources', icon: BookOpen },
      { label: 'Notifications', path: '/student/notifications', icon: Bell, badge: unreadNotificationsCount },
      { label: 'Student Profile', path: '/student/profile', icon: User }
    ];
  };

  const navItems = getNavItems();
  const width = isCollapsed ? '72px' : '260px';

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 17, 34, 0.65)',
            backdropFilter: 'blur(3px)',
            zIndex: 45
          }}
          className="lg-hidden"
        />
      )}

      <aside
        style={{
          width,
          backgroundColor: 'var(--surface)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flexShrink: 0,
          zIndex: 50,
          transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s ease-in-out',
          position: 'relative'
        }}
        className={`sidebar-nav ${isOpen ? 'sidebar-open' : ''}`}
      >
        <div>
          {/* Workspace Brand Header */}
          <div
            style={{
              padding: isCollapsed ? '1.25rem 0.75rem' : '1.25rem 1.25rem',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: isCollapsed ? 'center' : 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  boxShadow: '0 2px 8px var(--primary-glow)',
                  flexShrink: 0
                }}
              >
                <Activity size={20} />
              </div>
              {!isCollapsed && (
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: '0.9375rem', color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                    CAMPUS<span style={{ color: 'var(--primary)' }}>HEALTH</span>
                  </div>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '3px', marginTop: '2px' }}>
                    <Building size={10} /> Horizon State Univ
                  </div>
                </div>
              )}
            </div>

            {/* Collapse toggle button on desktop */}
            {!isCollapsed && onToggleCollapse && (
              <button
                onClick={onToggleCollapse}
                style={{
                  padding: '4px',
                  borderRadius: '6px',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border)'
                }}
                title="Collapse sidebar"
                className="hidden-mobile"
              >
                <ChevronLeft size={14} />
              </button>
            )}
          </div>

          {/* User Profile Snippet (Expanded mode) */}
          {!isCollapsed && (
            <div style={{ padding: '1rem 1rem 0.5rem 1rem' }}>
              <div
                style={{
                  padding: '0.75rem',
                  backgroundColor: 'var(--surface-subtle)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <img
                  src={currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'}
                  alt={currentUser?.name}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '1px solid var(--border)'
                  }}
                />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {currentUser?.name}
                  </div>
                  <div style={{ marginTop: '2px' }}>
                    <StatusBadge status={currentUser?.role} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Nav Items List */}
          <div style={{ padding: isCollapsed ? '1rem 0.5rem' : '0.75rem 0.875rem' }}>
            {!isCollapsed && (
              <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 0.5rem 0.5rem 0.5rem' }}>
                Navigation
              </div>
            )}

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => onClose && onClose()}
                    title={isCollapsed ? item.label : undefined}
                    style={({ isActive }) => ({
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: isCollapsed ? 'center' : 'space-between',
                      padding: isCollapsed ? '0.75rem 0' : '0.625rem 0.875rem',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.8125rem',
                      fontWeight: isActive ? 700 : 500,
                      color: item.isEmergency
                        ? 'var(--danger)'
                        : isActive
                        ? 'var(--primary)'
                        : 'var(--text-secondary)',
                      backgroundColor: item.isEmergency
                        ? 'var(--danger-light)'
                        : isActive
                        ? 'var(--primary-light)'
                        : 'transparent',
                      border: item.isEmergency
                        ? '1px solid rgba(239, 68, 68, 0.3)'
                        : isActive
                        ? '1px solid var(--primary-glow)'
                        : '1px solid transparent',
                      transition: 'all 0.15s ease'
                    })}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Icon size={18} />
                      {!isCollapsed && <span>{item.label}</span>}
                    </div>
                    {!isCollapsed && item.badge && (
                      <span
                        style={{
                          backgroundColor: item.isEmergency || item.badge === 'Live' ? 'var(--danger)' : 'var(--primary)',
                          color: '#ffffff',
                          fontSize: '0.6875rem',
                          fontWeight: 800,
                          padding: '2px 6px',
                          borderRadius: '10px'
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Footer / Expand Button & Logout */}
        <div
          style={{
            padding: isCollapsed ? '0.75rem 0.5rem' : '0.875rem 1rem',
            borderTop: '1px solid var(--border)',
            backgroundColor: 'var(--surface-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}
        >
          {isCollapsed && onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-secondary)'
              }}
              title="Expand sidebar"
            >
              <ChevronRight size={16} />
            </button>
          )}

          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: isCollapsed ? 'center' : 'flex-start',
              gap: '10px',
              padding: isCollapsed ? '8px' : '0.5rem 0.75rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: 'var(--danger)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)'
            }}
            title="Sign Out"
          >
            <LogOut size={16} />
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
