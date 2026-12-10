// Mock data for Campus Health Services and Emergency Response Coordination Platform

export const INITIAL_SERVICES = [
  {
    id: 'general-consultation',
    name: 'General Consultation',
    icon: 'Stethoscope',
    description: 'Diagnosis and treatment for acute illnesses, minor injuries, routine physicals, and ongoing preventive care.',
    location: 'Clinic Block A - Ground Floor',
    avgWait: '15 mins',
    popular: true,
    badgeColor: 'blue'
  },
  {
    id: 'mental-health',
    name: 'Mental Health Counseling',
    icon: 'HeartHandshake',
    description: 'Confidential individual counseling, stress management, crisis debriefing, and psychological wellness support.',
    location: 'Wellness Center - 2nd Floor',
    avgWait: 'Same-day triage',
    popular: true,
    badgeColor: 'purple'
  },
  {
    id: 'dental-care',
    name: 'Dental Care',
    icon: 'Smile',
    description: 'Oral hygiene examinations, dental cleanings, cavity treatments, emergency toothache relief, and mouthguards.',
    location: 'Clinic Block B - Suite 201',
    avgWait: '25 mins',
    popular: false,
    badgeColor: 'teal'
  },
  {
    id: 'first-aid',
    name: 'First Aid & Urgent Care',
    icon: 'ShieldAlert',
    description: 'Immediate care for cuts, burns, sprains, allergic reactions, dehydration, and athletic injuries.',
    location: 'Emergency Triage Bay - Central',
    avgWait: 'Immediate',
    popular: true,
    badgeColor: 'red'
  },
  {
    id: 'vaccination',
    name: 'Vaccination & Immunization',
    icon: 'Syringe',
    description: 'Annual influenza shots, travel vaccines, COVID-19 boosters, HPV, and mandatory university immunization checks.',
    location: 'Preventive Care Wing - Room 102',
    avgWait: '10 mins',
    popular: false,
    badgeColor: 'green'
  },
  {
    id: 'physiotherapy',
    name: 'Physiotherapy & Rehab',
    icon: 'Activity',
    description: 'Post-injury rehabilitation, ergonomic posture assessments, sports recovery therapy, and joint mobility treatment.',
    location: 'Athletic Wellness Center',
    avgWait: '30 mins',
    popular: false,
    badgeColor: 'orange'
  },
  {
    id: 'nutrition',
    name: 'Nutrition Consultation',
    icon: 'Apple',
    description: 'Personalized dietary planning, dining hall guidance, sports fueling, eating disorder recovery, and nutrient deficiency testing.',
    location: 'Wellness Center - Room 310',
    avgWait: '20 mins',
    popular: false,
    badgeColor: 'emerald'
  },
  {
    id: 'womens-health',
    name: "Women's Health",
    icon: 'UserCheck',
    description: 'Routine gynecological care, reproductive counseling, contraceptive advice, menstrual health, and wellness screenings.',
    location: 'Clinic Block A - Suite 305',
    avgWait: '20 mins',
    popular: true,
    badgeColor: 'pink'
  }
];

