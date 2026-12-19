export interface NavItem {
  id: string;
  label: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; tag?: string }[];
  isLearning?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  linkNote: string;
  motif: 'gesture' | 'wireless';
}

export const PROFILE = {
  name: 'Adhavan M',
  initials: 'AM',
  role: 'Associate Software Engineer',
  focus: 'Quality Engineering',
  company: 'Accenture',
  resumePath: '/resume/Adhavan_M_Resume.pdf',
  resumeFilename: 'Adhavan_M_Resume.pdf',
  heroIntro:
    'Building a thoughtful career in Quality Engineering at Accenture, grounded in an M.Sc. in Electronics and a steady commitment to software reliability and structured testing.',
  aboutParagraphs: [
    'I am an Associate Software Engineer at Accenture working in Quality Engineering. With a postgraduate background in Electronics (M.Sc.) from St. Joseph’s College (Autonomous), Tiruchirappalli, I enjoy bringing methodical thinking and attention to detail into every stage of manual software testing.',
    'Before starting my role in software quality, I worked with embedded systems through academic projects and an internship involving STM32 development and testing. That foundation shaped how I approach verification: carefully understanding how a system is expected to behave, checking edge conditions systematically, and documenting issues clearly.',
    'I am early in my career and still learning every day. Right now, I focus on strengthening my manual and automation testing practices while exploring building AI agents and learning Turing testing as areas of interest.',
  ],
  quickFacts: [
    { label: 'Current Role', value: 'Associate Software Engineer' },
    { label: 'Organization', value: 'Accenture' },
    { label: 'Practice', value: 'Quality Engineering' },
    { label: 'Education', value: 'M.Sc. Electronics (CGPA 8.00)' },
  ],
  contact: {
    email: 'adhavan0908@gmail.com',
    gmailCompose: 'https://mail.google.com/mail/?view=cm&fs=1&to=adhavan0908@gmail.com',
    linkedin: 'https://www.linkedin.com/in/adhavan24/',
    linkedinHandle: 'linkedin.com/in/adhavan24',
    github: 'https://github.com/Adhavan2424/',
    githubHandle: 'github.com/Adhavan2424',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'internship', label: 'Internship' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'testing',
    title: 'Quality Engineering & Testing',
    subtitle: 'Core manual and automation testing practices applied in structured verification workflows.',
    items: [
      { name: 'Manual Testing' },
      { name: 'Functional Testing' },
      { name: 'Automation Testing' },
      { name: 'Test Case Design' },
      { name: 'Test Execution' },
    ],
  },
  {
    id: 'tools',
    title: 'Test & Defect Management Tools',
    subtitle: 'Daily platforms used for test management, execution tracking, and defect reporting.',
    items: [
      { name: 'qTest', tag: 'Test Management' },
      { name: 'Jira', tag: 'Issue Tracking' },
    ],
  },
  {
    id: 'foundations',
    title: 'Programming & Embedded Foundations',
    subtitle: 'Foundational languages and hardware-oriented programming from academic and internship work.',
    items: [
      { name: 'SQL', tag: 'Basics' },
      { name: 'Python', tag: 'Basics' },
      { name: 'Embedded C' },
    ],
  },
  {
    id: 'learning',
    title: 'Learning Interests',
    subtitle: 'Areas I am actively curious about and exploring — not yet part of my core hands-on experience.',
    isLearning: true,
    items: [
      { name: 'Building AI Agents', tag: 'Learning Interest' },
      { name: 'Turing Testing', tag: 'Learning Interest' },
    ],
  },
];

export const EXPERIENCE = {
  role: 'Associate Software Engineer',
  company: 'Accenture',
  domain: 'Quality Engineering',
  period: 'June 2026 – Present',
  summary:
    'Working within Quality Engineering on structured manual testing activities, focusing on clear test documentation, careful functional verification, and accurate defect communication.',
  highlights: [
    'Designing clear, structured test cases aligned with defined functional requirements.',
    'Executing manual and functional test cases to verify expected application behavior.',
    'Managing and updating test execution records within qTest.',
    'Logging, tracking, and verifying defects through Jira with concise reproduction steps.',
  ],
  note: 'Details are kept intentionally general to respect project confidentiality.',
} as const;

export const EDUCATION = {
  degree: 'M.Sc. in Electronics',
  institution: "St. Joseph's College (Autonomous)",
  location: 'Tiruchirappalli',
  period: '2023 – 2025',
  cgpa: '8.00',
  description:
    'Postgraduate degree focused on core electronics concepts, embedded fundamentals, and practical hardware-oriented coursework and projects.',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gesture-control-esp32-cam',
    title: 'Gesture Control System using ESP32-CAM',
    category: 'Embedded Systems · Academic Project',
    summary:
      'An embedded project exploring gesture-based input and control built around the ESP32-CAM module.',
    tags: ['ESP32-CAM', 'Embedded Systems', 'Gesture Control'],
    linkNote: 'Repository / documentation link placeholder — to be added later',
    motif: 'gesture',
  },
  {
    id: 'wireless-power-transfer',
    title: 'Wireless Power Transfer',
    category: 'Electronics · Academic Project',
    summary:
      'An electronics project focused on studying and demonstrating contactless transfer of electrical power without wired connections.',
    tags: ['Electronics', 'Wireless Power Transfer'],
    linkNote: 'Repository / documentation link placeholder — to be added later',
    motif: 'wireless',
  },
];

export const ACHIEVEMENT = {
  title: 'Bright Beginners Award',
  organization: 'Accenture',
  period: "FY'26 Q4",
  category: 'Individual Category',
  description:
    'Recognized in the Individual Category during FY’26 Q4 for early contributions and dedication in Quality Engineering.',
} as const;

export const INTERNSHIP = {
  organization: 'Vasantha Advanced Systems',
  role: 'Intern — Embedded Development & Testing',
  focus: 'STM32',
  summary:
    'Gained hands-on exposure to STM32-based embedded development and testing in an industry environment.',
  highlights: [
    'Worked with STM32 microcontroller-based embedded development tasks.',
    'Participated in embedded testing activities to verify hardware and firmware behavior.',
    'Strengthened foundational knowledge in Embedded C and structured testing discipline.',
  ],
} as const;
