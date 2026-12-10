import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { currentUser, isAuthenticated } = useAuth();
  const location = useLocation();
  const { addToast } = useToast();

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(currentUser.role)) {
    // Determine the user's home dashboard based on their role
    let redirectPath = '/student/dashboard';
    if (currentUser.role === 'Healthcare Staff') redirectPath = '/staff/dashboard';
    else if (currentUser.role === 'Emergency Coordinator') redirectPath = '/coordinator/dashboard';
    else if (currentUser.role === 'Administrator') redirectPath = '/admin/dashboard';

    return <Navigate to={redirectPath} replace />;
  }

  return children;
};