export const INITIAL_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Sarah Mitchell, MD',
    email: 'dr.sarah@campus.edu',
    title: 'Lead Campus Physician',
    serviceId: 'general-consultation',
    serviceName: 'General Consultation',
    specialization: 'Family & Adolescent Medicine',
    experience: '11 years',
    rating: 4.9,
    reviewCount: 142,
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face',
    room: 'Clinic Block A - Room 104',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    timeSlots: ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM'],
    bio: 'Specializing in young adult preventative healthcare, immune health, and academic lifestyle balance.'
  },
  {
    id: 'doc-2',
    name: 'Dr. Marcus Reynolds, PsyD',
    email: 'dr.marcus@campus.edu',
    title: 'Senior Clinical Psychologist',
    serviceId: 'mental-health',
    serviceName: 'Mental Health Counseling',
    specialization: 'Cognitive Behavioral Therapy & Academic Anxiety',
    experience: '9 years',
    rating: 4.95,
    reviewCount: 210,
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop&crop=face',
    room: 'Wellness Center - Room 204',
    availableDays: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
    timeSlots: ['09:30 AM', '11:00 AM', '01:30 PM', '03:00 PM', '04:30 PM'],
    bio: 'Dedicated to helping university students navigate exam stress, depression, imposter syndrome, and adjustment.'
  },
  {
    id: 'doc-3',
    name: 'Dr. Anita Desai, DDS',
    email: 'dr.anita@campus.edu',
    title: 'Campus Dental Specialist',
    serviceId: 'dental-care',
    serviceName: 'Dental Care',
    specialization: 'Preventive Dentistry & Oral Surgery',
    experience: '8 years',
    rating: 4.85,
    reviewCount: 98,
    avatar: 'https://images.unsplash.com/photo-1594824813589-9a2c3eb14df0?w=300&h=300&fit=crop&crop=face',
    room: 'Clinic Block B - Suite 201',
    availableDays: ['Tuesday', 'Wednesday', 'Thursday'],
    timeSlots: ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM'],
    bio: 'Passionate about gentle preventive dental treatments and student athlete mouth injury prevention.'
  },
  {
    id: 'doc-4',
    name: 'Nurse Practitioner David Chen',
    email: 'david.chen@campus.edu',
    title: 'Urgent Care & Triage Specialist',
    serviceId: 'first-aid',
    serviceName: 'First Aid & Urgent Care',
    specialization: 'Emergency Trauma & Acute First Aid',
    experience: '12 years',
    rating: 4.9,
    reviewCount: 167,
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&h=300&fit=crop&crop=face',
    room: 'Emergency Triage Bay 1',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    timeSlots: ['08:30 AM', '10:00 AM', '11:30 AM', '01:30 PM', '03:00 PM', '04:30 PM'],
    bio: 'Certified emergency medical nurse handling acute sports injuries, suture management, and campus rapid response.'
  },
  {
    id: 'doc-5',
    name: 'Dr. Elena Rostova, MD',
    email: 'dr.elena@campus.edu',
    title: 'Immunology & Infectious Disease Lead',
    serviceId: 'vaccination',
    serviceName: 'Vaccination & Immunization',
    specialization: 'Vaccinology & Travel Health',
    experience: '14 years',
    rating: 4.88,
    reviewCount: 114,
    avatar: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300&h=300&fit=crop&crop=face',
    room: 'Preventive Care Wing - Room 102',
    availableDays: ['Monday', 'Tuesday', 'Thursday'],
    timeSlots: ['09:00 AM', '11:00 AM', '02:00 PM', '03:30 PM'],
    bio: 'Oversees university immunization mandates, exchange student health clearances, and seasonal flu drives.'
  },
  {
    id: 'doc-6',
    name: 'Jordan Taylor, PT, DPT',
    email: 'jordan.taylor@campus.edu',
    title: 'Head Campus Physical Therapist',
    serviceId: 'physiotherapy',
    serviceName: 'Physiotherapy & Rehab',
    specialization: 'Orthopedic & Sports Physical Therapy',
    experience: '7 years',
    rating: 4.92,
    reviewCount: 89,
    avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face',
    room: 'Athletic Center - Rehab Room 3',
    availableDays: ['Monday', 'Wednesday', 'Friday'],
    timeSlots: ['10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'],
    bio: 'Treats posture strain from long computer study hours, intramural sports injuries, and spine rehabilitation.'
  },
  {
    id: 'doc-7',
    name: 'Chloe Bennett, MS, RD',
    email: 'chloe.bennett@campus.edu',
    title: 'Registered Campus Dietitian',
    serviceId: 'nutrition',
    serviceName: 'Nutrition Consultation',
    specialization: 'Student Nutritional Wellness & Food Allergies',
    experience: '6 years',
    rating: 4.87,
    reviewCount: 76,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face',
    room: 'Wellness Center - Room 310',
    availableDays: ['Tuesday', 'Wednesday', 'Thursday'],
    timeSlots: ['09:30 AM', '11:00 AM', '01:30 PM', '03:00 PM'],
    bio: 'Helping students build sustainable meal habits on a college budget and managing food allergies in dorm dining.'
  },
  {
    id: 'doc-8',
    name: 'Dr. Maya Patel, MD, FACOG',
    email: 'dr.maya@campus.edu',
    title: 'Women’s Health Specialist',
    serviceId: 'womens-health',
    serviceName: "Women's Health",
    specialization: 'Gynecology & Reproductive Health',
    experience: '13 years',
    rating: 4.96,
    reviewCount: 188,
    avatar: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=300&h=300&fit=crop&crop=face',
    room: 'Clinic Block A - Suite 305',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
    timeSlots: ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'],
    bio: 'Compassionate care for women’s wellness, hormonal health, preventive screenings, and confidential consultations.'
  }
];

