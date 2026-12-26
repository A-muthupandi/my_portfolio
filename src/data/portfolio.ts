import type {
  Achievement,
  CompactProjectGroup,
  EducationEntry,
  FeaturedProject,
  FocusArea,
  LifeSkill,
  Profile,
  Service,
  SkillGroup,
  SocialProfile,
} from '@/types/portfolio';

export const profile: Profile = {
  brand: 'Muthu Pandi.',
  fullName: 'Muthu Pandi A',
  headline: 'Fresher Software Developer | Aspiring Freelancer',
  tagline: 'I love building meaningful digital solutions, solving real-world problems, and turning creative ideas into functional software products.',
  location: 'Madurai, Tamil Nadu, India',
  availability: 'Open to Fresher Software Developer Roles & Freelance Projects',
  bio: 'I completed my Diploma in Computer Science Engineering at Tamil Nadu Government Polytechnic College, Madurai (2023–2026). Currently, I am a learner at Freshworks STS Software Academy, developing my technical and professional skills. I am passionate about full-stack web development, problem-solving, and building practical software solutions. My goal is to become a skilled software developer while exploring freelance opportunities and real-world projects.',
  email: 'muthupandi212008mp@gmail.com',
  // Assemble the phone number in client state only after explicit user action.
  phone: { countryCode: '+91', digitGroups: ['96779', '39363'] },
  profileImage: '/images/profile.jpg',
  resumeUrl: '/resume/my_resume.pdf',
};

export const socialProfiles: readonly SocialProfile[] = [
  { id: 'github', label: 'GitHub', handle: 'A-muthupandi', url: 'https://github.com/A-muthupandi', description: 'Code and projects', isCodingProfile: true },
  { id: 'linkedin', label: 'LinkedIn', handle: 'muthupandi-anandhan', url: 'https://www.linkedin.com/in/muthupandi-anandhan-80aa52348/', description: 'Professional profile', isCodingProfile: false },
  { id: 'leetcode', label: 'LeetCode', handle: 'muthupandi_212008', url: 'https://leetcode.com/u/muthupandi_212008/', description: 'Coding practice', isCodingProfile: true },
  { id: 'hackerrank', label: 'HackerRank', handle: 'muthupandi_anan1', url: 'https://www.hackerrank.com/profile/muthupandi_anan1', description: 'Coding practice', isCodingProfile: true },
  { id: 'codechef', label: 'CodeChef', handle: 'muthupandi2120', url: 'https://www.codechef.com/users/muthupandi2120', description: 'Coding practice', isCodingProfile: true },
];

export const education: readonly EducationEntry[] = [
  { institution: 'Freshworks STS Software Academy', qualification: 'Learner', period: '2026–Present', status: 'current' },
  { institution: 'Tamil Nadu Government Polytechnic College, Madurai', qualification: 'Diploma in Computer Science Engineering', period: '2023–2026', result: '91%', status: 'completed' },
  { institution: 'SSLC', qualification: 'Tamil Nadu State Board', period: 'Completed', result: '83%', status: 'completed' },
];

export const focusAreas: readonly FocusArea[] = [
  { title: 'Frontend Development', description: 'HTML, CSS, JavaScript, Bootstrap, AJAX, and responsive web design.' },
  { title: 'Full-Stack Development', description: 'PHP, Node.js, MySQL, PostgreSQL, REST APIs, and dynamic web applications.' },
  { title: 'Problem Solving & Logical Thinking', description: 'Data structures, algorithms, debugging, and programming fundamentals in C and Java.' },
  { title: 'Product Development & UI/UX', description: 'Understanding user needs, designing interfaces, and developing useful software products.' },
];

export const skillGroups: readonly SkillGroup[] = [
  { id: 'frontend', label: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'AJAX', 'Tailwind CSS', 'Bootstrap', 'Responsive Design'] },
  { id: 'backend-data', label: 'Backend & Data', skills: ['PHP', 'Node.js', 'MySQL', 'PostgreSQL', 'REST APIs', 'Basic Python'] },
  { id: 'tools', label: 'Tools & Platforms', skills: ['Git', 'GitHub', 'VS Code', 'Vercel'] },
  { id: 'concepts', label: 'Concepts', skills: ['C (Basics)', 'Java (Basics)', 'Data Structures & Algorithms', 'DOM Manipulation', 'API Integration', 'CRUD Operations', 'Debugging'] },
];

