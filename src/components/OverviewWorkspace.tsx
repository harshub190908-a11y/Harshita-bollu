import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Compass,
  FolderGit2,
  Map,
  Sparkles,
  Target,
  UserCheck,
} from 'lucide-react';
import {
  HERO_DESK_IMAGE_URL,
  JOURNEY_BANNER_IMAGE_URL,
  STAGE_META,
} from '../data/journeyPresets';
import type { CareerOSState, NavSection, StudentStageId } from '../types';
import { SafeImage } from './SafeImage';

interface OverviewWorkspaceProps {
  state: CareerOSState;
  onSelectStage: (stage: StudentStageId) => void;
  onNavigate: (section: NavSection) => void;
  onToggleWeeklyTask: (id: string) => void;
  onOpenAgent: (prefillPrompt?: string) => void;
  onUpdateProfileGoal: (name: string, targetCareer: string, weeklyHours: number) => void;
}

export function OverviewWorkspace({
  state,
  onSelectStage,
  onNavigate,
  onToggleWeeklyTask,
  onOpenAgent,
  onUpdateProfileGoal,
}: OverviewWorkspaceProps) {
  const { profile, milestones, skills, projects, opportunities, weeklyPlan } = state;

  const completedMilestones = milestones.filter((m) => m.completed).length;
  const readySkills = skills.filter(
    (s) => s.level === 'Project-Ready' || s.level === 'Practiced'
  ).length;
  const shippedProjects = projects.filter((p) => p.status === 'Shipped').length;
  const activeApps = opportunities.filter(
    (o) => o.status !== 'Saved' && o.eligibleStages.includes(profile.stage)
  ).length;
  const completedWeekly = weeklyPlan.filter((w) => w.done).length;

  const latestAgentMessage = [...state.agentMessages]
    .reverse()
    .find((m) => m.role === 'agent');

  return (
    <div className="space-y-8">
      {/* Live Student Journey Stage Switcher */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-blue-700 mb-1">
              Live Student Journey Simulator · Class 10 to First Job
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance">
              One personal Career OS that grows with every academic milestone
            </h1>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('discover')}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Take AI Assessment
            </button>
            <button
              type="button"
              onClick={() => onOpenAgent()}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Plan My Week
            </button>
          </div>
        </div>

        {/* Segmented Stage Control */}
        <div className="pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <span className="text-sm font-medium text-slate-700">
              Explore a stage in {profile.name}&rsquo;s journey (or customize below):
            </span>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              4 stages · Instant state transition
            </span>
          </div>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 bg-slate-100 p-1.5 rounded-xl"
            role="tablist"
            aria-label="Student Journey Stages"
          >
            {STAGE_META.map((stage, idx) => {
              const active = profile.stage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectStage(stage.id)}
                  className={`text-left px-3.5 py-2.5 rounded-lg transition-colors ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold whitespace-nowrap">
                      0{idx + 1}. {stage.shortLabel}
                    </span>
                    {active && (
                      <span className="text-xs font-medium text-blue-700 whitespace-nowrap">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hero Split: Student Profile & Current Goal + Editorial Study Visual */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start gap-4">
              <SafeImage
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                fallbackLabel={profile.name}
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{profile.stageLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{profile.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {profile.weeklyHours} hrs/week available
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-slate-900 mt-1">
                  {profile.name} — {profile.targetCareer}
                </h2>
                <p className="text-sm text-slate-600 mt-1">{profile.streamOrMajor}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-700">
              {profile.goalSummary}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span className="font-medium text-slate-700">Focus areas:</span>
              {profile.interests.map((interest, idx) => (
                <span key={interest}>
                  {interest}
                  {idx < profile.interests.length - 1 ? ' ·' : ''}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Inline Profile Calibration */}
          <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-slate-600 block mb-1">
                Student Name
              </span>
              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  onUpdateProfileGoal(
                    e.target.value,
                    profile.targetCareer,
                    profile.weeklyHours
                  )
                }
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-slate-600 block mb-1">
                Target Career
              </span>
              <input
                type="text"
                value={profile.targetCareer}
                onChange={(e) =>
                  onUpdateProfileGoal(
                    profile.name,
                    e.target.value,
                    profile.weeklyHours
                  )
                }
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-slate-600 block mb-1">
                Weekly Hours
              </span>
              <input
                type="number"
                min={2}
                max={45}
                value={profile.weeklyHours}
                onChange={(e) =>
                  onUpdateProfileGoal(
                    profile.name,
                    profile.targetCareer,
                    Number(e.target.value) || 8
                  )
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
          <div className="relative flex-1 min-h-[220px]">
            <SafeImage
              src={HERO_DESK_IMAGE_URL}
              alt="Focused student study workspace with notebook and laptop"
              className="w-full h-full lg:h-full object-cover"
              fallbackLabel="Personal Career Workspace"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent flex flex-col justify-end p-5">
              <p className="text-xs font-medium text-blue-200">
                Block 8 · Personal AI Career Agent
              </p>
              <p className="text-sm text-white mt-1 leading-relaxed">
                {latestAgentMessage?.proactiveNudge ||
                  'Your weekly tasks, skill gaps, and eligible opportunities stay synchronized as you advance.'}
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenAgent(
                    'Review my current progress and suggest my highest-impact action for this week.'
                  )
                }
                className="mt-3 self-start inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-blue-200 transition-colors"
              >
                <span>Open Agent Briefing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('roadmap')}
          className="text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Roadmap Milestones</span>
            <Map className="w-4 h-4 text-blue-700" />
          </div>
          <p className="mt-2 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {completedMilestones} / {milestones.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Completed across short & long horizons
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('build')}
          className="text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Skills Practiced or Ready</span>
            <Target className="w-4 h-4 text-blue-700" />
          </div>
          <p className="mt-2 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {readySkills} / {skills.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Core & supporting competencies tracked
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('build')}
          className="text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Portfolio Projects</span>
            <FolderGit2 className="w-4 h-4 text-blue-700" />
          </div>
          <p className="mt-2 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {shippedProjects} shipped · {projects.length} total
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Backed by GitHub steps & resume bullets
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('opportunities')}
          className="text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Active Opportunity Pipeline</span>
            <UserCheck className="w-4 h-4 text-blue-700" />
          </div>
          <p className="mt-2 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {activeApps} active
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Preparing, applied, or interviewing
          </p>
        </button>
      </section>

      {/* Weekly Action Plan + Connected Architecture Map */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Plan */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                This Week&rsquo;s Career Action Plan
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                {completedWeekly} of {weeklyPlan.length} tasks done · Budgeted for{' '}
                {profile.weeklyHours} hrs/week
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenAgent(
                  `Refresh my 4-task weekly action plan for ${profile.weeklyHours} hours/week based on my latest completed skills and deadlines.`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Re-plan with AI Agent</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100 mt-2">
            {weeklyPlan.map((task) => (
              <div key={task.id} className="py-3.5 flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => onToggleWeeklyTask(task.id)}
                  aria-label={`Mark ${task.title} as ${
                    task.done ? 'incomplete' : 'complete'
                  }`}
                  className="mt-0.5 text-slate-400 hover:text-blue-700 transition-colors shrink-0"
                >
                  {task.done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <Circle className="w-5 h-5" />
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-700">{task.block}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{task.duration}</span>
                    {task.done && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-700 font-medium">Completed</span>
                      </>
                    )}
                  </div>
                  <p
                    className={`text-sm font-medium mt-0.5 ${
                      task.done ? 'line-through text-slate-400' : 'text-slate-900'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">{task.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connected Career OS Loop */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              How Your Career OS Connects
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              4 core blocks unified by your Personal AI Career Agent
            </p>

            <div className="mt-4 rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
              <SafeImage
                src={JOURNEY_BANNER_IMAGE_URL}
                alt="Four ascending stages of a student career journey"
                className="w-full h-40 object-cover"
                fallbackLabel="Four-Stage Career Progression"
              />
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {[
                {
                  num: '01',
                  title: 'Discover Career & Streams',
                  desc: 'AI aptitude & interest clarity after Class 10, 12, or mid-degree.',
                  action: 'Explore',
                  target: 'discover' as NavSection,
                },
                {
                  num: '02',
                  title: 'Step-by-Step Roadmap',
                  desc: '30-day, semester, and launch milestones plus backup tracks.',
                  action: 'View Roadmap',
                  target: 'roadmap' as NavSection,
                },
                {
                  num: '03',
                  title: 'Skills & Project Builder',
                  desc: 'Daily skill-gap tasks and AI-planned GitHub portfolio builds.',
                  action: 'Build',
                  target: 'build' as NavSection,
                },
                {
                  num: '04',
                  title: 'Opportunities & Selection',
                  desc: 'Stage-matched hackathons, scholarships, and AI readiness checks.',
                  action: 'Match',
                  target: 'opportunities' as NavSection,
                },
              ].map((block) => (
                <div
                  key={block.num}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900">
                      <span className="font-mono text-xs text-slate-400 mr-2">
                        {block.num}.
                      </span>
                      {block.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{block.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(block.target)}
                    className="text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                  >
                    <span>{block.action}</span>
                    <Compass className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
