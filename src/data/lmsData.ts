// ============================================================
// ATAL INNOVATION ACADEMY - LMS DATA & TYPES
// ============================================================

export const IMAGES = {
  hero: 'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871452686_2f8bc859.jpg',
  logo: 'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871607341_8b7a0b6b.jpg',
  studios: {
    virtualProduction: 'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871519796_9180dd19.jpg',
    motionCapture: 'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871533458_54ce6e39.jpg',
    postProduction: 'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871546543_a3061038.jpg',
    xrLab: 'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871560861_2d38935b.jpg',
    renderFarm: 'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871575668_96f42283.jpg',
    animation3d: 'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871588327_f726d805.jpg',
  },
  people: [
    'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871469856_18da5ae4.jpg',
    'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871486057_51208e10.jpg',
    'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871467485_658e4850.jpg',
    'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871493050_e08d8f5e.png',
    'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871467277_4d63001b.jpg',
    'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871487143_464bddd8.jpg',
    'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871472259_4e3be261.jpg',
    'https://d64gsuwffb70l.cloudfront.net/698d5a333b7c3c59f4592319_1770871494755_6720f2af.png',
  ],
};

export type UserRole = 
  | 'super_admin' | 'academic_director' | 'program_head' 
  | 'faculty' | 'industry_mentor' | 'student' 
  | 'startup_founder' | 'studio_manager' | 'client_observer';

export const USER_ROLES: { id: UserRole; label: string; description: string; color: string }[] = [
  { id: 'super_admin', label: 'Super Admin', description: 'Government oversight & full system control', color: '#DC2626' },
  { id: 'academic_director', label: 'Academic Director', description: 'Academic programs & curriculum management', color: '#7C3AED' },
  { id: 'program_head', label: 'Program Head', description: 'BUH-wise program management', color: '#2563EB' },
  { id: 'faculty', label: 'Faculty / Mentor', description: 'Course delivery & student mentoring', color: '#0891B2' },
  { id: 'industry_mentor', label: 'Industry Mentor', description: 'Project feedback & evaluation', color: '#059669' },
  { id: 'student', label: 'Student', description: 'Learning & skill development', color: '#D97706' },
  { id: 'startup_founder', label: 'Startup Founder', description: 'Incubation & venture tracking', color: '#E11D48' },
  { id: 'studio_manager', label: 'Studio Manager', description: 'Lab operations & equipment management', color: '#4F46E5' },
  { id: 'client_observer', label: 'Client Observer', description: 'Limited project visibility', color: '#6B7280' },
];

export interface Course {
  id: string;
  title: string;
  category: string;
  buh: string;
  duration: string;
  modules: number;
  completedModules: number;
  instructor: string;
  instructorImg: string;
  skills: string[];
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  type: 'Diploma' | 'Certification' | 'Bootcamp' | 'Faculty Dev';
  enrolledStudents: number;
  rating: number;
  image: string;
  description: string;
}

