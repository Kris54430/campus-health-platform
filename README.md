# Campus Health Services Scheduling & Emergency Response Coordination Platform

A responsive React + Vite web application for university campus health appointment scheduling, clinic operations, and simulated emergency response coordination.

> **Emergency Safety Disclaimer:** For life-threatening emergencies, dial your local emergency services (e.g., `911`) immediately. This platform is an academic/demonstration scheduling and coordination simulation and does **not** provide real emergency medical or dispatch services.

---

## Tech Stack

- **Frontend:** React 18, React Router DOM v6
- **Build Tool:** Vite 5
- **Icons & Styling:** `lucide-react`, custom CSS3 design system with Light & Dark themes
- **Persistence:** Client-side `localStorage` with pre-seeded demo data

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Local Setup

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Demo Accounts

Use the **1-Click Demo Login** cards on `/login` or enter these demo credentials manually (you can also switch roles anytime from the top navbar):

| Role | Email | Password | Persona | Default Route |
| :--- | :--- | :--- | :--- | :--- |
| **Student** | `student@campus.edu` | `password123` | Alex Rivera (`STU-2024-8841`) | `/student/dashboard` |
| **Healthcare Staff** | `dr.sarah@campus.edu` | `password123` | Dr. Sarah Mitchell, MD (`STAFF-401`) | `/staff/dashboard` |
| **Emergency Coordinator** | `coordinator@campus.edu` | `password123` | Marcus Vance (`COORD-102`) | `/coordinator/dashboard` |
| **Administrator** | `admin@campus.edu` | `password123` | Dean Eleanor Hayes (`ADMIN-001`) | `/admin/dashboard` |

---

## Key Features & Routes

- **Public:** Landing page (`/`), Login (`/login`), Registration (`/register`)
- **Student Portal (`/student`):** Dashboard, 4-step Appointment Booking Wizard (`/student/book-appointment`), My Appointments (`/student/appointments`), Simulated Emergency SOS & Map (`/student/emergency`), Health Resources (`/student/resources`), Profile (`/student/profile`), Notifications (`/student/notifications`)
- **Healthcare Staff Portal (`/staff`):** Clinical Dashboard, Appointment Queue (`/staff/appointments`), Patient Dossiers (`/staff/patients`), Staff Profile (`/staff/profile`)
- **Emergency Coordinator Portal (`/coordinator`):** Operations Dashboard, Emergency Requests (`/coordinator/emergencies`), Response Teams (`/coordinator/teams`), Incident Reports (`/coordinator/reports`)
- **Administrator Portal (`/admin`):** Analytics Dashboard, Users (`/admin/users`), All Appointments (`/admin/appointments`), Staff Directory (`/admin/staff`), Emergencies (`/admin/emergencies`), Reports (`/admin/reports`), Settings (`/admin/settings`)
