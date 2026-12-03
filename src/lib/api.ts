import type {
  AlternativePathway,
  DiscoveryReport,
  OpportunityItem,
  OpportunityReadinessReport,
  PortfolioProject,
  RoadmapMilestone,
  SkillItem,
  StudentProfile,
  WeeklyActionItem,
} from '../types';

async function postJson<TResponse>(url: string, body: unknown): Promise<TResponse> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errMsg =
      typeof payload?.error === 'string'
        ? payload.error
        : `Request failed with status ${response.status}`;
    throw new Error(errMsg);
  }
  return payload as TResponse;
}

export async function runCareerDiscovery(input: {
  studentStage: string;
  interests: string[];
  favoriteSubjects: string[];
  workStyle: string;
  constraints: string;
  freeformNote: string;
}): Promise<DiscoveryReport> {
  return postJson<DiscoveryReport>('/api/career/discover', input);
}

export async function generateCareerRoadmap(input: {
  studentStage: string;
  targetCareer: string;
  streamOrMajor: string;
  currentSkills: string[];
  weeklyHours: number;
}): Promise<{
  milestones: Omit<RoadmapMilestone, 'id' | 'completed'>[];
  alternativePathways: AlternativePathway[];
}> {
  return postJson('/api/career/roadmap', input);
}

export async function generateProjectBlueprint(input: {
  studentStage: string;
  targetCareer: string;
  currentSkills: string[];
  projectTopic: string;
  difficulty: string;
}): Promise<{
  title: string;
  difficulty: PortfolioProject['difficulty'];
  problemStatement: string;
  techStack: string[];
  architectureSteps: string[];
  githubRepoHint: string;
  resumeBullet: string;
}> {
  return postJson('/api/career/project-blueprint', input);
}

export async function analyzeOpportunityReadiness(input: {
  profile: StudentProfile;
  skills: SkillItem[];
  projects: PortfolioProject[];
  opportunity: OpportunityItem;
}): Promise<OpportunityReadinessReport> {
  return postJson('/api/career/match-opportunity', input);
}

export async function askCareerAgent(input: {
  profile: StudentProfile;
  milestones: RoadmapMilestone[];
  skills: SkillItem[];
  projects: PortfolioProject[];
  opportunities: OpportunityItem[];
  prompt: string;
}): Promise<{
  agentReply: string;
  proactiveNudge: string;
  weeklyPlan: Omit<WeeklyActionItem, 'id' | 'done'>[];
}> {
  return postJson('/api/career/agent-plan', input);
}