export const COURSES: Course[] = [
  {
    id: 'VP-101', title: 'Virtual Production Fundamentals', category: 'Virtual Production',
    buh: 'AVGC', duration: '12 weeks', modules: 16, completedModules: 11,
    instructor: 'Dr. Rajesh Kumar', instructorImg: IMAGES.people[0],
    skills: ['Unreal Engine', 'LED Volume', 'Camera Tracking', 'Real-time Rendering'],
    level: 'Intermediate', type: 'Diploma', enrolledStudents: 48, rating: 4.8,
    image: IMAGES.studios.virtualProduction,
    description: 'Master the art of virtual production using LED volumes and real-time rendering engines.'
  },
  {
    id: 'MC-201', title: 'Motion Capture & Performance Animation', category: 'Motion Capture',
    buh: 'AVGC', duration: '10 weeks', modules: 12, completedModules: 8,
    instructor: 'Prof. Anita Sharma', instructorImg: IMAGES.people[1],
    skills: ['Vicon', 'OptiTrack', 'MotionBuilder', 'Facial Capture'],
    level: 'Advanced', type: 'Diploma', enrolledStudents: 32, rating: 4.9,
    image: IMAGES.studios.motionCapture,
    description: 'Learn professional motion capture techniques used in AAA games and feature films.'
  },
  {
    id: 'PP-301', title: 'Advanced Post-Production Pipeline', category: 'Post Production',
    buh: 'Media', duration: '8 weeks', modules: 10, completedModules: 10,
    instructor: 'Mr. Vikram Singh', instructorImg: IMAGES.people[2],
    skills: ['DaVinci Resolve', 'Nuke', 'Color Science', 'HDR Mastering'],
    level: 'Expert', type: 'Certification', enrolledStudents: 56, rating: 4.7,
    image: IMAGES.studios.postProduction,
    description: 'Industry-standard post-production workflows from conform to final delivery.'
  },
  {
    id: 'XR-101', title: 'Extended Reality Development', category: 'XR',
    buh: 'XR', duration: '14 weeks', modules: 18, completedModules: 5,
    instructor: 'Dr. Priya Patel', instructorImg: IMAGES.people[3],
    skills: ['Unity XR', 'ARKit', 'Spatial Computing', 'Hand Tracking'],
    level: 'Intermediate', type: 'Diploma', enrolledStudents: 64, rating: 4.6,
    image: IMAGES.studios.xrLab,
    description: 'Build immersive XR experiences for education, healthcare, and entertainment.'
  },
  {
    id: 'RF-201', title: 'Cloud Rendering & Pipeline Architecture', category: 'Render Farm',
    buh: 'Tech', duration: '6 weeks', modules: 8, completedModules: 3,
    instructor: 'Mr. Arjun Mehta', instructorImg: IMAGES.people[4],
    skills: ['Deadline', 'AWS Thinkbox', 'Pipeline TD', 'Docker'],
    level: 'Advanced', type: 'Bootcamp', enrolledStudents: 24, rating: 4.5,
    image: IMAGES.studios.renderFarm,
    description: 'Design and manage render farm infrastructure for large-scale production.'
  },
  {
    id: '3D-101', title: '3D Character & Environment Art', category: '3D Animation',
    buh: 'AVGC', duration: '16 weeks', modules: 20, completedModules: 14,
    instructor: 'Ms. Kavya Reddy', instructorImg: IMAGES.people[5],
    skills: ['ZBrush', 'Maya', 'Substance Painter', 'Marvelous Designer'],
    level: 'Intermediate', type: 'Diploma', enrolledStudents: 72, rating: 4.8,
    image: IMAGES.studios.animation3d,
    description: 'Create production-quality 3D characters and environments for games and film.'
  },
  {
    id: 'AI-301', title: 'AI for Creative Technology', category: 'AI & ML',
    buh: 'Tech', duration: '10 weeks', modules: 14, completedModules: 7,
    instructor: 'Dr. Sanjay Gupta', instructorImg: IMAGES.people[6],
    skills: ['Stable Diffusion', 'ComfyUI', 'ML Pipelines', 'GANs'],
    level: 'Advanced', type: 'Certification', enrolledStudents: 88, rating: 4.9,
    image: IMAGES.studios.virtualProduction,
    description: 'Leverage AI tools and machine learning for creative production workflows.'
  },
  {
    id: 'GM-101', title: 'Game Design & Interactive Media', category: 'Game Design',
    buh: 'AVGC', duration: '12 weeks', modules: 15, completedModules: 9,
    instructor: 'Prof. Neha Joshi', instructorImg: IMAGES.people[7],
    skills: ['Unity', 'Unreal', 'Game Mechanics', 'Level Design'],
    level: 'Beginner', type: 'Diploma', enrolledStudents: 96, rating: 4.7,
    image: IMAGES.studios.xrLab,
    description: 'From concept to playable prototype — master the fundamentals of game design.'
  },
];

export interface Studio {
  id: string;
  name: string;
  image: string;
  capacity: number;
  equipment: string[];
  status: 'Available' | 'In Use' | 'Maintenance' | 'Reserved';
  currentUser?: string;
  nextAvailable: string;
  utilizationRate: number;
  buh: string;
}

