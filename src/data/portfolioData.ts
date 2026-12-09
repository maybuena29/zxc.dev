import profileJson from '../../data/profile.json';
import projectsJson from '../../data/projects.json';
import skillsJson from '../../data/skills.json';
import experienceJson from '../../data/experience.json';
import educationJson from '../../data/education.json';
import timelineJson from '../../data/timeline.json';
import futureJson from '../../data/future.json';
import contactJson from '../../data/contact.json';
import settingsJson from '../../data/settings.json';

import type {
  ContactData,
  EducationItem,
  ExperienceItem,
  FutureData,
  ProfileData,
  ProjectItem,
  SkillsData,
  StationId,
  StationMeta,
  TimelineItem,
  WorkspaceSettingsData,
} from '../types/portfolio';

export const profileData = profileJson as ProfileData;
export const projectsData = projectsJson as ProjectItem[];
export const skillsData = skillsJson as SkillsData;
export const experienceData = experienceJson as ExperienceItem[];
export const educationData = educationJson as EducationItem[];
export const timelineData = timelineJson as TimelineItem[];
export const futureData = futureJson as FutureData;
export const contactData = contactJson as ContactData;
export const defaultSettingsData = settingsJson as WorkspaceSettingsData;

export const featuredProjects: ProjectItem[] = profileData.featuredProjectIds
  .map((id) => projectsData.find((p) => p.id === id))
  .filter((p): p is ProjectItem => Boolean(p));

export function getProjectById(id: string): ProjectItem | undefined {
  return projectsData.find((p) => p.id === id);
}

export function getSkillsByCategory(categoryId: string) {
  return skillsData.skills.filter((s) => s.category === categoryId);
}

export function formatPeriod(start: string, end: string | null): string {
  const formatMonth = (val: string) => {
    const [year, month] = val.split('-');
    if (!month) return val;
    const date = new Date(Number(year), Number(month) - 1, 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };
  return `${formatMonth(start)} — ${end ? formatMonth(end) : 'Present'}`;
}

/**
 * Shared station registry for the cutaway studio workspace.
 * Room footprint: X in [-3.5, 3.5], Z in [-3.2, 3.2], Y in [0, 3.4].
 */
export const WORKSPACE_STATIONS: Record<StationId, StationMeta> = {
  overview: {
    id: 'overview',
    label: 'Workspace Overview',
    shortLabel: 'Room',
    subtitle: 'Cutaway view of the zxc.dev developer studio',
    cameraPosition: [4.65, 3.85, 4.75],
    cameraTarget: [-0.25, 0.95, -0.35],
    accentColor: '#22d3ee',
  },
  about: {
    id: 'about',
    label: 'Main Workstation',
    shortLabel: 'About',
    subtitle: 'Profile, engineering values & workstation',
    cameraPosition: [0.85, 1.48, -0.72],
    cameraTarget: [0.85, 1.18, -2.75],
    accentColor: '#22d3ee',
  },
  projects: {
    id: 'projects',
    label: 'Project Showcase',
    shortLabel: 'Projects',
    subtitle: `${projectsData.length} shipped & active engineering systems`,
    cameraPosition: [-1.15, 1.55, 0.25],
    cameraTarget: [-3.35, 1.48, 0.25],
    accentColor: '#38bdf8',
  },
  skills: {
    id: 'skills',
    label: 'Tech Stack & Bookshelf',
    shortLabel: 'Skills',
    subtitle: `${skillsData.skills.length} tools across ${skillsData.categories.length} domains`,
    cameraPosition: [-1.1, 1.48, 1.15],
    cameraTarget: [-3.2, 1.32, 1.15],
    accentColor: '#34d399',
  },
  experience: {
    id: 'experience',
    label: 'Career Timeline',
    shortLabel: 'Career',
    subtitle: 'Professional journey & milestones (2017–2026)',
    cameraPosition: [2.15, 1.54, -0.85],
    cameraTarget: [2.55, 1.55, -3.05],
    accentColor: '#a78bfa',
  },
  credentials: {
    id: 'credentials',
    label: 'Credentials & Honors',
    shortLabel: 'Awards',
    subtitle: 'Education, Magna Cum Laude & Codefest 2019',
    cameraPosition: [0.85, 1.92, -0.95],
    cameraTarget: [0.85, 1.96, -2.95],
    accentColor: '#fbbf24',
  },
  future: {
    id: 'future',
    label: 'R&D Console & Roadmap',
    shortLabel: 'Roadmap',
    subtitle: '2026–2028 architecture & research goals',
    cameraPosition: [1.45, 1.55, 2.85],
    cameraTarget: [0.15, 0.72, 1.95],
    accentColor: '#f472b6',
  },
  contact: {
    id: 'contact',
    label: 'Comms Dock & CV',
    shortLabel: 'Contact',
    subtitle: 'Direct email, GitHub & downloadable resume',
    cameraPosition: [-1.45, 1.25, 2.35],
    cameraTarget: [-3.15, 0.65, 2.35],
    accentColor: '#2dd4bf',
  },
};

export const STATION_ORDER: StationId[] = [
  'overview',
  'about',
  'projects',
  'skills',
  'experience',
  'credentials',
  'future',
  'contact',
];
