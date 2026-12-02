import { ManagementProject } from '@/types';

export const managementProjects: ManagementProject[] = [
  {
    id: 'e2i-pbl-portfolio',
    title: 'Project-based learning portfolio at UVU e2i',
    category: 'Portfolio & program management',
    shortDescription:
      'I run a portfolio of 35+ client projects a year and lead 17 project managers, pairing student teams with clients such as NuSkin, Huntsman Cancer Institute, Moxtek and Randon Aviation.',
    fullDescription:
      'Utah Valley University’s Education-2-Impact (e2i) project-based learning program staffs real client projects with student teams. I joined as a Project Manager in February 2024, became a Senior Project Manager in June 2025 and have been the Project Success Manager since February 2026.',
    tags: ['Portfolio governance', 'Client discovery', 'Risk escalation', 'SOPs', 'Mentoring', 'Agile'],
    challenge:
      'Every semester brings dozens of new projects with real sponsors expecting real deliverables, staffed by student teams and led by project managers who are still learning the job themselves. Scope, schedule and quality have to hold up across very different kinds of work, from hardware and software to marketing and events.',
    methodology:
      'I guide each project through scoping, chartering, planning, delivery and formal client sign-off. As a Senior PM I led discovery and technical scoping for 30+ projects to set scope, schedule, budget and staffing, and built the delivery templates and tracking systems the program runs on. Now I set the standard procedures for stakeholder alignment, platform adoption and risk escalation, and I added case-study analysis and peer evaluation to PM training.',
    results:
      'During a leadership transition I stepped in as interim operational co-director, kept sponsors on board and kept the portfolio delivering without interruption. The program now runs a 17-person delivery team (12 Project Managers and 5 Senior Project Managers) on shared frameworks instead of one-off processes.',
    metrics: [
      { label: 'Client projects per year', value: '35+' },
      { label: 'Project managers led', value: '17' },
      { label: 'Projects scoped as Senior PM', value: '30+' },
    ],
    deliverables: [
      'Delivery templates and project tracking system',
      'SOPs for stakeholder alignment and risk escalation',
      'PM training with case studies and peer evaluation',
    ],
  },
  {
    id: 'clicklease-operations',
    title: 'Operations and product work at Clicklease',
    category: 'Fintech operations',
    shortDescription:
      'Operations consultant and product intern at an equipment-leasing fintech: automated Jira workflows, supported data governance, and built reporting and training resources in Python and Sigma.',
    fullDescription:
      'June to December 2025, working across operations, finance, risk and engineering at Clicklease, LLC.',
    tags: ['Jira automation', 'Python', 'Sigma', 'Data governance', 'Executive reporting'],
    challenge:
      'Work spanning operations, finance, risk and engineering needed consistent tracking, clear ownership and reporting that leadership could act on.',
    methodology:
      'I automated Jira workflows, supported data-governance efforts, and organized reporting and governance resources for stakeholder review. I tracked actions, dependencies and emerging risks across teams and built reporting and training material in Python and Sigma.',
    results:
      'I presented progress and data-driven recommendations to executive leadership and took part in the recurring cross-functional alignment meetings, with clearer visibility and follow-through on shared work.',
    deliverables: [
      'Automated Jira workflows',
      'Reporting and training resources in Python and Sigma',
      'Governance and stakeholder review resources',
    ],
  },
];