export const STUDIOS: Studio[] = [
  {
    id: 'STD-VP', name: 'Virtual Production Stage', image: IMAGES.studios.virtualProduction,
    capacity: 25, equipment: ['LED Volume (20x8m)', 'RED Komodo', 'Stype RedSpy', 'Brompton Tessera'],
    status: 'In Use', currentUser: 'VP-101 Batch A', nextAvailable: '14:00', utilizationRate: 87, buh: 'AVGC'
  },
  {
    id: 'STD-MC', name: 'Motion Capture Studio', image: IMAGES.studios.motionCapture,
    capacity: 12, equipment: ['Vicon Vantage V16', 'OptiTrack Prime X41', 'Faceware Mark IV', 'Xsens MVN'],
    status: 'Available', nextAvailable: 'Now', utilizationRate: 72, buh: 'AVGC'
  },
  {
    id: 'STD-PP', name: 'Post-Production Suite', image: IMAGES.studios.postProduction,
    capacity: 20, equipment: ['DaVinci Resolve', 'Baselight', 'Pro Tools HDX', 'Dolby Atmos'],
    status: 'In Use', currentUser: 'PP-301 Color Lab', nextAvailable: '16:30', utilizationRate: 91, buh: 'Media'
  },
  {
    id: 'STD-XR', name: 'XR Innovation Lab', image: IMAGES.studios.xrLab,
    capacity: 15, equipment: ['Meta Quest Pro', 'Apple Vision Pro', 'HoloLens 2', 'Varjo XR-4'],
    status: 'Reserved', currentUser: 'Industry Demo', nextAvailable: '11:00', utilizationRate: 65, buh: 'XR'
  },
  {
    id: 'STD-RF', name: 'Render Farm Facility', image: IMAGES.studios.renderFarm,
    capacity: 8, equipment: ['256 GPU Nodes', 'Deadline 10', '100TB NAS', '10GbE Network'],
    status: 'Available', nextAvailable: 'Now', utilizationRate: 94, buh: 'Tech'
  },
  {
    id: 'STD-3D', name: '3D Animation Lab', image: IMAGES.studios.animation3d,
    capacity: 30, equipment: ['Wacom Cintiq Pro', 'Maya 2025', 'ZBrush 2025', 'Substance 3D'],
    status: 'Maintenance', nextAvailable: 'Tomorrow 09:00', utilizationRate: 78, buh: 'AVGC'
  },
];

export interface CapstoneProject {
  id: string;
  title: string;
  student: string;
  studentImg: string;
  mentor: string;
  mentorImg: string;
  buh: string;
  status: 'Proposal' | 'In Progress' | 'Review' | 'Jury Evaluation' | 'Completed';
  milestones: { name: string; completed: boolean }[];
  ndaSigned: boolean;
  ipDeclared: boolean;
  score?: number;
}

