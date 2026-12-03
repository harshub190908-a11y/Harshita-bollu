import { useEffect, useState } from 'react';
import { AgentDrawer } from './components/AgentDrawer';
import { BuildWorkspace } from './components/BuildWorkspace';
import { DiscoverWorkspace } from './components/DiscoverWorkspace';
import { OpportunitiesWorkspace } from './components/OpportunitiesWorkspace';
import { OverviewWorkspace } from './components/OverviewWorkspace';
import { RoadmapWorkspace } from './components/RoadmapWorkspace';
import { createPresetForStage } from './data/journeyPresets';
import type {
  AlternativePathway,
  ApplicationStatus,
  CareerOSState,
  DiscoveryRecommendation,
  DiscoveryReport,
  NavSection,
  PortfolioProject,
  RoadmapMilestone,
  SkillItem,
  StudentStageId,
  WeeklyActionItem,
} from './types';

const STORAGE_KEY = 'compass_os_state_v1';

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'discover', label: 'Discover' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'build', label: 'Skills & Projects' },
  { id: 'opportunities', label: 'Opportunities' },
];

function loadInitialState(): CareerOSState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as CareerOSState;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return createPresetForStage('class_10');
}

export default function App() {
  const [state, setState] = useState<CareerOSState>(loadInitialState);
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [agentOpen, setAgentOpen] = useState(false);
  const [agentPrefillPrompt, setAgentPrefillPrompt] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota or private mode storage errors
    }
  }, [state]);

  function handleSelectStage(stage: StudentStageId) {
    setState(createPresetForStage(stage));
  }

  function handleOpenAgent(prefillPrompt?: string) {
    setAgentPrefillPrompt(prefillPrompt);
    setAgentOpen(true);
  }

  function handleToggleWeeklyTask(id: string) {
    setState((prev) => ({
      ...prev,
      weeklyPlan: prev.weeklyPlan.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      ),
    }));
  }

  function handleUpdateProfileGoal(
    name: string,
    targetCareer: string,
    weeklyHours: number
  ) {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name,
        targetCareer,
        weeklyHours,
      },
    }));
  }

  function handleSaveDiscoveryReport(report: DiscoveryReport) {
    setState((prev) => ({
      ...prev,
      lastDiscoveryReport: report,
    }));
  }

  function handleAdoptCareer(rec: DiscoveryRecommendation) {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        targetCareer: rec.title,
        streamOrMajor: rec.streamOrDegree,
      },
    }));
  }

  function handleToggleMilestone(id: string) {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === id ? { ...m, completed: !m.completed } : m
      ),
    }));
  }

  function handleAddMilestone(milestone: RoadmapMilestone) {
    setState((prev) => ({
      ...prev,
      milestones: [...prev.milestones, milestone],
    }));
  }

  function handleReplaceRoadmap(
    milestones: RoadmapMilestone[],
    alternativePathways: AlternativePathway[]
  ) {
    setState((prev) => ({
      ...prev,
      milestones,
      alternativePathways,
    }));
  }

  function handleUpdateSkillLevel(id: string, level: SkillItem['level']) {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, level } : s)),
    }));
  }

  function handleAddSkill(skill: SkillItem) {
    setState((prev) => ({
      ...prev,
      skills: [...prev.skills, skill],
    }));
  }

  function handleToggleProjectStep(projectId: string, stepIndex: number) {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const nextSteps = p.architectureSteps.map((step, idx) =>
          idx === stepIndex ? { ...step, done: !step.done } : step
        );
        const allDone = nextSteps.every((s) => s.done);
        const anyDone = nextSteps.some((s) => s.done);
        return {
          ...p,
          architectureSteps: nextSteps,
          status: allDone ? 'Shipped' : anyDone ? 'In Progress' : 'Planned',
        };
      }),
    }));
  }

  function handleAddProject(project: PortfolioProject) {
    setState((prev) => ({
      ...prev,
      projects: [project, ...prev.projects],
    }));
  }

  function handleUpdateOpportunityStatus(
    id: string,
    status: ApplicationStatus
  ) {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id ? { ...o, status } : o
      ),
    }));
  }

  function handleAppendAgentMessages(
    userMsg: string,
    agentReply: string,
    proactiveNudge: string
  ) {
    setState((prev) => ({
      ...prev,
      agentMessages: [
        ...prev.agentMessages,
        {
          id: `u-${Date.now()}`,
          role: 'user',
          content: userMsg,
          timestamp: 'Just now',
        },
        {
          id: `a-${Date.now() + 1}`,
          role: 'agent',
          content: agentReply,
          proactiveNudge,
          timestamp: 'Just now',
        },
      ],
    }));
  }

  function handleApplyWeeklyPlan(plan: WeeklyActionItem[]) {
    setState((prev) => ({
      ...prev,
      weeklyPlan: plan,
    }));
  }

  function handleResetDemo() {
    setState(createPresetForStage('class_10'));
    setActiveSection('overview');
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Three-Zone Top Bar Contract */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveSection('overview')}
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            CompassOS
          </button>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-blue-700 text-slate-900'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleOpenAgent()}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Ask Career Agent
            </button>
          </div>
        </div>

        {/* Mobile Secondary Scroll Nav (non-sticky to respect 15% mobile cap) */}
        <nav
          className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium text-slate-600"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`py-1.5 border-b-2 whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-blue-700 text-slate-900'
                    : 'border-transparent text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeSection === 'overview' && (
          <OverviewWorkspace
            state={state}
            onSelectStage={handleSelectStage}
            onNavigate={setActiveSection}
            onToggleWeeklyTask={handleToggleWeeklyTask}
            onOpenAgent={handleOpenAgent}
            onUpdateProfileGoal={handleUpdateProfileGoal}
          />
        )}

        {activeSection === 'discover' && (
          <DiscoverWorkspace
            profile={state.profile}
            lastReport={state.lastDiscoveryReport}
            onSaveReport={handleSaveDiscoveryReport}
            onAdoptCareer={handleAdoptCareer}
          />
        )}

        {activeSection === 'roadmap' && (
          <RoadmapWorkspace
            profile={state.profile}
            milestones={state.milestones}
            alternativePathways={state.alternativePathways}
            skills={state.skills}
            onToggleMilestone={handleToggleMilestone}
            onAddMilestone={handleAddMilestone}
            onReplaceRoadmap={handleReplaceRoadmap}
          />
        )}

        {activeSection === 'build' && (
          <BuildWorkspace
            profile={state.profile}
            skills={state.skills}
            projects={state.projects}
            onUpdateSkillLevel={handleUpdateSkillLevel}
            onAddSkill={handleAddSkill}
            onToggleProjectStep={handleToggleProjectStep}
            onAddProject={handleAddProject}
          />
        )}

        {activeSection === 'opportunities' && (
          <OpportunitiesWorkspace
            profile={state.profile}
            skills={state.skills}
            projects={state.projects}
            opportunities={state.opportunities}
            onUpdateStatus={handleUpdateOpportunityStatus}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            CompassOS · Personal AI Career Companion from Class 10 to First Job
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleResetDemo}
              className="text-slate-600 hover:text-slate-900 underline underline-offset-2"
            >
              Reset Demo Journey
            </button>
          </div>
        </div>
      </footer>

      {/* Block 8: Personal AI Career Agent Drawer */}
      <AgentDrawer
        open={agentOpen}
        initialPrompt={agentPrefillPrompt}
        state={state}
        onClose={() => setAgentOpen(false)}
        onAppendMessages={handleAppendAgentMessages}
        onApplyWeeklyPlan={handleApplyWeeklyPlan}
      />
    </div>
  );
}
