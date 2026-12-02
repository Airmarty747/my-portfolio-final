import { ExperienceEntry } from '@/types';

/** Newest first. */
export const experience: ExperienceEntry[] = [
  {
    role: 'Project Success Manager',
    organization: 'Utah Valley University, e2i project-based learning',
    start: 'Feb 2026',
    end: 'Present',
    highlights: [
      'Direct a portfolio of 35+ client projects a year from scoping to formal sign-off',
      'Lead 17 managers (12 PMs, 5 Senior PMs)',
      'Client partnerships include NuSkin, Huntsman Cancer Institute, Moxtek and Randon Aviation',
    ],
  },
  {
    role: 'Senior Project Manager',
    organization: 'Utah Valley University, e2i project-based learning',
    start: 'Jun 2025',
    end: 'Feb 2026',
    highlights: [
      'Interim operational co-director during a leadership transition',
      'Discovery and technical scoping for 30+ client projects',
      'Built the program’s delivery templates and tracking systems',
    ],
  },
  {
    role: 'Operations Consultant / Product Intern',
    organization: 'Clicklease, LLC',
    start: 'Jun 2025',
    end: 'Dec 2025',
    highlights: [
      'Automated Jira workflows and supported data governance',
      'Reporting and training resources in Python and Sigma',
    ],
  },
  {
    role: 'Project Manager',
    organization: 'Utah Valley University, e2i project-based learning',
    start: 'Feb 2024',
    end: 'Jun 2025',
    highlights: ['Managed client projects with multiple stakeholders and changing requirements'],
  },
  {
    role: 'Associate Engineer (intern)',
    organization: 'Hansen Innovations',
    start: 'Dec 2022',
    end: 'Jun 2023',
    highlights: [
      'Consumer electromechanical product (details under NDA)',
      'Redesigned CAD assemblies in Fusion 360 for manufacturability',
      'Cut prototype cost and weight by 20% through design changes and testing',
    ],
  },
  {
    role: 'Mechanical Engineer / Project Manager',
    organization: 'Verdikt (startup)',
    start: 'Aug 2020',
    end: 'Apr 2026',
    highlights: [
      'Designed the Verdikt Mountain Ski from concept to prototype; product covered by US Patent 12,551,774',
      'Led two engineering teams using SolidWorks, additive manufacturing and machining',
    ],
  },
];

export const education = {
  degree: 'B.S. Mechanical Engineering',
  school: 'Utah Valley University',
  detail: 'Honors graduate, magna cum laude. Minor in mathematics. ABET-accredited program. Spring 2026.',
};

export const toolkit: { group: string; items: string[] }[] = [
  { group: 'Engineering', items: ['SolidWorks', 'SOLIDWORKS Simulation', 'Fusion 360', 'ANSYS', 'Additive manufacturing', 'Reliability analysis', 'Materials testing'] },
  { group: 'Embedded & software', items: ['C++', 'ESP32 / PlatformIO', 'Python', 'Git and GitHub'] },
  { group: 'Delivery', items: ['Jira', 'RAID logs', 'Agile / Scrum', 'Scope definition', 'Process mapping', 'Technical documentation'] },
  { group: 'Data', items: ['Sigma', 'Python', 'Power Pivot', 'Excel modeling', 'Reporting automation'] },
];