export const CAPSTONE_PROJECTS: CapstoneProject[] = [
  {
    id: 'CAP-001', title: 'AI-Driven Virtual Set Extension Pipeline',
    student: 'Aarav Sharma', studentImg: IMAGES.people[0],
    mentor: 'Dr. Rajesh Kumar', mentorImg: IMAGES.people[2],
    buh: 'AVGC', status: 'Jury Evaluation',
    milestones: [
      { name: 'Proposal Approved', completed: true },
      { name: 'Literature Review', completed: true },
      { name: 'Prototype Development', completed: true },
      { name: 'Testing & Iteration', completed: true },
      { name: 'Documentation', completed: true },
      { name: 'Final Presentation', completed: false },
    ],
    ndaSigned: true, ipDeclared: true, score: 92
  },
  {
    id: 'CAP-002', title: 'Real-time Facial Animation for Regional Languages',
    student: 'Meera Patel', studentImg: IMAGES.people[1],
    mentor: 'Prof. Anita Sharma', mentorImg: IMAGES.people[3],
    buh: 'AVGC', status: 'In Progress',
    milestones: [
      { name: 'Proposal Approved', completed: true },
      { name: 'Literature Review', completed: true },
      { name: 'Prototype Development', completed: true },
      { name: 'Testing & Iteration', completed: false },
      { name: 'Documentation', completed: false },
      { name: 'Final Presentation', completed: false },
    ],
    ndaSigned: true, ipDeclared: false
  },
  {
    id: 'CAP-003', title: 'XR Heritage Tourism Experience',
    student: 'Rohit Verma', studentImg: IMAGES.people[4],
    mentor: 'Dr. Priya Patel', mentorImg: IMAGES.people[5],
    buh: 'XR', status: 'Completed',
    milestones: [
      { name: 'Proposal Approved', completed: true },
      { name: 'Literature Review', completed: true },
      { name: 'Prototype Development', completed: true },
      { name: 'Testing & Iteration', completed: true },
      { name: 'Documentation', completed: true },
      { name: 'Final Presentation', completed: true },
    ],
    ndaSigned: true, ipDeclared: true, score: 96
  },
  {
    id: 'CAP-004', title: 'Procedural City Generation for Game Environments',
    student: 'Ananya Singh', studentImg: IMAGES.people[3],
    mentor: 'Ms. Kavya Reddy', mentorImg: IMAGES.people[7],
    buh: 'AVGC', status: 'Review',
    milestones: [
      { name: 'Proposal Approved', completed: true },
      { name: 'Literature Review', completed: true },
      { name: 'Prototype Development', completed: true },
      { name: 'Testing & Iteration', completed: true },
      { name: 'Documentation', completed: false },
      { name: 'Final Presentation', completed: false },
    ],
    ndaSigned: true, ipDeclared: true
  },
];

export interface PlacementListing {
  id: string;
  company: string;
  role: string;
  type: 'Full-time' | 'Internship' | 'Contract';
  location: string;
  salary: string;
  skills: string[];
  deadline: string;
  applicants: number;
}

export const PLACEMENT_LISTINGS: PlacementListing[] = [
  { id: 'PL-001', company: 'DNEG', role: 'Virtual Production TD', type: 'Full-time', location: 'Mumbai', salary: '12-18 LPA', skills: ['Unreal Engine', 'nDisplay', 'Python'], deadline: '2026-03-15', applicants: 24 },
  { id: 'PL-002', company: 'Technicolor', role: 'Motion Capture Artist', type: 'Full-time', location: 'Bangalore', salary: '10-15 LPA', skills: ['Vicon', 'MotionBuilder', 'Maya'], deadline: '2026-03-20', applicants: 18 },
  { id: 'PL-003', company: 'Epic Games', role: 'XR Developer Intern', type: 'Internship', location: 'Remote', salary: '80K/month', skills: ['Unity', 'C++', 'Spatial Computing'], deadline: '2026-02-28', applicants: 56 },
  { id: 'PL-004', company: 'Prime Focus', role: 'Compositing Artist', type: 'Full-time', location: 'Mumbai', salary: '8-12 LPA', skills: ['Nuke', 'After Effects', 'Python'], deadline: '2026-04-01', applicants: 32 },
  { id: 'PL-005', company: 'Tata Elxsi', role: 'AI/ML Engineer - Creative Tech', type: 'Full-time', location: 'Pune', salary: '15-22 LPA', skills: ['PyTorch', 'Stable Diffusion', 'MLOps'], deadline: '2026-03-10', applicants: 44 },
  { id: 'PL-006', company: 'Ubisoft', role: 'Game Designer', type: 'Full-time', location: 'Pune', salary: '14-20 LPA', skills: ['Unity', 'Level Design', 'Prototyping'], deadline: '2026-04-15', applicants: 68 },
  { id: 'PL-007', company: 'MPC', role: 'Environment Artist', type: 'Contract', location: 'Bangalore', salary: '1.5L/month', skills: ['Maya', 'Substance', 'Houdini'], deadline: '2026-03-25', applicants: 22 },
  { id: 'PL-008', company: 'Jio Studios', role: 'VP Stage Operator', type: 'Full-time', location: 'Mumbai', salary: '9-14 LPA', skills: ['LED Volume', 'Disguise', 'Unreal'], deadline: '2026-04-05', applicants: 15 },
];

