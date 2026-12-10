import {
  INITIAL_SERVICES,
  INITIAL_DOCTORS,
  INITIAL_STUDENTS,
  INITIAL_COORDINATORS,
  INITIAL_ADMINS,
  INITIAL_RESPONSE_TEAMS,
  INITIAL_APPOINTMENTS,
  INITIAL_EMERGENCIES,
  INITIAL_RESOURCES,
  INITIAL_NOTIFICATIONS,
  DEMO_ACCOUNTS
} from '../data/mockData';

const KEYS = {
  AUTH: 'campus_health_auth_user',
  APPOINTMENTS: 'campus_health_appointments',
  EMERGENCIES: 'campus_health_emergencies',
  DOCTORS: 'campus_health_doctors',
  STUDENTS: 'campus_health_students',
  TEAMS: 'campus_health_response_teams',
  RESOURCES: 'campus_health_resources',
  NOTIFICATIONS: 'campus_health_notifications',
  SETTINGS: 'campus_health_settings'
};

export const initializeStorage = () => {
  if (!localStorage.getItem(KEYS.APPOINTMENTS)) {
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(INITIAL_APPOINTMENTS));
  }
  if (!localStorage.getItem(KEYS.EMERGENCIES)) {
    localStorage.setItem(KEYS.EMERGENCIES, JSON.stringify(INITIAL_EMERGENCIES));
  }
  if (!localStorage.getItem(KEYS.DOCTORS)) {
    localStorage.setItem(KEYS.DOCTORS, JSON.stringify(INITIAL_DOCTORS));
  }
  if (!localStorage.getItem(KEYS.STUDENTS)) {
    localStorage.setItem(KEYS.STUDENTS, JSON.stringify(INITIAL_STUDENTS));
  }
  if (!localStorage.getItem(KEYS.TEAMS)) {
    localStorage.setItem(KEYS.TEAMS, JSON.stringify(INITIAL_RESPONSE_TEAMS));
  }
  if (!localStorage.getItem(KEYS.RESOURCES)) {
    localStorage.setItem(KEYS.RESOURCES, JSON.stringify(INITIAL_RESOURCES));
  }
  if (!localStorage.getItem(KEYS.NOTIFICATIONS)) {
    localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(INITIAL_NOTIFICATIONS));
  }
  if (!localStorage.getItem(KEYS.SETTINGS)) {
    const defaultSettings = {
      campusName: 'Horizon State University Campus Health Center',
      clinicHours: 'Mon - Fri: 8:00 AM - 6:00 PM | Sat: 9:00 AM - 2:00 PM',
      emergencyPhone: '+1 (555) 911-CAMPUS',
      urgentCareLocation: 'Health Services Building A, North Central Campus',
      allowOnlineBooking: true,
      maintenanceMode: false
    };
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(defaultSettings));
  }
};

// Generic storage helpers
export const getItem = (key, fallback = []) => {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch (err) {
    console.error(`Error reading ${key} from localStorage:`, err);
    return fallback;
  }
};

export const setItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error writing ${key} to localStorage:`, err);
  }
};

// Auth helpers
export const getStoredAuth = () => {
  try {
    const val = localStorage.getItem(KEYS.AUTH);
    return val ? JSON.parse(val) : null;
  } catch (e) {
    return null;
  }
};

export const setStoredAuth = (user) => {
  if (!user) {
    localStorage.removeItem(KEYS.AUTH);
  } else {
    localStorage.setItem(KEYS.AUTH, JSON.stringify(user));
  }
};

// Appointments
export const getStoredAppointments = () => getItem(KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS);
export const saveAppointments = (appointments) => setItem(KEYS.APPOINTMENTS, appointments);

// Emergencies
export const getStoredEmergencies = () => getItem(KEYS.EMERGENCIES, INITIAL_EMERGENCIES);
export const saveEmergencies = (emergencies) => setItem(KEYS.EMERGENCIES, emergencies);

// Doctors
export const getStoredDoctors = () => getItem(KEYS.DOCTORS, INITIAL_DOCTORS);
export const saveDoctors = (docs) => setItem(KEYS.DOCTORS, docs);

// Students
export const getStoredStudents = () => getItem(KEYS.STUDENTS, INITIAL_STUDENTS);
export const saveStudents = (students) => setItem(KEYS.STUDENTS, students);

// Teams
export const getStoredTeams = () => getItem(KEYS.TEAMS, INITIAL_RESPONSE_TEAMS);
export const saveTeams = (teams) => setItem(KEYS.TEAMS, teams);

// Notifications
export const getStoredNotifications = () => getItem(KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
export const saveNotifications = (notifications) => setItem(KEYS.NOTIFICATIONS, notifications);

// Resources
export const getStoredResources = () => getItem(KEYS.RESOURCES, INITIAL_RESOURCES);

// Settings
export const getStoredSettings = () => getItem(KEYS.SETTINGS, {});
export const saveSettings = (settings) => setItem(KEYS.SETTINGS, settings);

export { KEYS };
