import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { DashboardLayout } from './layouts/DashboardLayout';

// Public pages
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

// Student pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { BookAppointment } from './pages/student/BookAppointment';
import { MyAppointments } from './pages/student/MyAppointments';
import { Emergency } from './pages/student/Emergency';
import { HealthResources } from './pages/student/HealthResources';
import { Profile } from './pages/student/Profile';
import { Notifications } from './pages/student/Notifications';

// Staff pages
import { StaffDashboard } from './pages/staff/StaffDashboard';
import { StaffAppointments } from './pages/staff/StaffAppointments';
import { Patients } from './pages/staff/Patients';
import { StaffProfile } from './pages/staff/StaffProfile';

// Coordinator pages
import { CoordinatorDashboard } from './pages/coordinator/CoordinatorDashboard';
import { EmergencyRequests } from './pages/coordinator/EmergencyRequests';
import { ResponseTeams } from './pages/coordinator/ResponseTeams';
import { IncidentReports } from './pages/coordinator/IncidentReports';

// Admin pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { UsersPage } from './pages/admin/Users';
import { AllAppointments } from './pages/admin/AllAppointments';
import { StaffDirectory } from './pages/admin/StaffDirectory';
import { AdminEmergencies } from './pages/admin/AdminEmergencies';
import { Reports } from './pages/admin/Reports';
import { Settings } from './pages/admin/Settings';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <AppDataProvider>
            <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Student Routes */}
              <Route
                path="/student"
                element={
                  <ProtectedRoute allowedRoles={['Student', 'Healthcare Staff', 'Emergency Coordinator', 'Administrator']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/student/dashboard" replace />} />
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="appointments" element={<MyAppointments />} />
                <Route path="book-appointment" element={<BookAppointment />} />
                <Route path="emergency" element={<Emergency />} />
                <Route path="resources" element={<HealthResources />} />
                <Route path="profile" element={<Profile />} />
                <Route path="notifications" element={<Notifications />} />
              </Route>

              {/* Protected Staff Routes */}
              <Route
                path="/staff"
                element={
                  <ProtectedRoute allowedRoles={['Healthcare Staff', 'Administrator']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/staff/dashboard" replace />} />
                <Route path="dashboard" element={<StaffDashboard />} />
                <Route path="appointments" element={<StaffAppointments />} />
                <Route path="patients" element={<Patients />} />
                <Route path="profile" element={<StaffProfile />} />
              </Route>

              {/* Protected Emergency Coordinator Routes */}
              <Route
                path="/coordinator"
                element={
                  <ProtectedRoute allowedRoles={['Emergency Coordinator', 'Administrator']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/coordinator/dashboard" replace />} />
                <Route path="dashboard" element={<CoordinatorDashboard />} />
                <Route path="emergencies" element={<EmergencyRequests />} />
                <Route path="teams" element={<ResponseTeams />} />
                <Route path="reports" element={<IncidentReports />} />
              </Route>

              {/* Protected Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['Administrator']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="users" element={<UsersPage />} />
                <Route path="appointments" element={<AllAppointments />} />
                <Route path="staff" element={<StaffDirectory />} />
                <Route path="emergencies" element={<AdminEmergencies />} />
                <Route path="reports" element={<Reports />} />
                <Route path="settings" element={<Settings />} />
              </Route>

              {/* Catch-all route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AppDataProvider>
      </AuthProvider>
    </ToastProvider>
  </ThemeProvider>
  );
}