export interface IncubationVenture {
  id: string;
  name: string;
  founder: string;
  founderImg: string;
  stage: 'Ideation' | 'Prototype' | 'MVP' | 'Growth' | 'Scale';
  sector: string;
  fundingRaised: string;
  studioCredits: number;
  mentorSessions: number;
  nextMilestone: string;
}

export const INCUBATION_VENTURES: IncubationVenture[] = [
  { id: 'INC-001', name: 'VirtuStage', founder: 'Aarav Sharma', founderImg: IMAGES.people[0], stage: 'MVP', sector: 'Virtual Production SaaS', fundingRaised: '25L', studioCredits: 120, mentorSessions: 18, nextMilestone: 'Seed Round Pitch' },
  { id: 'INC-002', name: 'MoCap.ai', founder: 'Meera Patel', founderImg: IMAGES.people[1], stage: 'Prototype', sector: 'AI Motion Capture', fundingRaised: '10L', studioCredits: 80, mentorSessions: 12, nextMilestone: 'Beta Launch' },
  { id: 'INC-003', name: 'HeritageXR', founder: 'Rohit Verma', founderImg: IMAGES.people[4], stage: 'Growth', sector: 'Cultural Heritage Tech', fundingRaised: '50L', studioCredits: 200, mentorSessions: 24, nextMilestone: 'Series A Prep' },
  { id: 'INC-004', name: 'PixelForge', founder: 'Ananya Singh', founderImg: IMAGES.people[3], stage: 'Ideation', sector: 'Game Engine Tools', fundingRaised: '5L', studioCredits: 40, mentorSessions: 6, nextMilestone: 'Prototype Demo' },
];

// Admin Dashboard Stats
export const ADMIN_STATS = {
  totalEnrollment: 1248,
  activeStudents: 1124,
  genderDiversity: { male: 58, female: 39, other: 3 },
  completionRate: 87.3,
  dropoutRate: 4.2,
  placementRate: 92.1,
  studioUtilization: 81.4,
  revenuePerProgram: 18.5, // in lakhs
  startupIncubations: 24,
  internationalCollabs: 12,
  facultyCount: 86,
  industryMentors: 42,
  activeCourses: 34,
  certIssued: 856,
  monthlyTrend: [
    { month: 'Jul', enrollment: 180, completion: 156, placement: 142 },
    { month: 'Aug', enrollment: 210, completion: 178, placement: 165 },
    { month: 'Sep', enrollment: 195, completion: 170, placement: 158 },
    { month: 'Oct', enrollment: 240, completion: 205, placement: 190 },
    { month: 'Nov', enrollment: 220, completion: 195, placement: 182 },
    { month: 'Dec', enrollment: 203, completion: 180, placement: 170 },
  ],
  buhDistribution: [
    { name: 'AVGC', students: 420, color: '#1F3C88' },
    { name: 'XR', students: 280, color: '#FF9933' },
    { name: 'Media', students: 310, color: '#059669' },
    { name: 'Tech', students: 238, color: '#7C3AED' },
  ],
  studioUsage: [
    { name: 'VP Stage', hours: 1840, capacity: 2160 },
    { name: 'MoCap', hours: 1560, capacity: 2160 },
    { name: 'Post Suite', hours: 1960, capacity: 2160 },
    { name: 'XR Lab', hours: 1400, capacity: 2160 },
    { name: 'Render Farm', hours: 2030, capacity: 2160 },
    { name: '3D Lab', hours: 1680, capacity: 2160 },
  ],
};

export type ViewType = 
  | 'landing' | 'student_dashboard' | 'courses' | 'course_detail'
  | 'admin_dashboard' | 'studio_booking' | 'faculty_portal'
  | 'capstone' | 'certification' | 'placement' | 'incubation'
  | 'settings';

