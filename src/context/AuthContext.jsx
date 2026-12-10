import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getStoredAuth,
  setStoredAuth,
  getStoredStudents,
  saveStudents,
  getStoredDoctors
} from '../utils/localStorage';
import { DEMO_ACCOUNTS, INITIAL_COORDINATORS, INITIAL_ADMINS } from '../data/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    // Default to Student demo account for seamless instant showcase if not logged in
    const stored = getStoredAuth();
    if (stored) return stored;
    
    // Auto-login with student demo account by default
    const defaultUser = {
      id: 'stu-1',
      name: 'Alex Rivera',
      email: 'student@campus.edu',
      studentId: 'STU-2024-8841',
      role: 'Student',
      phone: '+1 (555) 234-5678',
      department: 'Computer Science & Engineering',
      year: '3rd Year (Junior)',
      dob: '2003-08-14',
      bloodGroup: 'O+',
      allergies: 'Penicillin, Peanuts',
      chronicConditions: 'Mild Asthma',
      emergencyContact: {
        name: 'Elena Rivera',
        relationship: 'Mother',
        phone: '+1 (555) 987-6543'
      },
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face'
    };
    setStoredAuth(defaultUser);
    return defaultUser;
  });

  const login = (email, password, role) => {
    // Check against demo accounts
    if (email === 'student@campus.edu') {
      const stu = getStoredStudents().find(s => s.email === email) || {
        id: 'stu-1',
        name: 'Alex Rivera',
        email: 'student@campus.edu',
        studentId: 'STU-2024-8841',
        role: 'Student',
        phone: '+1 (555) 234-5678',
        department: 'Computer Science & Engineering',
        year: '3rd Year (Junior)',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face'
      };
      setCurrentUser(stu);
      setStoredAuth(stu);
      return { success: true, user: stu };
    }

    if (email === 'dr.sarah@campus.edu') {
      const doc = getStoredDoctors().find(d => d.email === email) || {
        id: 'doc-1',
        name: 'Dr. Sarah Mitchell, MD',
        email: 'dr.sarah@campus.edu',
        staffId: 'STAFF-401',
        role: 'Healthcare Staff',
        specialization: 'General Consultation & Family Medicine',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face'
      };
      const staffUser = { ...doc, role: 'Healthcare Staff' };
      setCurrentUser(staffUser);
      setStoredAuth(staffUser);
      return { success: true, user: staffUser };
    }

    if (email === 'coordinator@campus.edu') {
      const coord = { ...INITIAL_COORDINATORS[0] };
      setCurrentUser(coord);
      setStoredAuth(coord);
      return { success: true, user: coord };
    }

    if (email === 'admin@campus.edu') {
      const admin = { ...INITIAL_ADMINS[0] };
      setCurrentUser(admin);
      setStoredAuth(admin);
      return { success: true, user: admin };
    }

    // Check stored students
    const students = getStoredStudents();
    const foundStudent = students.find(s => s.email.toLowerCase() === email.toLowerCase());
    if (foundStudent) {
      setCurrentUser(foundStudent);
      setStoredAuth(foundStudent);
      return { success: true, user: foundStudent };
    }

    // Generic fallback for any email with chosen role
    const fallbackUser = {
      id: 'user-' + Date.now(),
      name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      studentId: role === 'Student' ? 'STU-2026-' + Math.floor(1000 + Math.random() * 9000) : undefined,
      staffId: role === 'Healthcare Staff' ? 'STAFF-' + Math.floor(100 + Math.random() * 900) : undefined,
      coordId: role === 'Emergency Coordinator' ? 'COORD-' + Math.floor(100 + Math.random() * 900) : undefined,
      role: role || 'Student',
      phone: '+1 (555) 000-1234',
      department: 'Campus Health Member',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop&crop=face'
    };

    setCurrentUser(fallbackUser);
    setStoredAuth(fallbackUser);
    return { success: true, user: fallbackUser };
  };

  const quickLogin = (roleType) => {
    switch (roleType) {
      case 'student':
        return login('student@campus.edu', 'password123', 'Student');
      case 'staff':
        return login('dr.sarah@campus.edu', 'password123', 'Healthcare Staff');
      case 'coordinator':
        return login('coordinator@campus.edu', 'password123', 'Emergency Coordinator');
      case 'admin':
        return login('admin@campus.edu', 'password123', 'Administrator');
      default:
        return login('student@campus.edu', 'password123', 'Student');
    }
  };

  const register = (formData) => {
    const newUser = {
      id: 'stu-' + Date.now(),
      name: formData.name,
      email: formData.email,
      studentId: formData.studentId || 'STU-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      phone: formData.phone || '',
      role: formData.role || 'Student',
      department: formData.department || 'General Studies',
      year: formData.year || '1st Year (Freshman)',
      bloodGroup: formData.bloodGroup || 'Not Specified',
      allergies: formData.allergies || 'None',
      chronicConditions: formData.chronicConditions || 'None',
      emergencyContact: {
        name: formData.emergencyContactName || 'Family Member',
        relationship: formData.emergencyContactRelation || 'Guardian',
        phone: formData.emergencyContactPhone || formData.phone || ''
      },
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop&crop=face'
    };

    if (newUser.role === 'Student') {
      const students = getStoredStudents();
      students.push(newUser);
      saveStudents(students);
    }

    setCurrentUser(newUser);
    setStoredAuth(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    setStoredAuth(null);
  };

  const updateProfile = (updatedFields) => {
    const updated = { ...currentUser, ...updatedFields };
    setCurrentUser(updated);
    setStoredAuth(updated);

    if (updated.role === 'Student') {
      const students = getStoredStudents();
      const idx = students.findIndex(s => s.id === updated.id);
      if (idx !== -1) {
        students[idx] = updated;
      } else {
        students.push(updated);
      }
      saveStudents(students);
    }
    return updated;
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        login,
        quickLogin,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!currentUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
