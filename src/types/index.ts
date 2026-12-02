export interface ProjectImage {
  /** Local path under /public (e.g. /projects/x.jpg) or a full URL. */
  src: string;
  caption: string;
}

export interface BaseProject {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  /** Paragraphs separated by a blank line. */
  fullDescription: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
  deliverables?: string[];
  links?: { label: string; url: string }[];
}

export interface EngineeringProject extends BaseProject {
  /** Drawing-style reference, e.g. ENG-01. */
  code: string;
  /** Short state shown in the title block, e.g. Patented, Prototype. */
  status: string;
  period: string;
  images: ProjectImage[];
  technicalSpecs?: { label: string; value: string }[];
  /** How the project developed, oldest stage first. */
  timeline?: { date?: string; stage: string; detail: string }[];
}

export interface ProjectVideo {
  src: string;
  poster: string;
  caption: string;
}

export interface ManagementProject extends BaseProject {
  /** Short name for the in-page contents bar. */
  navLabel?: string;
  role: string;
  scope: string;
  period: string;
  images?: ProjectImage[];
  video?: ProjectVideo;
  challenge: string;
  methodology: string;
  results: string;
}

/** One role in the career history. */
export interface ExperienceEntry {
  role: string;
  organization: string;
  start: string;
  end: string;
  highlights: string[];
}

export type ClientWorkGroup = 'engineering' | 'software' | 'brand' | 'community';

export interface ClientWorkItem {
  name: string;
  term: string;
  role: string;
  summary: string;
  group: ClientWorkGroup;
}
