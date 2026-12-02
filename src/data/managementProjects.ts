import { ManagementProject } from '@/types';

export const managementProjects: ManagementProject[] = [
  {
    id: 'e2i-pbl-portfolio',
    navLabel: 'e2i portfolio',
    role: 'Project Success Manager (previously PM, then Senior PM)',
    scope: '35+ client projects a year, 17 project managers',
    period: 'Feb 2024 – present',
    title: 'Project-based learning portfolio at UVU e2i',
    category: 'Portfolio & program management',
    shortDescription:
      'I run a portfolio of 35+ client projects a year and lead 17 project managers, pairing student teams with clients such as NuSkin, Huntsman Cancer Institute, Moxtek and Randon Aviation.',
    fullDescription:
      'Utah Valley University’s Education-2-Impact (e2i) project-based learning program staffs real client projects with student teams. I joined as a Project Manager in February 2024, became a Senior Project Manager in June 2025 and have been the Project Success Manager since February 2026.',
    tags: ['Process improvement', 'Forecasting', 'Phase gates', 'Standard work & SOPs', 'Training design', 'Notion'],
    challenge:
      'Every semester brings dozens of new projects with real sponsors expecting real deliverables, staffed by student teams and led by project managers who are still learning the job themselves. Scope, schedule and quality have to hold up across very different kinds of work, from hardware and software to marketing and events.',
    methodology:
      'Schedules and budgets were estimated by guesswork, so I built a forecasting formula from a year of the program’s project data and paired it with standard templates and phase gates from scoping through launch. I wrote the program’s SOPs and training manuals and revise them every semester based on where projects stalled the term before. I built a Notion database linking clients, staffing, status and cost, so leadership sees 20+ concurrent projects in one view. I train the 17 project managers in weekly workshops, with case-study analysis and peer evaluation added to the curriculum, and I scope projects directly with clients to set scope, schedule and budget.',
    results:
      'Projects across a 35+ project annual portfolio now reach launch faster and more predictably, on shared standard work instead of one-off processes. During a leadership transition I served as interim co-director with no missed project deliveries.',
    metrics: [
      { label: 'Client projects per year', value: '35+' },
      { label: 'Project managers led', value: '17' },
      { label: 'Missed deliveries as interim co-director', value: '0' },
    ],
    deliverables: [
      'Schedule and budget forecasting model from a year of project data',
      'Standard templates and phase gates from scoping to launch',
      'SOPs and training manuals, revised each semester',
      'Notion portfolio database for clients, staffing, status and cost',
    ],
  },
  {
    id: 'techboxes',
    navLabel: 'Tech Boxes',
    role: 'Project manager',
    scope: '4 students, 7 weeks, $5,300 budget',
    period: 'Spring 2025',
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
    navLabel: 'Clicklease',
    role: 'Product intern',
    scope: 'Operations, finance and risk teams',
    period: 'Jun – Dec 2025',
    title: 'Reporting automation at Clicklease',
    category: 'Fintech operations',
    shortDescription:
      'Product intern at an equipment-leasing fintech: automated Jira workflows, replaced manual status reporting with Python and Sigma dashboards, and drafted a plan to automate metric collection and compliance checks.',
    fullDescription:
      'June to December 2025, working across operations, finance, risk and engineering at Clicklease, LLC.',
    tags: ['Jira automation', 'Python', 'Sigma', 'Snowflake', 'Data governance', 'Executive reporting'],
    challenge:
      'Work spanning operations, finance, risk and engineering needed consistent tracking, clear ownership and reporting that leadership could act on.',
    methodology:
      'I automated Jira workflows and built Python and Sigma dashboards for the operations, finance and risk teams. I drafted a data governance plan that used Claude and Snowflake to automate metric collection and compliance checks, and tracked actions, dependencies and emerging risks across teams.',
    results:
      'The dashboards replaced manual status reporting for operations, finance and risk. I presented progress and recommendations to executive leadership in weekly cross-functional meetings.',
    deliverables: [
      'Automated Jira workflows',
      'Python and Sigma dashboards replacing manual status reports',
      'Data governance plan for automated metrics and compliance checks',
    ],
  },
];