export const featuredProjects: readonly FeaturedProject[] = [
  {
    slug: 'weatherhub', title: 'WeatherHub', subtitle: 'Real-Time Weather Monitoring System', category: 'Frontend',
    summary: 'A weather experience combining live conditions, forecasts, location tools, and themed views.',
    overview: 'WeatherHub presents current weather and forecast information through a responsive interface with multiple ways to explore local conditions.',
    stack: ['Tailwind CSS', 'Open-Meteo API'],
    features: ['Live weather metrics', 'Voice search and geolocation', 'Light, dark, and neon themes', 'Hourly and 7-day forecast with range bars', 'AQI breakdown', 'Wind compass and Beaufort scale'],
    images: [{ src: '/images/projects/weatherhub.svg', alt: 'WeatherHub live conditions and weather metrics dashboard preview' }], liveUrl: '', repoUrl: '', fallbackMotif: 'weather',
    highlights: ['Weather data integration', 'Responsive forecast views'],
  },
  {
    slug: 'hrms-pro', title: 'HRMS Pro', subtitle: 'Employee Management & HR Dashboard', category: 'Full-Stack',
    summary: 'An HR dashboard concept bringing employee, attendance, payroll, and task workflows together.',
    overview: 'HRMS Pro organizes employee management and common HR workflows in a dashboard with searchable records and task views.',
    // TODO: confirm exact stack before displaying stack details.
    stack: [], stackPending: true,
    features: ['Enterprise analytics dashboard and KPIs', 'Employee directory with search, roles, and status', 'Attendance check-in with live clock and monthly summary', 'Payroll overview and payslip flow', 'Kanban task board with create-task modal'],
    images: [{ src: '/images/projects/hrms-pro.svg', alt: 'HRMS Pro employee analytics dashboard preview' }], liveUrl: '', repoUrl: '', fallbackMotif: 'hrms',
    highlights: ['Employee directory', 'Attendance and task workflows'],
  },
  {
    slug: 'choozcareer', title: 'ChoozCareer', subtitle: 'Career Exploration & Roadmaps', category: 'UI/UX',
    summary: 'A career exploration interface with trending careers and structured learning roadmaps.',
    overview: 'ChoozCareer helps visitors browse career options and explore structured roadmaps through a multi-view interface.',
    // TODO: confirm exact stack before displaying stack details.
    stack: [], stackPending: true,
    features: ['Trending careers carousel', 'Structured career roadmaps', 'Light and dark theme toggle', 'Multi-view navigation'],
    images: [{ src: '/images/projects/choozcareer.svg', alt: 'ChoozCareer career exploration and roadmap preview' }], liveUrl: '', repoUrl: '', fallbackMotif: 'career',
    highlights: ['Career roadmaps', 'Theme-aware interface'],
  },
];

