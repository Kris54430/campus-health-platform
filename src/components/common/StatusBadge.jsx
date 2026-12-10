import React from 'react';

export const StatusBadge = ({ status, type = 'status', className = '' }) => {
  const getBadgeStyle = () => {
    const s = String(status || '').toLowerCase();
    
    // Emergency Severities
    if (s === 'critical') return { color: 'badge-red', text: 'Critical' };
    if (s === 'high') return { color: 'badge-amber', text: 'High Priority' };
    if (s === 'medium') return { color: 'badge-blue', text: 'Medium Priority' };
    if (s === 'low') return { color: 'badge-gray', text: 'Low Priority' };

    // Emergency Statuses
    if (s === 'responding') return { color: 'badge-amber', text: 'Responding' };
    if (s === 'assigned') return { color: 'badge-blue', text: 'Assigned' };
    if (s === 'resolved') return { color: 'badge-green', text: 'Resolved' };

    // Appointment Statuses
    if (s === 'confirmed') return { color: 'badge-green', text: 'Confirmed' };
    if (s === 'upcoming') return { color: 'badge-blue', text: 'Upcoming' };
    if (s === 'completed') return { color: 'badge-teal', text: 'Completed' };
    if (s === 'cancelled') return { color: 'badge-gray', text: 'Cancelled' };

    // Role Badges
    if (s === 'student') return { color: 'badge-blue', text: 'Student' };
    if (s === 'healthcare staff') return { color: 'badge-teal', text: 'Healthcare Staff' };
    if (s === 'emergency coordinator') return { color: 'badge-red', text: 'Coordinator' };
    if (s === 'administrator') return { color: 'badge-purple', text: 'Administrator' };

    // Team status
    if (s === 'available') return { color: 'badge-green', text: 'Available' };
    if (s === 'on scene') return { color: 'badge-amber', text: 'On Scene' };

    return { color: 'badge-gray', text: status || 'Unknown' };
  };

  const { color, text } = getBadgeStyle();

  return (
    <span className={`badge ${color} ${className}`}>
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: 'currentColor'
        }}
      />
      {text}
    </span>
  );
};
