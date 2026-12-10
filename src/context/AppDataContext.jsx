import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initializeStorage,
  getStoredAppointments,
  saveAppointments,
  getStoredEmergencies,
  saveEmergencies,
  getStoredDoctors,
  saveDoctors,
  getStoredStudents,
  getStoredTeams,
  saveTeams,
  getStoredNotifications,
  saveNotifications,
  getStoredResources,
  getStoredSettings,
  saveSettings
} from '../utils/localStorage';
import { INITIAL_SERVICES, CAMPUS_LOCATIONS } from '../data/mockData';
import { useToast } from './ToastContext';

const AppDataContext = createContext(null);

export const AppDataProvider = ({ children }) => {
  const { addToast } = useToast();

  const [appointments, setAppointments] = useState([]);
  const [emergencies, setEmergencies] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [responseTeams, setResponseTeams] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [resources, setResources] = useState([]);
  const [services] = useState(INITIAL_SERVICES);
  const [locations] = useState(CAMPUS_LOCATIONS);
  const [settings, setSettings] = useState({});

  useEffect(() => {
    initializeStorage();
    setAppointments(getStoredAppointments());
    setEmergencies(getStoredEmergencies());
    setDoctors(getStoredDoctors());
    setResponseTeams(getStoredTeams());
    setNotifications(getStoredNotifications());
    setResources(getStoredResources());
    setSettings(getStoredSettings());
  }, []);

  // Sync helpers
  const updateAppointmentsState = (newAppts) => {
    setAppointments(newAppts);
    saveAppointments(newAppts);
  };

  const updateEmergenciesState = (newEmgs) => {
    setEmergencies(newEmgs);
    saveEmergencies(newEmgs);
  };

  const updateTeamsState = (newTeams) => {
    setResponseTeams(newTeams);
    saveTeams(newTeams);
  };

  const updateNotificationsState = (newNotifs) => {
    setNotifications(newNotifs);
    saveNotifications(newNotifs);
  };

  // 1. APPOINTMENTS
  const bookAppointment = (data) => {
    const newId = 'APT-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    const newAppointment = {
      id: newId,
      studentId: data.studentId || 'STU-2024-8841',
      studentName: data.studentName || 'Alex Rivera',
      studentEmail: data.studentEmail || 'student@campus.edu',
      studentPhone: data.studentPhone || '+1 (555) 234-5678',
      doctorId: data.doctorId,
      doctorName: data.doctorName,
      doctorTitle: data.doctorTitle || 'Campus Specialist',
      serviceId: data.serviceId,
      serviceName: data.serviceName,
      date: data.date,
      time: data.time,
      type: data.type || 'In-person',
      status: 'Upcoming',
      reason: data.reason || 'Routine consultation',
      symptoms: data.symptoms || '',
      location: data.type === 'Online consultation' ? 'Telehealth Portal (Zoom Secure)' : (data.room || 'Clinic Block A'),
      createdAt: new Date().toISOString(),
      notes: ''
    };

    const updated = [newAppointment, ...appointments];
    updateAppointmentsState(updated);

    // Create Notification
    addSystemNotification({
      title: 'Appointment Scheduled',
      message: `Your appointment with ${data.doctorName} for ${data.date} at ${data.time} has been scheduled.`,
      type: 'appointment',
      roleTarget: 'Student'
    });

    addToast({
      title: 'Appointment Booked Successfully!',
      message: `Confirmed with ${data.doctorName} on ${data.date} at ${data.time}. Reference ID: ${newId}`,
      type: 'success'
    });

    return newAppointment;
  };

  const cancelAppointment = (id, cancellationReason = 'Cancelled by user') => {
    const updated = appointments.map((apt) => {
      if (apt.id === id) {
        return {
          ...apt,
          status: 'Cancelled',
          notes: apt.notes ? `${apt.notes} | Reason: ${cancellationReason}` : `Reason: ${cancellationReason}`
        };
      }
      return apt;
    });

    updateAppointmentsState(updated);

    addSystemNotification({
      title: 'Appointment Cancelled',
      message: `Appointment ${id} has been cancelled.`,
      type: 'appointment',
      roleTarget: 'Student'
    });

    addToast({
      title: 'Appointment Cancelled',
      message: `Appointment ${id} was successfully cancelled.`,
      type: 'warning'
    });
  };

  const rescheduleAppointment = (id, newDate, newTime) => {
    const updated = appointments.map((apt) => {
      if (apt.id === id) {
        return {
          ...apt,
          date: newDate,
          time: newTime,
          status: 'Confirmed'
        };
      }
      return apt;
    });

    updateAppointmentsState(updated);

    addSystemNotification({
      title: 'Appointment Rescheduled',
      message: `Appointment ${id} moved to ${newDate} at ${newTime}.`,
      type: 'appointment',
      roleTarget: 'Student'
    });

    addToast({
      title: 'Appointment Rescheduled',
      message: `Updated to ${newDate} at ${newTime}.`,
      type: 'success'
    });
  };

  const updateAppointmentStatus = (id, newStatus, consultationNotes = '') => {
    const updated = appointments.map((apt) => {
      if (apt.id === id) {
        return {
          ...apt,
          status: newStatus,
          notes: consultationNotes || apt.notes
        };
      }
      return apt;
    });

    updateAppointmentsState(updated);

    addToast({
      title: 'Appointment Updated',
      message: `Status set to ${newStatus}.`,
      type: 'info'
    });
  };

  // 2. EMERGENCIES
  const requestEmergency = (data) => {
    const newId = 'EMG-' + Math.floor(1000 + Math.random() * 9000);
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newEmergency = {
      id: newId,
      studentName: data.studentName || 'Student In Need',
      studentId: data.studentId || 'STU-2026-UNKW',
      phone: data.phone || '+1 (555) 000-0000',
      location: data.location || 'Campus Center Plaza',
      zone: data.zone || 'Central Campus',
      emergencyType: data.emergencyType || 'Medical Emergency',
      severity: data.severity || 'Critical',
      description: data.description || 'Immediate assistance requested by student.',
      status: 'Critical',
      assignedTeam: 'Pending Dispatch',
      assignedTeamId: null,
      estimatedResponseTime: '3-5 mins',
      reportedAt: new Date().toISOString(),
      timeline: [
        {
          step: 'Emergency Request Created',
          time: nowTimeStr,
          completed: true,
          details: 'Emergency alert submitted with simulated location coordinates.'
        },
        {
          step: 'Coordinator Notified',
          time: nowTimeStr,
          completed: true,
          details: 'Central Safety Dispatch console alerted.'
        },
        {
          step: 'Response Team Assigned',
          time: 'Pending',
          completed: false,
          details: 'Triage officer determining closest response unit.'
        },
        {
          step: 'Team En Route',
          time: 'Pending',
          completed: false,
          details: 'Vehicle en route to campus zone.'
        },
        {
          step: 'Assistance Provided',
          time: 'Pending',
          completed: false,
          details: 'On-scene medical support.'
        }
      ],
      notes: data.notes || 'Emergency ticket initiated by student.'
    };

    const updated = [newEmergency, ...emergencies];
    updateEmergenciesState(updated);

    addSystemNotification({
      title: `URGENT: ${newEmergency.emergencyType} Alert`,
      message: `New incident reported at ${newEmergency.location} (Severity: ${newEmergency.severity}).`,
      type: 'emergency',
      roleTarget: 'Coordinator'
    });

    addToast({
      title: 'Emergency Help Requested!',
      message: `Request ${newId} logged. Campus Dispatch has been alerted. Stay calm and remain at your location if safe.`,
      type: 'error',
      duration: 8000
    });

    return newEmergency;
  };

  const assignEmergencyTeam = (emergencyId, teamId, teamName) => {
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const updatedEmgs = emergencies.map((emg) => {
      if (emg.id === emergencyId) {
        const newTimeline = emg.timeline.map((step) => {
          if (step.step === 'Response Team Assigned') {
            return {
              ...step,
              completed: true,
              time: nowTimeStr,
              details: `Assigned unit: ${teamName}`
            };
          }
          if (step.step === 'Team En Route') {
            return {
              ...step,
              completed: true,
              time: nowTimeStr,
              details: `${teamName} is heading towards ${emg.location}`
            };
          }
          return step;
        });

        return {
          ...emg,
          assignedTeam: teamName,
          assignedTeamId: teamId,
          status: 'Responding',
          estimatedResponseTime: '2-4 mins',
          timeline: newTimeline
        };
      }
      return emg;
    });

    updateEmergenciesState(updatedEmgs);

    // Update team status
    const updatedTeams = responseTeams.map((t) => {
      if (t.id === teamId) {
        return { ...t, status: 'Responding', activeIncidents: (t.activeIncidents || 0) + 1 };
      }
      return t;
    });
    updateTeamsState(updatedTeams);

    addSystemNotification({
      title: 'Response Team Dispatched',
      message: `${teamName} dispatched to ${emergencyId}.`,
      type: 'emergency',
      roleTarget: 'All'
    });

    addToast({
      title: 'Team Dispatched',
      message: `${teamName} assigned to Incident ${emergencyId}. Status set to Responding.`,
      type: 'info'
    });
  };

  const updateEmergencyStatus = (emergencyId, newStatus, notes = '') => {
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const updated = emergencies.map((emg) => {
      if (emg.id === emergencyId) {
        let updatedTimeline = [...emg.timeline];
        if (newStatus === 'Resolved') {
          updatedTimeline = updatedTimeline.map((step) => {
            if (step.step === 'Assistance Provided') {
              return {
                ...step,
                completed: true,
                time: nowTimeStr,
                details: notes || 'Assistance provided. Scene cleared by response team.'
              };
            }
            return { ...step, completed: true };
          });
        }

        return {
          ...emg,
          status: newStatus,
          estimatedResponseTime: newStatus === 'Resolved' ? 'Resolved' : emg.estimatedResponseTime,
          timeline: updatedTimeline,
          notes: notes ? `${emg.notes || ''} | ${notes}` : emg.notes
        };
      }
      return emg;
    });

    updateEmergenciesState(updated);

    if (newStatus === 'Resolved') {
      // Free up the team if assigned
      const targetEmg = emergencies.find((e) => e.id === emergencyId);
      if (targetEmg && targetEmg.assignedTeamId) {
        const updatedTeams = responseTeams.map((t) => {
          if (t.id === targetEmg.assignedTeamId) {
            return {
              ...t,
              status: 'Available',
              activeIncidents: Math.max(0, (t.activeIncidents || 1) - 1)
            };
          }
          return t;
        });
        updateTeamsState(updatedTeams);
      }
    }

    addToast({
      title: `Emergency ${newStatus}`,
      message: `Incident ${emergencyId} updated to ${newStatus}.`,
      type: newStatus === 'Resolved' ? 'success' : 'warning'
    });
  };

  // 3. NOTIFICATIONS
  const addSystemNotification = ({ title, message, type, roleTarget = 'All' }) => {
    const newNotif = {
      id: 'notif-' + Date.now(),
      title,
      message,
      timestamp: new Date().toISOString(),
      type,
      read: false,
      roleTarget
    };
    const updated = [newNotif, ...notifications];
    updateNotificationsState(updated);
  };

  const markNotificationAsRead = (id) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    updateNotificationsState(updated);
  };

  const markAllNotificationsAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    updateNotificationsState(updated);
    addToast({ title: 'Notifications', message: 'All notifications marked as read.', type: 'info' });
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <AppDataContext.Provider
      value={{
        appointments,
        emergencies,
        doctors,
        responseTeams,
        notifications,
        resources,
        services,
        locations,
        settings,
        bookAppointment,
        cancelAppointment,
        rescheduleAppointment,
        updateAppointmentStatus,
        requestEmergency,
        assignEmergencyTeam,
        updateEmergencyStatus,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        unreadNotificationsCount,
        addSystemNotification,
        setSettings: (newSettings) => {
          setSettings(newSettings);
          saveSettings(newSettings);
          addToast({ title: 'Settings Saved', message: 'Campus preferences updated.', type: 'success' });
        }
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
};