export const lifeSkillProjects: readonly FeaturedProject[] = [
  {
    slug: 'squad-collaboration-hub', title: 'Squad Collaboration Hub', subtitle: 'People, strengths & shared progress', category: 'Team Collaboration',
    summary: 'A team workspace connecting member profiles, strengths, contributions, and learning journeys.',
    overview: 'Inspired by the Squad Titan team presentation, this concept brings individual skills and stories into a shared collaboration view. It highlights strengths, growth areas, achievements, contributions, and lessons from challenges along the way.',
    stack: ['Technical skills', 'Soft skills', 'Teamwork', 'Growth journeys'], stackLabel: 'Skills',
    features: ['Team member profiles with technical and soft skills', 'Interactive matrix for strengths and growth areas', 'Individual achievements and contributions', 'Learning journeys and challenges overcome', 'Shared team collaboration overview'],
    images: [{ src: '/images/projects/squad-collaboration.svg', alt: 'Squad Collaboration Hub team profiles and skills matrix' }], liveUrl: '', repoUrl: '', fallbackMotif: 'team',
    highlights: ['Interactive skill matrix', 'Team strengths and contributions'], detailsId: 'details-squad-collaboration-hub', interactiveModule: 'skill-matrix',
  },
  {
    slug: 'sandaway', title: 'SandAway – Real-World Problem & Solution', subtitle: 'A quicker way to brush off the beach', category: 'Product Innovation',
    summary: 'A portable, rechargeable mini blower concept that uses focused airflow to clear beach sand.',
    overview: 'After a beach visit, sand sticks to hands, legs, clothes, and footwear and can take time to remove by hand. SandAway proposes a portable, rechargeable mini blower with focused airflow to make that clean-up easier.',
    stack: ['Problem framing', 'Product concept', 'Team contribution'], stackLabel: 'Project skills',
    features: ['Identifies a common post-beach clean-up problem', 'Portable mini blower product concept', 'Rechargeable design for convenient use', 'Focused airflow for hands, legs, clothing, and footwear', 'Team contributions across research, product design, and presentation'],
    images: [{ src: '/images/projects/sandaway-poster.svg', alt: 'SandAway beach clean-up product concept poster' }], liveUrl: '', repoUrl: '', fallbackMotif: 'sandaway',
    highlights: ['Portable & rechargeable', 'Focused airflow concept'], detailsId: 'details-sandaway', interactiveModule: 'sand-away',
  },
  {
    slug: 'employee-life-role-collaboration', title: 'Employee Life & Role Collaboration', subtitle: 'Role clarity with room to grow', category: 'People & Operations',
    summary: 'A people-centered view of workplace skills, department handoffs, and employee career growth.',
    overview: 'Inspired by the Fireside Chat career journeys, this experience makes department responsibilities and collaboration handoffs easier to explore. It connects communication, teamwork, time management, and problem-solving with clear employee growth paths.',
    stack: ['Communication', 'Teamwork', 'Time management', 'Problem-solving'], stackLabel: 'Workplace skills',
    features: ['Professional and workplace skill development', 'How departments connect across a software product lifecycle', 'Engineering, QA, DevOps, IT, Customer Support, and Sales & Marketing', 'Communication, teamwork, time management, and problem-solving', 'Career growth paths from entry-level roles to leadership'],
    images: [{ src: '/images/projects/employee-role-collaboration.svg', alt: 'Employee Life and Role Collaboration department workflow and career growth view' }], liveUrl: '', repoUrl: '', fallbackMotif: 'people',
    highlights: ['Department collaboration workflow', 'Career growth pathways'], detailsId: 'details-employee-life-role-collaboration', interactiveModule: 'role-workflow',
  },
];

export const compactProjectGroups: readonly CompactProjectGroup[] = [
  { id: 'games', title: 'Interactive Web Games', stackLabel: 'JavaScript · DOM', items: [
    { name: 'Tic Tac Toe', description: 'A browser-based two-player game.' },
    { name: 'Whack-A-Mole', description: 'A quick reaction game.' },
    { name: 'Guessing Number Game', description: 'A number guessing game.' },
  ] },
  { id: 'utilities', title: 'Utility Apps', stackLabel: 'JavaScript', items: [
    { name: 'To-Do List App', description: 'A simple task tracking app.' },
    { name: 'Timer Application', description: 'A browser timer utility.' },
  ] },
];

export const achievements: readonly Achievement[] = [
  { title: 'VCET HackElite 2K25', distinction: '2nd Place', description: 'IEEE-sponsored 24-hour non-stop national-level students’ technical hackathon (Hardware Edition), Velalar College of Engineering and Technology, Erode.', date: '08–09 Aug 2025' },
  { title: 'HackPora 2K25', description: 'Active participant.' },
  { title: 'State & District Hackathons', description: 'Tamil Nadu state-level and district-level coding competitions.' },
];

export const lifeSkills: readonly LifeSkill[] = [
  { title: 'NCC', credential: "Certificate 'A' · Grade 'A'", description: '2 (TN) Medical Coy NCC, Madurai. Exam 2023; issued February 2024.' },
  { title: 'NSS Volunteer', credential: 'Community service', description: 'Participated in community service and social welfare activities.' },
  { title: 'Sports · Table Tennis (IPAA)', credential: 'Divisional Level Winner · 2025–2026', description: 'Two-time state-level participant in 2024–2025 and 2025–2026.' },
];

export const services: readonly Service[] = [
  { title: 'Responsive Websites', description: 'Responsive websites designed for clear, consistent experiences across screen sizes.' },
  { title: 'Full-Stack Web Apps', description: 'Web applications that connect useful interfaces with practical data workflows.' },
  { title: 'Dashboards / UI Redesign', description: 'Dashboards and interface updates that make key information easier to use.' },
];
