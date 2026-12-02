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
    id: 'techboxes',
    title: 'Tech Boxes: mechatronics training kits',
    category: 'Project management, with Texas Instruments',
    shortDescription:
      'I managed a four-student team that cataloged, built and documented 30 mechatronics trainer kits, about $65,000 of equipment, in seven weeks. The kits support UVU coursework and will be loaned to local high schools.',
    fullDescription:
      'An e2i project for UVU’s Strategic Academic Innovation office in Spring 2025. Texas Instruments advised on the hands-on skills new technicians most often lack, and components were sourced through Bridgerland Technical College. I was the project manager from charter to closeout.',
    tags: ['Project chartering', 'Scope management', 'Inventory', 'Team leadership', 'STEM'],
    challenge:
      'Crates of loose industrial components had to become 30 working kits across three trainers (Electrical Systems, Motor Controls/PLC 1 and PLC 2) in seven weeks, with no assembly instructions supplied, and with a way for students and schools to check kits out and back in without losing parts.',
    methodology:
      'I chartered the work as five objectives: inventory, assembly instructions, construction, tracking-system integration, and a storage and checkout plan. I staffed it with two mechanical engineering and two inventory-management students against a $5,300 budget. The team cataloged every component, planned how to split them into kits and cases, machined the mounting rails and boards, assembled and tested the trainers, and made a laminated contents list for each kit.',
    results:
      'All 30 kits were cataloged, documented and built, with a capital-asset inventory listing each kit’s contents (27 to 39 line items per kit). Midway through, UVU’s asset-management office confirmed it would own tagging and checkout, so I handed that scope to them and transferred the finished kits to the CET department rather than build a parallel system. The project was featured in an e2i video.',
    metrics: [
      { label: 'Trainer kits built', value: '30' },
      { label: 'Equipment inventoried', value: '≈$65k' },
      { label: 'Weeks, charter to closeout', value: '7' },
    ],
    video: {
      src: '/projects/techboxes/techboxes-video.mp4',
      poster: '/projects/techboxes/video-poster.jpg',
      caption: 'e2i video on the Tech Boxes project (2 min)',
    },
    images: [
      { src: '/projects/techboxes/boards-assembled.jpg', caption: 'Assembled motor-control trainer boards' },
      { src: '/projects/techboxes/mentoring.jpg', caption: 'Working through an assembly step with a team member' },
      { src: '/projects/techboxes/kit-build.jpg', caption: 'Building out a trainer kit' },
      { src: '/projects/techboxes/components.jpg', caption: 'Components laid out for cataloging' },
    ],
    deliverables: [
      'Project charter with five objectives and budget',
      'Organized inventory and UVU capital-asset import sheet',
      'Assembly instructions and laminated contents list per kit',
      '30 assembled trainer kits',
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
