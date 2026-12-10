import React, { useState } from 'react';
import { Bell, CheckCheck, Calendar, AlertTriangle, User, Info, Trash2, CheckCircle2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

export const Notifications = () => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useAppData();
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = notifications.filter((n) => {
    if (activeFilter === 'unread') return !n.read;
    if (activeFilter === 'appointment') return n.type === 'appointment';
    if (activeFilter === 'emergency') return n.type === 'emergency';
    return true;
  });

  const getIcon = (type) => {
    switch (type) {
      case 'appointment':
        return <Calendar size={20} style={{ color: '#0284c7' }} />;
      case 'emergency':
        return <AlertTriangle size={20} style={{ color: '#ef4444' }} />;
      case 'staff':
        return <User size={20} style={{ color: '#0d9488' }} />;
      default:
        return <Info size={20} style={{ color: '#8b5cf6' }} />;
    }
  };

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Notifications & System Alerts
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Appointment schedules, emergency dispatch announcements, and health advisory notices.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={markAllNotificationsAsRead} icon={CheckCheck}>
          Mark All as Read
        </Button>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {[
          { key: 'all', label: `All (${notifications.length})` },
          { key: 'unread', label: `Unread (${notifications.filter((n) => !n.read).length})` },
          { key: 'appointment', label: 'Appointments' },
          { key: 'emergency', label: 'Emergency Alerts' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveFilter(tab.key)}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.8125rem',
              fontWeight: 600,
              backgroundColor: activeFilter === tab.key ? 'var(--primary)' : 'var(--surface-subtle)',
              color: activeFilter === tab.key ? '#ffffff' : 'var(--text-secondary)',
              border: '1px solid var(--border)',
              transition: 'all 0.15s'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {filtered.length === 0 ? (
          <div className="health-card" style={{ textAlign: 'center', padding: '3.5rem 1.5rem', color: 'var(--text-muted)', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' }}>
            <Bell size={40} style={{ color: 'var(--text-light)', margin: '0 auto 0.75rem auto' }} />
            <h4 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--text-primary)' }}>No notifications here</h4>
            <p style={{ fontSize: '0.8125rem' }}>No updates match your selected filter.</p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => markNotificationAsRead(item.id)}
              style={{
                backgroundColor: item.read ? 'var(--surface)' : 'var(--primary-light)',
                border: item.read ? '1px solid var(--border)' : '1px solid var(--primary)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                display: 'flex',
                gap: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: item.read ? 'var(--shadow-xs)' : '0 2px 8px rgba(2, 132, 199, 0.15)'
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--surface-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border)',
                  flexShrink: 0
                }}
              >
                {getIcon(item.type)}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {item.title}
                  </h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {new Date(item.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}{' '}
                    at {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.5 }}>
                  {item.message}
                </p>
                {!item.read && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.6875rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                      marginTop: '6px'
                    }}
                  >
                    • Mark as read
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