export const INITIAL_STUDENTS = [
  {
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
  },
  {
    id: 'stu-2',
    name: 'Liam Vance',
    email: 'liam.vance@campus.edu',
    studentId: 'STU-2024-5219',
    role: 'Student',
    phone: '+1 (555) 443-8901',
    department: 'Business Administration',
    year: '2nd Year (Sophomore)',
    dob: '2004-03-21',
    bloodGroup: 'A+',
    allergies: 'None',
    chronicConditions: 'None',
    emergencyContact: {
      name: 'Robert Vance',
      relationship: 'Father',
      phone: '+1 (555) 443-8900'
    },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face'
  },
  {
    id: 'stu-3',
    name: 'Zoe Washington',
    email: 'zoe.w@campus.edu',
    studentId: 'STU-2023-1194',
    role: 'Student',
    phone: '+1 (555) 789-1234',
    department: 'Biomedical Sciences',
    year: '4th Year (Senior)',
    dob: '2002-11-09',
    bloodGroup: 'B-',
    allergies: 'Latex',
    chronicConditions: 'None',
    emergencyContact: {
      name: 'Grace Washington',
      relationship: 'Sister',
      phone: '+1 (555) 789-9999'
    },
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop&crop=face'
  }
];

export const INITIAL_COORDINATORS = [
  {
    id: 'coord-1',
    name: 'Marcus Vance',
    email: 'coordinator@campus.edu',
    coordId: 'COORD-102',
    role: 'Emergency Coordinator',
    phone: '+1 (555) 888-0199',
    department: 'Campus Safety & Emergency Operations',
    shift: 'Day Triage Command (08:00 - 18:00)',
    radioChannel: 'Tac-4 Central',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face'
  }
];

export const INITIAL_ADMINS = [
  {
    id: 'admin-1',
    name: 'Dean Eleanor Hayes',
    email: 'admin@campus.edu',
    adminId: 'ADMIN-001',
    role: 'Administrator',
    title: 'Director of University Health & Safety',
    phone: '+1 (555) 999-4321',
    department: 'Division of Student Affairs',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&h=300&fit=crop&crop=face'
  }
];

export const INITIAL_RESPONSE_TEAMS = [
  {
    id: 'team-alpha',
    name: 'Paramedic Unit Alpha',
    lead: 'Officer Brenda Scott, EMT-P',
    type: 'Medical Rapid Response',
    membersCount: 3,
    vehicle: 'Campus Ambulance 1',
    radio: 'Tac-1 Medical',
    currentZone: 'North Campus Quad',
    status: 'Responding',
    activeIncidents: 1,
    contact: '+1 (555) 019-1001'
  },
  {
    id: 'team-bravo',
    name: 'Campus First Aid Team Bravo',
    lead: 'Paramedic Tyler Cruz',
    type: 'First Aid & Triage',
    membersCount: 2,
    vehicle: 'Electric Rapid Response Cart 3',
    radio: 'Tac-2 First Aid',
    currentZone: 'Student Union Plaza',
    status: 'Available',
    activeIncidents: 0,
    contact: '+1 (555) 019-1002'
  },
  {
    id: 'team-delta',
    name: 'Mental Health Crisis Response Delta',
    lead: 'Counselor Maya Lin, LCSW',
    type: 'Psychological Crisis Intervention',
    membersCount: 2,
    vehicle: 'Mobile Support Unit 2',
    radio: 'Tac-3 Crisis',
    currentZone: 'Wellness Pavilion',
    status: 'Available',
    activeIncidents: 0,
    contact: '+1 (555) 019-1003'
  },
  {
    id: 'team-security',
    name: 'Campus Safety Patrol Charlie',
    lead: 'Sgt. Kenneth Morris',
    type: 'Security & Site Perimeter',
    membersCount: 4,
    vehicle: 'Patrol Cruiser 5',
    radio: 'Tac-4 Security',
    currentZone: 'Athletic Field & Science Quad',
    status: 'Available',
    activeIncidents: 0,
    contact: '+1 (555) 019-1004'
  }
];

