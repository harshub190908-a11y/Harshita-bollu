export type StudentStageId =
  | 'class_10'
  | 'class_12'
  | 'college_mid'
  | 'final_year';

export type NavSection =
  | 'overview'
  | 'discover'
  | 'roadmap'
  | 'build'
  | 'opportunities';

export interface StudentProfile {
  name: string;
  stage: StudentStageId;
  stageLabel: string;
  location: string;
  targetCareer: string;
  streamOrMajor: string;
  weeklyHours: number;
  interests: string[];
  favoriteSubjects: string[];
  workStyle: string;
  goalSummary: string;
  avatarUrl: string;
}

export interface RoadmapMilestone {
  id: string;
  phase: 'now' | 'semester' | 'launch';
  title: string;
  category: 'learning' | 'project' | 'opportunity' | 'identity';
  estHours: number;
  resourceHint: string;
  outcome: string;
  completed: boolean;
}

export interface AlternativePathway {
  title: string;
  whyConsider: string;
  overlapSkills: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: 'Need to Learn' | 'Learning' | 'Practiced' | 'Project-Ready';
  priority: 'Core' | 'Supporting';
  dailyTask: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  status: 'Planned' | 'In Progress' | 'Shipped';
  difficulty: 'Starter' | 'Intermediate' | 'Capstone';
  problemStatement: string;
  techStack: string[];
  architectureSteps: { label: string; done: boolean }[];
  githubRepoHint: string;
  resumeBullet: string;
}

export type ApplicationStatus =
  | 'Saved'
  | 'Preparing'
  | 'Applied'
  | 'Interviewing';

export interface OpportunityItem {
  id: string;
  title: string;
  type: 'Hackathon' | 'Internship' | 'Scholarship' | 'Fellowship' | 'Competition';
  organizer: string;
  deadline: string;
  eligibleStages: StudentStageId[];
  requiredSkills: string[];
  mode: string;
  summary: string;
  status: ApplicationStatus;
}

export interface WeeklyActionItem {
  id: string;
  title: string;
  block: 'Learn' | 'Build' | 'Apply' | 'Explore';
  duration: string;
  reason: string;
  done: boolean;
}

export interface DiscoveryRecommendation {
  title: string;
  streamOrDegree: string;
  horizon: string;
  whyItFits: string;
  coreSkills: string[];
  entryExamsOrSteps: string[];
  emergingOutlook: string;
}

export interface DiscoveryReport {
  summary: string;
  recommendations: DiscoveryRecommendation[];
  immediateNextStep: string;
}

export interface OpportunityReadinessReport {
  eligibilityVerdict: 'Eligible Now' | 'Stretch Goal' | 'Needs Foundation';
  strengthsMatched: string[];
  missingGaps: string[];
  prepPlan7Days: string[];
  tailoredPitch: string;
}

export interface CareerOSState {
  profile: StudentProfile;
  milestones: RoadmapMilestone[];
  alternativePathways: AlternativePathway[];
  skills: SkillItem[];
  projects: PortfolioProject[];
  opportunities: OpportunityItem[];
  weeklyPlan: WeeklyActionItem[];
  agentMessages: {
    id: string;
    role: 'user' | 'agent';
    content: string;
    proactiveNudge?: string;
    timestamp: string;
  }[];
  lastDiscoveryReport: DiscoveryReport | null;
}
