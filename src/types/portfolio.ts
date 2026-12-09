export interface ProfileData {
  id: string;
  personal: {
    firstName: string;
    lastName: string;
    displayName: string;
    title: string;
    headline: string;
    location: {
      country: string;
    };
    availability: string;
  };
  about: {
    summary: string;
    careerObjective: string;
  };
  professionalProfile: {
    currentRole: string;
    currentCompany: string;
    specialization: string[];
  };
  yearsOfExperience: {
    professional: number;
    industryStart: number;
  };
  strengths: string[];
  coreValues: string[];
  interests: string[];
  featuredProjectIds: string[];
  quickFacts: {
    graduationAward: string;
    academicRecognition: string;
    codeCompetition: string;
    preferredStack: string[];
  };
  metadata: {
    version: number;
    lastUpdated: string;
    source: string;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  featured: boolean;
  status: string;
  company: string;
  client?: string;
  role: string;
  repoUrl?: string;
  liveUrl?: string;
  period: {
    start: string;
    end: string | null;
  };
  summary: string;
  description?: string;
  responsibilities?: string[];
  technologies: string[];
  highlights: string[];
  skills: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  priority: number;
  description: string;
  skills: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  experienceLevel: string;
  featured?: boolean;
  years?: number;
  description?: string;
  relatedProjects?: string[];
}

export interface SkillsData {
  version: number;
  lastUpdated: string;
  categories: SkillCategory[];
  skills: SkillItem[];
  featuredSkills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType: string;
  start: string;
  end: string | null;
  current: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  projects: string[];
}

export interface EducationAward {
  title: string;
  event: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  specialization?: string;
  level: string;
  startYear: number;
  endYear: number;
  honors?: string[];
  thesis?: {
    title: string;
    projectId: string;
  };
  awards: EducationAward[];
  description?: string;
}

export interface TimelineItem {
  id: string;
  year: number;
  type: string;
  title: string;
  organization?: string;
  description: string;
  related?: {
    educationId?: string;
    achievementId?: string;
    projectId?: string;
    experienceId?: string;
  };
}

export interface FutureGoal {
  title: string;
  description: string;
  category: string;
  timeframe: string;
  technologies: string[];
}

export interface FutureData {
  version: number;
  lastUpdated: string;
  goals: FutureGoal[];
}

export interface ContactData {
  email: string;
  website: string;
  github: {
    username: string;
    url: string;
  };
  resume: {
    enabled: boolean;
    filename: string;
  };
  socials: Array<{ label: string; url: string }>;
  preferredContact: string;
}

export interface WorkspaceSettingsData {
  theme: {
    default: 'night' | 'day';
    allowSwitch: boolean;
  };
  environment: {
    weather: string;
    ambientAudio: boolean;
    backgroundMusic: boolean;
    particles: boolean;
  };
  camera: {
    fov: number;
    smoothMovement: boolean;
    smoothRotation: boolean;
  };
  controls: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
  performance: {
    targetFPSDesktop: number;
    targetFPSMobile: number;
    dynamicQuality: boolean;
  };
  accessibility: {
    reduceMotion: boolean;
    subtitles: boolean;
    highContrast: boolean;
  };
  developer: {
    showFPS: boolean;
    debug: boolean;
  };
}

export type StationId =
  | 'overview'
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'credentials'
  | 'future'
  | 'contact';

export interface StationMeta {
  id: StationId;
  label: string;
  shortLabel: string;
  subtitle: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  accentColor: string;
}