export const INITIAL_APPOINTMENTS = [
  {
    id: 'APT-2026-9281',
    studentId: 'STU-2024-8841',
    studentName: 'Alex Rivera',
    studentEmail: 'student@campus.edu',
    studentPhone: '+1 (555) 234-5678',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Mitchell, MD',
    doctorTitle: 'Lead Campus Physician',
    serviceId: 'general-consultation',
    serviceName: 'General Consultation',
    date: '2026-09-18',
    time: '10:00 AM',
    type: 'In-person',
    status: 'Confirmed',
    reason: 'Persistent seasonal allergy symptoms and sinus headache',
    symptoms: 'Nasal congestion, mild fever for 2 days, headache behind eyes.',
    location: 'Clinic Block A - Room 104',
    createdAt: '2026-09-12T10:30:00.000Z',
    notes: ''
  },
  {
    id: 'APT-2026-8812',
    studentId: 'STU-2024-8841',
    studentName: 'Alex Rivera',
    studentEmail: 'student@campus.edu',
    studentPhone: '+1 (555) 234-5678',
    doctorId: 'doc-2',
    doctorName: 'Dr. Marcus Reynolds, PsyD',
    doctorTitle: 'Senior Clinical Psychologist',
    serviceId: 'mental-health',
    serviceName: 'Mental Health Counseling',
    date: '2026-09-21',
    time: '01:30 PM',
    type: 'Online consultation',
    status: 'Upcoming',
    reason: 'Midterm exam stress and sleep cycle management',
    symptoms: 'Difficulty falling asleep, daytime fatigue, concentration strain.',
    location: 'Telehealth Portal (Zoom Secure)',
    createdAt: '2026-09-11T14:15:00.000Z',
    notes: ''
  },
  {
    id: 'APT-2026-7734',
    studentId: 'STU-2024-8841',
    studentName: 'Alex Rivera',
    studentEmail: 'student@campus.edu',
    studentPhone: '+1 (555) 234-5678',
    doctorId: 'doc-5',
    doctorName: 'Dr. Elena Rostova, MD',
    doctorTitle: 'Immunology Lead',
    serviceId: 'vaccination',
    serviceName: 'Vaccination & Immunization',
    date: '2026-08-25',
    time: '11:00 AM',
    type: 'In-person',
    status: 'Completed',
    reason: 'Annual University Flu Vaccination booster',
    symptoms: 'None - preventive immunization',
    location: 'Preventive Care Wing - Room 102',
    createdAt: '2026-08-20T09:00:00.000Z',
    notes: 'Administered 2026 Quadrivalent Influenza shot in left deltoid. Patient tolerated well with zero immediate adverse reactions.'
  },
  {
    id: 'APT-2026-6541',
    studentId: 'STU-2024-8841',
    studentName: 'Alex Rivera',
    studentEmail: 'student@campus.edu',
    studentPhone: '+1 (555) 234-5678',
    doctorId: 'doc-3',
    doctorName: 'Dr. Anita Desai, DDS',
    doctorTitle: 'Campus Dental Specialist',
    serviceId: 'dental-care',
    serviceName: 'Dental Care',
    date: '2026-08-10',
    time: '02:30 PM',
    type: 'In-person',
    status: 'Cancelled',
    reason: 'Routine 6-month dental checkup',
    symptoms: 'None',
    location: 'Clinic Block B - Suite 201',
    createdAt: '2026-08-01T16:00:00.000Z',
    notes: 'Cancelled by student due to conflicting engineering mid-semester lab.'
  },
  {
    id: 'APT-2026-5120',
    studentId: 'STU-2024-5219',
    studentName: 'Liam Vance',
    studentEmail: 'liam.vance@campus.edu',
    studentPhone: '+1 (555) 443-8901',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Mitchell, MD',
    doctorTitle: 'Lead Campus Physician',
    serviceId: 'general-consultation',
    serviceName: 'General Consultation',
    date: '2026-09-13',
    time: '11:30 AM',
    type: 'In-person',
    status: 'Upcoming',
    reason: 'Throat irritation and dry cough',
    symptoms: 'Scratchy throat, slight hoarseness, dry cough for 3 days.',
    location: 'Clinic Block A - Room 104',
    createdAt: '2026-09-12T16:40:00.000Z',
    notes: ''
  },
  {
    id: 'APT-2026-4903',
    studentId: 'STU-2023-1194',
    studentName: 'Zoe Washington',
    studentEmail: 'zoe.w@campus.edu',
    studentPhone: '+1 (555) 789-1234',
    doctorId: 'doc-6',
    doctorName: 'Jordan Taylor, PT, DPT',
    doctorTitle: 'Head Campus Physical Therapist',
    serviceId: 'physiotherapy',
    serviceName: 'Physiotherapy & Rehab',
    date: '2026-09-14',
    time: '02:00 PM',
    type: 'In-person',
    status: 'Confirmed',
    reason: 'Ankle sprain rehabilitation follow-up from varsity soccer',
    symptoms: 'Mild swelling on lateral malleolus, recovering range of motion.',
    location: 'Athletic Center - Rehab Room 3',
    createdAt: '2026-09-10T11:20:00.000Z',
    notes: ''
  }
];

