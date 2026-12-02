import { ClientWorkGroup, ClientWorkItem } from '@/types';

// Role key: PM = Project Manager, SPM = Senior Project Manager.

export const clientWorkGroups: { id: ClientWorkGroup; label: string }[] = [
  { id: 'engineering', label: 'Hardware & engineering' },
  { id: 'software', label: 'Software, data & apps' },
  { id: 'brand', label: 'Brand, marketing & media' },
  { id: 'community', label: 'Community, events & operations' },
];

export const clientWork: ClientWorkItem[] = [
  // Hardware & engineering
  { group: 'engineering', name: 'TechBoxes', term: 'Spring 2025', role: 'SPM / PM', summary: '30 mechatronics trainer kits for UVU courses and high-school checkout, with guidance from Texas Instruments (see case study).' },
  { group: 'engineering', name: 'NICU Speaker', term: 'Spring 2024', role: 'Engineer', summary: 'Housing for a NICU speaker that plays a parent’s heartbeat and voice to their baby (see engineering write-up).' },
  { group: 'engineering', name: 'EZ Turn Sprinkler', term: 'Spring 2024', role: 'Engineer', summary: 'Prototype sprinkler head that is easier to adjust.' },
  { group: 'engineering', name: 'Knights & Necromancers', term: 'Fall 2024', role: 'SPM', summary: '3D modeling of 150 miniatures for resin printing.' },
  { group: 'engineering', name: 'AI Paint', term: 'Fall 2024', role: 'SPM', summary: 'E-ink display that cycles through AI-generated images over the day; team built the code base and API calls.' },
  { group: 'engineering', name: 'SeaBroom', term: 'Fall 2024', role: 'SPM', summary: 'Manufacturing and marketing improvements for a broom made from recycled plastic bottles.' },
  { group: 'engineering', name: 'Mortis Academia', term: 'Spring 2025', role: 'Client / SPM', summary: 'Physical and digital assets for a board game.' },

  // Software, data & apps
  { group: 'software', name: 'Moxtek', term: 'Fall 2025', role: 'SPM', summary: 'Consulted with Moxtek and finalized the scope for a database and UI for X-ray tube lifecycle testing, then supervised the project manager through delivery.' },
  { group: 'software', name: 'DrawFi', term: 'Fall 2025', role: 'SPM', summary: 'Front-end improvements, user management and database work for a construction-finance startup.' },
  { group: 'software', name: 'FormTrack', term: 'Spring 2025', role: 'SPM', summary: 'Construction app for monitoring employees and form submissions.' },
  { group: 'software', name: 'Randon Aviation', term: 'Spring 2026', role: 'SPM', summary: 'Analysis of an existing app ahead of iOS and Android updates.' },
  { group: 'software', name: 'Recap', term: 'Spring 2026', role: 'SPM', summary: 'Built and managed a HubSpot CRM for a client company.' },
  { group: 'software', name: 'Foobar', term: 'Fall 2024', role: 'SPM', summary: 'Educational mod for an RTS game: answer questions or write code in-game to earn upgrades.' },
  { group: 'software', name: 'Tangere', term: 'Spring 2025', role: 'SPM', summary: 'Atomic design system in Figma for an app that sells Goldbacks.' },
  { group: 'software', name: 'The Hub', term: 'Spring 2025', role: 'SPM', summary: 'Wireframes and website for a project-collaboration forum.' },
  { group: 'software', name: 'Enlighten Social', term: 'Spring 2024 – Spring 2025', role: 'PM, then SPM', summary: 'Wireframes and database for a creator-first educational social platform, continued over two terms.' },
  { group: 'software', name: 'ModJobs', term: 'Spring 2024', role: 'PM', summary: 'Website and branding to revive a gig-work startup.' },

  // Brand, marketing & media
  { group: 'brand', name: 'NuSkin', term: 'Spring 2025', role: 'SPM', summary: 'Marketing materials and TikTok influencer work to grow purchases.' },
  { group: 'brand', name: 'SkillCo', term: 'Spring 2025', role: 'SPM', summary: '60-second commercial to drive site traffic and free sign-ups.' },
  { group: 'brand', name: 'Hellshot', term: 'Spring 2025 – Summer 2026', role: 'SPM', summary: '3D assets and an original soundtrack for a game startup, then a second iteration.' },
  { group: 'brand', name: 'Hellsent', term: 'Spring 2025', role: 'SPM', summary: 'Artwork and writing published as a printable tabletop RPG book.' },
  { group: 'brand', name: 'Lunar Fuel', term: 'Spring 2025', role: 'SPM', summary: 'Brand and website redesign for a cheese-crisp company.' },
  { group: 'brand', name: 'ChuckRack', term: 'Spring 2025', role: 'SPM', summary: 'Graphic assets, branding and website redesign.' },
  { group: 'brand', name: 'Killer Spice', term: 'Spring 2025', role: 'SPM', summary: 'Marketing and trade-booth design for a spice-blend company.' },
  { group: 'brand', name: 'Happy Beards', term: 'Spring 2025', role: 'SPM', summary: 'Marketing campaign and templates for a startup.' },
  { group: 'brand', name: 'Cormi Creek', term: 'Fall 2024', role: 'SPM', summary: 'Branding and social templates for a short-term rental property.' },
  { group: 'brand', name: 'GlenRays Corn Maze', term: 'Fall 2025', role: 'SPM / PM', summary: 'Marketing and video campaign.' },
  { group: 'brand', name: 'UCF Social Media', term: 'Summer 2026', role: 'SPM', summary: 'Marketing materials building on the previous year’s work.' },

  // Community, events & operations
  { group: 'community', name: 'Utah County Fair', term: 'Summer 2025', role: 'SPM', summary: 'Rodeo support, arena videography, branding and website work with the fair committee.' },
  { group: 'community', name: 'UCF Events', term: 'Summer 2026', role: 'SPM', summary: 'Resources and on-site management for UCF events.' },
  { group: 'community', name: 'Folklore Symposium', term: 'Spring 2025', role: 'SPM', summary: 'Organized and hosted the event, with documentation and marketing.' },
  { group: 'community', name: 'Wee Care', term: 'Summer 2025', role: 'SPM', summary: 'Onboarding and SOPs for parents entering a UVU program.' },
  { group: 'community', name: 'Willy the Wolverine jacket', term: 'Spring 2024', role: 'PM', summary: 'Coordinated a custom leather mascot jacket and university patches.' },
  { group: 'community', name: 'Innovation Certificate', term: 'Fall 2020 – Spring 2021', role: 'PM', summary: 'Drafted requirements and the approval application for a new UVU certificate.' },
  { group: 'community', name: 'Microsoft urban development', term: 'Spring 2021', role: 'PM', summary: 'Analysis of training and internet access to grow remote work in a local market.' },
  { group: 'community', name: 'Den Task Force', term: 'Spring 2021', role: 'PM', summary: 'Student-section culture and attendance study with UVU Athletics.' },
];

/** Projects overseen as Project Success Manager, by term. Projects that did not launch are left out. */
export const oversight: { term: string; projects: string[] }[] = [
  {
    term: 'Spring 2026',
    projects: [
      'AI Ster', 'Alpha Aviation', 'Artificially Arranged', 'Chicana Nails & Spa', 'Hobby Goblin Games', 'Hellshot 2',
      'Lila Jo', 'JT SWPPP', 'PickPocket 2', 'Pocholas', 'Killer Spice 2', 'Screenplay', 'Sticking Together',
      'UCF Social Media', 'Terra Scout', 'Vowlet',
    ],
  },
  { term: 'Summer 2026', projects: ['e2i Awareness', 'Mountainland Region', 'PBL Marketing', 'UVU WFA'] },
  {
    term: 'Fall 2026',
    projects: ['Hopework Coaching', 'Pro Bargain Delivery', 'Happier US', 'Zeva', 'Verisim', 'Lexine', 'MVHS Football Marketing'],
  },
];
