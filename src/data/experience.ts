import { ExperienceEntry } from '@/types';

/** Newest first. */
export const experience: ExperienceEntry[] = [
  {
    role: 'Project Success Manager',
    organization: 'Utah Valley University, e2i project-based learning',
    start: 'Feb 2026',
    end: 'Present',
    highlights: [
      'Replaced guess-based schedule and budget estimates with a forecasting model built from a year of project data',
      'Added standard templates and phase gates across a 35+ project annual portfolio',
      'Train 17 project managers (12 PMs, 5 Senior PMs) in weekly workshops',
      'Scope projects with clients including NuSkin, Moxtek, Huntsman Cancer Institute and Randon Aviation',
    ],
  },
  {
    role: 'Senior Project Manager',
    organization: 'Utah Valley University, e2i project-based learning',
    start: 'Jun 2025',
    end: 'Feb 2026',
    highlights: [
      'Interim co-director during a leadership transition, with no missed project deliveries',
      'Wrote the program’s SOPs and training manuals, revised each semester from where projects stalled',
      'Built a Notion database giving leadership one view of 20+ concurrent projects',
    ],
  },
  {
    role: 'Product Intern',
    organization: 'Clicklease, LLC',
    start: 'Jun 2025',
    end: 'Dec 2025',
    highlights: [
      'Automated Jira workflows; Python and Sigma dashboards replaced manual status reporting',
      'Drafted a data governance plan using Claude and Snowflake to automate metrics and compliance checks',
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
      'Cut prototype cost and weight 20% through design changes and iterative testing',
      'Redesigned Fusion 360 assemblies to be easier and cheaper to manufacture',
      'Rapid-prototyped fasteners and electronics housings to shorten prototype cycles',
    ],
  },
  {
    role: 'Mechanical Engineer / Project Manager',
    organization: 'Verdikt (startup)',
    start: 'Aug 2020',
    end: 'May 2026',
    highlights: [
      'Took hardware from concept through prototyping, validation testing and manufacturing; product covered by US Patent 12,551,774',
      'FEA and safety-factor checks against structural and thermal requirements',
      'Led two engineering teams (2 and 5 engineers), including my senior capstone',
    ],
  },
];

export const education = {
  degree: 'B.S. Mechanical Engineering',
  school: 'Utah Valley University',
  detail: 'Honors graduate, magna cum laude. Minor in mathematics. ABET-accredited program. April 2026.',
};

export const toolkit: { group: string; items: string[] }[] = [
  { group: 'Process improvement', items: ['Process mapping', 'Standard work and SOPs', 'Phase-gate design', 'Training program design', 'RAID logs', 'Agile / Scrum'] },
  { group: 'Engineering', items: ['SolidWorks', 'Fusion 360', 'FEA (SOLIDWORKS Simulation, ANSYS)', 'Design for manufacturability', 'Additive manufacturing', 'Machining', 'Prototyping and testing', 'Materials testing'] },
  { group: 'Data and tools', items: ['Excel modeling', 'Python', 'Sigma', 'Snowflake', 'Jira', 'Notion databases'] },
  { group: 'Embedded', items: ['C++', 'ESP32 / PlatformIO', 'Git and GitHub'] },
];