export const INITIAL_EMERGENCIES = [
  {
    id: 'EMG-8492',
    studentName: 'Julian Santos',
    studentId: 'STU-2025-3410',
    phone: '+1 (555) 321-7788',
    location: 'Science Library - 3rd Floor Quiet Study Wing, Desk 42',
    zone: 'Library & Academic Quad',
    emergencyType: 'Medical Emergency',
    severity: 'Critical',
    description: 'Student suddenly felt severe shortness of breath, dizziness, and tightness in chest. Conscious but unable to stand.',
    status: 'Responding',
    assignedTeam: 'Paramedic Unit Alpha',
    assignedTeamId: 'team-alpha',
    estimatedResponseTime: '3-4 mins',
    reportedAt: '2026-09-13T12:45:00.000Z',
    timeline: [
      { step: 'Emergency Request Created', time: '12:45 PM', completed: true, details: 'Student triggered mobile emergency alert with location sharing.' },
      { step: 'Coordinator Notified', time: '12:46 PM', completed: true, details: 'Central Safety Dispatcher Marcus Vance received alert.' },
      { step: 'Response Team Assigned', time: '12:47 PM', completed: true, details: 'Assigned Paramedic Unit Alpha with AED and emergency oxygen.' },
      { step: 'Team En Route', time: '12:48 PM', completed: true, details: 'Ambulance 1 moving toward Science Library North Access.' },
      { step: 'Assistance Provided', time: 'Pending', completed: false, details: 'On-scene medical assessment and triage in progress.' }
    ],
    notes: 'Oxygen kit dispatched. Library building security supervisor alerted to open freight elevator.'
  },
  {
    id: 'EMG-8419',
    studentName: 'Chloe Lin',
    studentId: 'STU-2024-9012',
    phone: '+1 (555) 432-6655',
    location: 'Engineering Hall 2 - Robotics Workshop Lab 108',
    zone: 'Engineering & Tech Complex',
    emergencyType: 'Accident/Injury',
    severity: 'High',
    description: 'Deep hand laceration while handling aluminum fabrication tools. Significant bleeding, student is applying direct pressure.',
    status: 'Assigned',
    assignedTeam: 'Campus First Aid Team Bravo',
    assignedTeamId: 'team-bravo',
    estimatedResponseTime: '4-6 mins',
    reportedAt: '2026-09-13T12:52:00.000Z',
    timeline: [
      { step: 'Emergency Request Created', time: '12:52 PM', completed: true, details: 'Lab TA submitted urgent medical first-aid dispatch.' },
      { step: 'Coordinator Notified', time: '12:53 PM', completed: true, details: 'Triage desk logged high-priority laceration incident.' },
      { step: 'Response Team Assigned', time: '12:54 PM', completed: true, details: 'Assigned Campus First Aid Team Bravo.' },
      { step: 'Team En Route', time: 'Pending', completed: false, details: 'Cart 3 dispatched across central concourse.' },
      { step: 'Assistance Provided', time: 'Pending', completed: false, details: 'Wound dressing and transfer to urgent care clinic.' }
    ],
    notes: 'Hemostatic gauze and pressure bandages en route.'
  },
  {
    id: 'EMG-8355',
    studentName: 'Marcus Bradley',
    studentId: 'STU-2023-7182',
    phone: '+1 (555) 678-3344',
    location: 'Dormitory Quad B - Willow Hall 4th Floor Lounge',
    zone: 'Residential Village',
    emergencyType: 'Mental Health Crisis',
    severity: 'High',
    description: 'Student experiencing severe panic attack and hyperventilation, requested crisis counselor assistance.',
    status: 'Resolved',
    assignedTeam: 'Mental Health Crisis Response Delta',
    assignedTeamId: 'team-delta',
    estimatedResponseTime: 'Resolved',
    reportedAt: '2026-09-13T09:15:00.000Z',
    timeline: [
      { step: 'Emergency Request Created', time: '09:15 AM', completed: true, details: 'Emergency crisis alert logged.' },
      { step: 'Coordinator Notified', time: '09:16 AM', completed: true, details: 'Coordinator assigned crisis mental health team.' },
      { step: 'Response Team Assigned', time: '09:17 AM', completed: true, details: 'Counselor Maya Lin and mobile peer unit dispatched.' },
      { step: 'Team En Route', time: '09:19 AM', completed: true, details: 'Arrived at Willow Hall.' },
      { step: 'Assistance Provided', time: '09:42 AM', completed: true, details: 'De-escalation successful, vitals stable, scheduled with counseling clinic.' }
    ],
    notes: 'Student safely supported by counselor. Follow-up consultation scheduled for Tuesday.'
  }
];