export const NAV_ITEMS: { id: ViewType; label: string; icon: string; roles: UserRole[] }[] = [
  { id: 'student_dashboard', label: 'Dashboard', icon: 'LayoutDashboard', roles: ['student', 'startup_founder'] },
  { id: 'courses', label: 'Courses', icon: 'BookOpen', roles: ['student', 'faculty', 'program_head', 'academic_director'] },
  { id: 'studio_booking', label: 'Studios', icon: 'Monitor', roles: ['student', 'faculty', 'studio_manager', 'program_head'] },
  { id: 'capstone', label: 'Capstone', icon: 'Trophy', roles: ['student', 'faculty', 'industry_mentor', 'program_head'] },
  { id: 'certification', label: 'Certifications', icon: 'Award', roles: ['student', 'academic_director', 'program_head'] },
  { id: 'placement', label: 'Placement', icon: 'Briefcase', roles: ['student', 'program_head', 'academic_director'] },
  { id: 'incubation', label: 'Incubation', icon: 'Rocket', roles: ['startup_founder', 'academic_director', 'super_admin'] },
  { id: 'faculty_portal', label: 'Faculty Portal', icon: 'Users', roles: ['faculty', 'industry_mentor', 'program_head'] },
  { id: 'admin_dashboard', label: 'Admin Analytics', icon: 'BarChart3', roles: ['super_admin', 'academic_director'] },
  { id: 'settings', label: 'Settings', icon: 'Settings', roles: ['super_admin', 'academic_director', 'program_head', 'faculty', 'student'] },
];

export const SCHEDULE_ITEMS = [
  { time: '09:00', title: 'Virtual Production Lab', location: 'VP Stage', type: 'Lab Session', color: '#1F3C88' },
  { time: '11:00', title: 'AI for Creative Tech - Lecture', location: 'Hall A-201', type: 'Lecture', color: '#7C3AED' },
  { time: '13:00', title: 'Lunch Break', location: '', type: 'Break', color: '#9CA3AF' },
  { time: '14:00', title: 'Motion Capture Practical', location: 'MoCap Studio', type: 'Lab Session', color: '#059669' },
  { time: '16:00', title: 'Capstone Mentor Meeting', location: 'Online - Zoom', type: 'Meeting', color: '#D97706' },
  { time: '17:30', title: 'Portfolio Review Session', location: 'Design Lab', type: 'Workshop', color: '#E11D48' },
];

export const NOTIFICATIONS = [
  { id: 1, type: 'assignment', title: 'VP Lab Assignment Due', message: 'Submit your LED volume calibration report by Feb 15', time: '2 hours ago', read: false },
  { id: 2, type: 'grade', title: 'Grade Published', message: 'Post-Production Pipeline - Module 8: A+', time: '5 hours ago', read: false },
  { id: 3, type: 'studio', title: 'Studio Booking Confirmed', message: 'MoCap Studio - Feb 14, 14:00-16:00', time: '1 day ago', read: true },
  { id: 4, type: 'announcement', title: 'Industry Talk: DNEG VP Pipeline', message: 'Join us on Feb 18 at 15:00 in Auditorium', time: '2 days ago', read: true },
  { id: 5, type: 'capstone', title: 'Capstone Milestone Update', message: 'Mentor approved your prototype submission', time: '3 days ago', read: true },
];

export const CERTIFICATES = [
  { id: 'CERT-2026-001', title: 'Virtual Production Fundamentals', issueDate: '2026-01-15', status: 'Issued', verificationUrl: '#', grade: 'A+', credentialId: 'AISA-VP-2026-001' },
  { id: 'CERT-2026-002', title: 'Advanced Post-Production Pipeline', issueDate: '2026-02-01', status: 'Issued', verificationUrl: '#', grade: 'A', credentialId: 'AISA-PP-2026-003' },
  { id: 'CERT-2026-003', title: 'AI for Creative Technology', issueDate: '', status: 'In Progress', verificationUrl: '', grade: '', credentialId: '' },
  { id: 'CERT-2026-004', title: '3D Character & Environment Art', issueDate: '', status: 'In Progress', verificationUrl: '', grade: '', credentialId: '' },
];
