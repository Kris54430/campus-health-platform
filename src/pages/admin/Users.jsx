import React, { useState } from 'react';
import { Users, Search, UserPlus, Shield, CheckCircle2, Lock, Trash2, Mail } from 'lucide-react';
import { getStoredStudents, saveStudents } from '../../utils/localStorage';
import { INITIAL_COORDINATORS, INITIAL_ADMINS } from '../../data/mockData';
import { useAppData } from '../../context/AppDataContext';
import { Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';

export const UsersPage = () => {
  const [students, setStudents] = useState(getStoredStudents());
  const { doctors } = useAppData();

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  // New user modal
  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newId, setNewId] = useState('');
  const [newRole, setNewRole] = useState('Student');
  const [newDept, setNewDept] = useState('School of Engineering');

  // Combine all users for management
  const allUsers = [
    ...students.map((s) => ({ ...s, role: 'Student' })),
    ...doctors.map((d) => ({
      id: d.id,
      name: d.name,
      email: d.email,
      studentId: d.id,
      department: d.specialization,
      role: 'Healthcare Staff',
      avatar: d.avatar
    })),
    ...INITIAL_COORDINATORS.map((c) => ({
      id: c.id,
      name: c.name,
      email: c.email,
      studentId: c.coordId,
      department: c.department,
      role: 'Emergency Coordinator',
      avatar: c.avatar
    })),
    ...INITIAL_ADMINS.map((a) => ({
      id: a.id,
      name: a.name,
      email: a.email,
      studentId: a.adminId,
      department: a.department,
      role: 'Administrator',
      avatar: a.avatar
    }))
  ];

  const filtered = allUsers.filter((u) => {
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.studentId && u.studentId.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (u.department && u.department.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesRole && matchesSearch;
  });

  const handleCreateUser = (e) => {
    e.preventDefault();
    const newUser = {
      id: 'usr-' + Date.now(),
      name: newName,
      email: newEmail,
      studentId: newId || 'STU-' + Math.floor(1000 + Math.random() * 9000),
      department: newDept,
      role: newRole,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face'
    };

    if (newRole === 'Student') {
      const updated = [newUser, ...students];
      setStudents(updated);
      saveStudents(updated);
    }
    setModalOpen(false);
    setNewName('');
    setNewEmail('');
    setNewId('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Campus User & Role Directory
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Manage permissions, student IDs, healthcare staff authorizations, and dispatch accounts.
          </p>
        </div>

        <Button variant="primary" icon={UserPlus} onClick={() => setModalOpen(true)}>
          Register New User
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div
        style={{
          backgroundColor: 'var(--surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          padding: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          boxShadow: 'var(--shadow-xs)'
        }}
      >
        <div style={{ position: 'relative', minWidth: '260px', flex: 1 }}>
          <input
            type="text"
            className="form-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search users by name, email, department, or ID..."
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['All', 'Student', 'Healthcare Staff', 'Emergency Coordinator', 'Administrator'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                backgroundColor: roleFilter === r ? 'var(--primary)' : 'var(--surface-subtle)',
                color: roleFilter === r ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid var(--border)',
                transition: 'all 0.15s'
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* User Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Campus Identifier</th>
              <th>Email Address</th>
              <th>Department / Specialty</th>
              <th>Platform Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img
                      src={u.avatar}
                      alt={u.name}
                      style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border)' }}
                    />
                    <strong style={{ color: 'var(--text-primary)' }}>{u.name}</strong>
                  </div>
                </td>
                <td style={{ color: 'var(--text-secondary)' }}>{u.studentId || u.id}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{u.email}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{u.department}</td>
                <td><StatusBadge status={u.role} /></td>
                <td>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600 }}>
                    <CheckCircle2 size={14} /> Active
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => alert(`Password reset link generated for ${u.name} (${u.email}).`)}
                    style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}
                  >
                    Reset Credentials
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New User Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Provision Campus Account"
        subtitle="Add a new member with role-based access privileges"
      >
        <form onSubmit={handleCreateUser}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Campus Email</label>
            <input
              type="email"
              className="form-input"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">ID Code (Student/Staff)</label>
              <input
                type="text"
                className="form-input"
                value={newId}
                onChange={(e) => setNewId(e.target.value)}
                placeholder="e.g. STU-2026-1049"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Assigned Role</label>
              <select
                className="form-select"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
              >
                <option value="Student">Student</option>
                <option value="Healthcare Staff">Healthcare Staff</option>
                <option value="Emergency Coordinator">Emergency Coordinator</option>
                <option value="Administrator">Administrator</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Department</label>
            <input
              type="text"
              className="form-input"
              value={newDept}
              onChange={(e) => setNewDept(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <Button variant="outline" type="button" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Provision Account
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