export const INITIAL_RESOURCES = [
  {
    id: 'res-1',
    category: 'Mental Health',
    title: 'Managing Academic Burnout & Midterm Exam Anxiety',
    readTime: '4 min read',
    description: 'Evidence-based cognitive reframing techniques, breathing grounding exercises, and steps to overcome chronic study fatigue.',
    badgeColor: 'purple',
    content: `### Understanding Academic Burnout
Academic burnout is a state of physical, emotional, and mental exhaustion caused by prolonged and chronic study stress. Symptoms often include chronic exhaustion, cynical feelings towards coursework, and diminishing academic performance.

#### Practical Daily Strategies:
1. **The 50/10 Rule**: Study with deep focus for 50 minutes, then take a full 10-minute disconnection break away from all screens.
2. **Box Breathing**: Inhale for 4 seconds, hold for 4 seconds, exhale for 4 seconds, hold for 4 seconds. Repeat 4 times when feeling overwhelmed.
3. **Task Chunking**: Break large syllabi into micro-deliverables of 30 minutes each to regain momentum.
4. **Campus Walk**: 15 minutes of natural sunlight and gentle movement lowers salivary cortisol levels by up to 22%.

*If stress feels unmanageable, walk in to the Campus Wellness Center (2nd floor) or call the 24/7 Peer Support Hotline at extension 4444.*`
  },
  {
    id: 'res-2',
    category: 'Sleep',
    title: 'The College Sleep Optimization Blueprint',
    readTime: '5 min read',
    description: 'How optimizing circadian rhythm improves GPA, athletic recovery, and immune defenses without giving up campus social life.',
    badgeColor: 'blue',
    content: `### Sleep as Academic Performance Fuel
Sleep is when your brain cleans neurotoxic waste products via the glymphatic system and cements declarative memory formed during study sessions.

#### Actionable Sleep Hygiene Protocols:
- **Consistent Wake Time**: Anchor your circadian rhythm by waking up within a 30-minute window every single day.
- **Blue Light Dimming**: Install night-shift blue filters on phones and laptops after 9:00 PM.
- **Dorm Temperature**: The human body drops 1-2 degrees Fahrenheit during optimal deep sleep. Keep your room around 65-68°F (18-20°C).
- **Caffeine Curfew**: Caffeine has an average half-life of 5-7 hours. Cut off pre-workout or espresso drinks after 2:00 PM.`
  },
  {
    id: 'res-3',
    category: 'Nutrition',
    title: 'Fueling Your Brain: Budget-Friendly Dining Hall Nutrition',
    readTime: '6 min read',
    description: 'How to build balanced plates at campus dining halls for sustained mental clarity and steady blood sugar.',
    badgeColor: 'emerald',
    content: `### The 3-Component Campus Plate Formula
Avoid post-lunch brain fog by balancing macronutrients:
1. **Quality Protein (Palm Size)**: Grilled chicken, baked tofu, boiled eggs, or lentil stews.
2. **Complex Fibrous Carbohydrates (Fist Size)**: Brown rice, sweet potatoes, quinoa, whole grain oats.
3. **Micronutrient Greens (Two Hands)**: Steamed broccoli, spinach, carrots, mixed bell peppers.

#### Dorm Room Pantry Essentials:
- Canned tuna/salmon, raw almonds and walnuts
- Rolled oats with chia seeds and cinnamon
- Greek yogurt and frozen berries
- Peanut butter with whole-wheat crackers`
  },
  {
    id: 'res-4',
    category: 'First Aid',
    title: 'Campus First Aid Essentials: Sprains, Burns, and Cuts',
    readTime: '7 min read',
    description: 'Step-by-step guidance on handling emergency cuts, laboratory chemical splashes, and athletic ankle injuries before professional help arrives.',
    badgeColor: 'red',
    content: `### Immediate Emergency Interventions
*Always call Campus Emergency Dispatch immediately for severe trauma, loss of consciousness, or heavy bleeding.*

#### The P.R.I.C.E Protocol for Acute Sprains:
- **P - Protect**: Remove from play, prevent further weight-bearing.
- **R - Rest**: Avoid strenuous movement for 48 hours.
- **I - Ice**: Apply wrapped cold pack 15 minutes on, 45 minutes off.
- **C - Compress**: Wrap lightly with elastic crepe bandage (never so tight as to cause numbness).
- **E - Elevate**: Prop injured ankle/wrist above heart level to decrease lymphatic pooling.

#### Chemical Splashes:
Immediately rinse eye or skin at nearest campus emergency eyewash station for a continuous 15 minutes while shouting for laboratory TA assistance.`
  },
  {
    id: 'res-5',
    category: 'Stress Management',
    title: 'Mindfulness & Somatic Grounding for High-Pressure Exams',
    readTime: '3 min read',
    description: 'Quick somatic grounding tools you can discretely do at your classroom desk when sudden panic strikes.',
    badgeColor: 'teal',
    content: `### The 5-4-3-2-1 Sensory Grounding Technique
When panic activates your sympathetic nervous system, gently bring focus back to the present room:
- **5 Things You Can See**: Look for small details (a clock hand, wood grain on the desk, a leaf outside).
- **4 Things You Can Touch**: Feel your shoes on the floor, your pen between fingers, fabric of your shirt.
- **3 Things You Can Hear**: The air conditioner hum, distant footsteps, your own steady breath.
- **2 Things You Can Smell**: The scent of your notebook, fresh morning air.
- **1 Thing You Can Taste**: Sip of cool water or mint gum.`
  },
  {
    id: 'res-6',
    category: 'Sexual Health',
    title: 'Comprehensive Sexual Health, STI Prevention & Consent',
    readTime: '5 min read',
    description: 'Confidential campus clinic testing, barrier methods, HPV vaccinations, and reproductive counseling resources.',
    badgeColor: 'pink',
    content: `### Confidentiality Guarantee
Campus Health Services provides 100% confidential sexual and reproductive health consultations. Medical records are protected under FERPA/HIPAA and are never shared with academic departments or parents.

#### Services Available:
- Free barrier contraceptives and dental dams in all clinic lobbies and student union bathrooms.
- Routine confidential STI screenings (HIV, Chlamydia, Gonorrhea, Syphilis) with 24-hour turnaround.
- PrEP / PEP consultations and emergency contraception availability.
- HPV vaccination series (Gardasil-9) available at the immunization wing.`
  },
  {
    id: 'res-7',
    category: 'Fitness',
    title: 'Ergonomics for Programmers & Heavy Study Sessions',
    readTime: '4 min read',
    description: 'Prevent neck pain, carpal tunnel strain, and lower back fatigue with desk ergonomics and stretching routines.',
    badgeColor: 'orange',
    content: `### Tech Neck & Desk Posture Prevention
Prolonged slouching angles the cervical spine forward, multiplying the perceived gravitational weight on neck muscles by up to 500%.

#### 3 Key Adjustments:
1. **Monitor Height**: The top third of your computer screen should align with eye level. Use a laptop riser and external keyboard.
2. **Elbow 90-Degree Angle**: Rest forearms parallel to the floor; do not reach up to high desks.
3. **Chin Tucks & Thoracic Extensions**: Every hour, pull your chin straight back as if making a double chin, hold for 5 seconds. Repeat 5 times to reset cervical curvature.`
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Appointment Confirmed',
    message: 'Your General Consultation appointment with Dr. Sarah Mitchell on Sept 18 at 10:00 AM is confirmed.',
    timestamp: '2026-09-12T10:30:00.000Z',
    type: 'appointment',
    read: false,
    roleTarget: 'Student'
  },
  {
    id: 'notif-2',
    title: 'Emergency Team Dispatched',
    message: 'Paramedic Unit Alpha was dispatched to Science Library 3rd Floor (Request EMG-8492).',
    timestamp: '2026-09-13T12:47:00.000Z',
    type: 'emergency',
    read: false,
    roleTarget: 'Coordinator'
  },
  {
    id: 'notif-3',
    title: 'Consultation Completed',
    message: 'Consultation summary and notes added for your flu immunization visit with Dr. Elena Rostova.',
    timestamp: '2026-08-25T11:45:00.000Z',
    type: 'appointment',
    read: true,
    roleTarget: 'Student'
  },
  {
    id: 'notif-4',
    title: 'New Patient Scheduled',
    message: 'Alex Rivera booked a General Consultation slot for Sept 18 at 10:00 AM.',
    timestamp: '2026-09-12T10:30:00.000Z',
    type: 'staff',
    read: false,
    roleTarget: 'Healthcare Staff'
  },
  {
    id: 'notif-5',
    title: 'Campus Health Notice',
    message: 'Free seasonal flu shots available this week at the Preventive Care Wing. Walk-ins welcomed.',
    timestamp: '2026-09-10T08:00:00.000Z',
    type: 'system',
    read: true,
    roleTarget: 'All'
  }
];

