export type SocialProfileId = 'github' | 'linkedin' | 'leetcode' | 'hackerrank' | 'codechef';

export interface SocialProfile {
  id: SocialProfileId;
  label: string;
  handle: string;
  url: string;
  description: string;
  isCodingProfile: boolean;
}

export interface Profile {
  brand: string;
  fullName: string;
  headline: string;
  tagline: string;
  location: string;
  availability: string;
  bio: string;
  email: string;
  phone: { countryCode: string; digitGroups: readonly [string, string] };
  profileImage: string;
  resumeUrl?: string;
}

export interface EducationEntry {
  institution: string;
  qualification: string;
  period: string;
  result?: string;
  status?: 'current' | 'completed';
}

export interface SkillGroup {
  id: 'frontend' | 'backend-data' | 'tools' | 'concepts';
  label: string;
  skills: readonly string[];
}

export interface FocusArea {
  title: string;
  description: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface FeaturedProject {
  slug: 'weatherhub' | 'hrms-pro' | 'choozcareer' | 'squad-collaboration-hub' | 'sandaway' | 'employee-life-role-collaboration';
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  overview: string;
  stack: readonly string[];
  stackPending?: boolean;
  features: readonly string[];
  images: readonly ProjectImage[];
  liveUrl?: string;
  repoUrl?: string;
  fallbackMotif: 'weather' | 'hrms' | 'career' | 'team' | 'sandaway' | 'people';
  highlights: readonly string[];
  stackLabel?: string;
  detailsId?: string;
  interactiveModule?: 'skill-matrix' | 'sand-away' | 'role-workflow';
}

export interface CompactProjectGroup {
  id: 'games' | 'utilities';
  title: string;
  stackLabel: string;
  items: readonly { name: string; description: string; repoUrl?: string }[];
}

export interface Achievement {
  title: string;
  description: string;
  date?: string;
  distinction?: string;
}

export interface LifeSkill {
  title: string;
  credential: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
}
