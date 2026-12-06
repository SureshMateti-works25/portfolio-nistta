export type ThemeMode = 'dark' | 'light' | 'cyber';

export interface Solution {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  iconName: string;
  features: string[];
  supportedPlatforms: ('Web' | 'iOS' | 'Android' | 'Cloud' | 'AI Engine')[];
  impactMetric: string;
  accentColor: string;
  image: string;
  featuredApp: string;
}

export interface Industry {
  id: string;
  name: string;
  group: 'Healthcare & Clinical' | 'Property & Living' | 'Lifestyle & Wellness' | 'Retail & F&B' | 'Logistics & Utilities' | 'Education';
  tagline: string;
  description: string;
  painPoints: string[];
  nisttaSolutions: string[];
  keyApplications: string[];
  image: string;
  iconName: string;
  colorScheme: {
    from: string;
    to: string;
    badge: string;
  };
  metrics: {
    label: string;
    value: string;
  }[];
}

export interface Service {
  id: string;
  title: string;
  category: 'Website Development' | 'Application Development' | 'Mobile Application Development' | 'AI Services' | 'Cloud & Architecture';
  badge: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  technologies: string[];
  deliverables: string[];
  caseStudyHighlight: string;
  color: string;
}

export interface Application {
  id: string;
  title: string;
  tagline: string;
  domain: string;
  category: 'Healthcare' | 'Real Estate' | 'Food & Beverage' | 'Logistics' | 'Retail' | 'Lifestyle' | 'Education' | 'AI Tools' | 'Engineering' | 'CRM & Automation';
  industryId: string;
  serviceType: ('Website' | 'Web SaaS' | 'Mobile App' | 'AI Automation')[];
  description: string;
  heroImage: string;
  galleryImages: string[];
  features: string[];
  techStack: string[];
  clientImpact: {
    metric: string;
    label: string;
  }[];
  architecture: {
    client: string;
    backend: string;
    database: string;
    aiCloud: string;
  };
  isFlagship?: boolean;
  isRecent?: boolean;
  releaseDate?: string;
  repoUrl?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  organization: string;
  industry: string;
  content: string;
  rating: number;
  avatar: string;
}