export const CAMPUS_LOCATIONS = [
  { name: 'Science Library - 3rd Floor Quiet Zone', zone: 'North Academic Quad', gps: '37.4275° N, 122.1697° W' },
  { name: 'Student Union - North Concourse Plaza', zone: 'Central Campus', gps: '37.4260° N, 122.1705° W' },
  { name: 'Engineering Hall 2 - Robotics Lab 108', zone: 'Tech Complex', gps: '37.4290° N, 122.1720° W' },
  { name: 'Dormitory Quad B - Willow Hall 4th Floor', zone: 'Residential Village', gps: '37.4245° N, 122.1680° W' },
  { name: 'Recreation & Athletic Center - Gymnasium', zone: 'South Athletics', gps: '37.4230° N, 122.1735° W' },
  { name: 'Dining Commons South - Main Dining Hall', zone: 'Residential Village', gps: '37.4240° N, 122.1665° W' },
  { name: 'Health Services Clinic Block A', zone: 'Central Medical Wing', gps: '37.4265° N, 122.1688° W' },
  { name: 'Chemistry & Biology Lab Annex 3', zone: 'Science Complex', gps: '37.4282° N, 122.1712° W' }
];

export const DEMO_ACCOUNTS = {
  student: {
    email: 'student@campus.edu',
    password: 'password123',
    role: 'Student',
    name: 'Alex Rivera',
    id: 'STU-2024-8841',
    description: 'Junior CS Major with active appointment & medical history'
  },
  staff: {
    email: 'dr.sarah@campus.edu',
    password: 'password123',
    role: 'Healthcare Staff',
    name: 'Dr. Sarah Mitchell, MD',
    id: 'STAFF-401',
    description: 'Lead Campus Physician with patient queue & consultation notes'
  },
  coordinator: {
    email: 'coordinator@campus.edu',
    password: 'password123',
    role: 'Emergency Coordinator',
    name: 'Marcus Vance',
    id: 'COORD-102',
    description: 'Central Triage & Dispatch Officer managing active campus alerts'
  },
  admin: {
    email: 'admin@campus.edu',
    password: 'password123',
    role: 'Administrator',
    name: 'Dean Eleanor Hayes',
    id: 'ADMIN-001',
    description: 'Director of University Health with platform KPIs, analytics & user management'
  }
};
