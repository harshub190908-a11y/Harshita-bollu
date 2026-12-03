import { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Loader2,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { generateCareerRoadmap } from '../lib/api';
import type {
  AlternativePathway,
  RoadmapMilestone,
  SkillItem,
  StudentProfile,
} from '../types';

interface RoadmapWorkspaceProps {
  profile: StudentProfile;
  milestones: RoadmapMilestone[];
  alternativePathways: AlternativePathway[];
  skills: SkillItem[];
  onToggleMilestone: (id: string) => void;
  onAddMilestone: (milestone: RoadmapMilestone) => void;
  onReplaceRoadmap: (
    milestones: RoadmapMilestone[],
    alternatives: AlternativePathway[]
  ) => void;
}

const PHASES: {
  id: RoadmapMilestone['phase'];
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'now',
    title: '01. Immediate Horizon (Next 30 Days)',
    subtitle: 'Foundational clarity, daily habits, and first measurable wins',
  },
  {
    id: 'semester',
    title: '02. Midterm Horizon (3–6 Months)',
    subtitle: 'Deepening core skills, building portfolio proof, and entering sprints',
  },
  {
    id: 'launch',
    title: '03. Launch Horizon (6–12+ Months)',
    subtitle: 'Academic transitions, open-source proof, internships, and offers',
  },
];

export function RoadmapWorkspace({
  profile,
  milestones,
  alternativePathways,
  skills,
  onToggleMilestone,
  onAddMilestone,
  onReplaceRoadmap,
}: RoadmapWorkspaceProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customTitle, setCustomTitle] = useState('');
  const [customPhase, setCustomPhase] = useState<RoadmapMilestone['phase']>('now');
  const [customHours, setCustomHours] = useState(6);

  const completedCount = milestones.filter((m) => m.completed).length;
  const totalHours = milestones.reduce((acc, m) => acc + m.estHours, 0);

  async function handleRegenerate() {
    setLoading(true);
    setError(null);
    try {
      const result = await generateCareerRoadmap({
        studentStage: profile.stageLabel,
        targetCareer: profile.targetCareer,
        streamOrMajor: profile.streamOrMajor,
        currentSkills: skills.map((s) => `${s.name} (${s.level})`),
        weeklyHours: profile.weeklyHours,
      });

      const normalized: RoadmapMilestone[] = result.milestones.map((m, idx) => ({
        id: `ai-m-${Date.now()}-${idx}`,
        phase:
          m.phase === 'now' || m.phase === 'semester' || m.phase === 'launch'
            ? m.phase
            : 'semester',
        title: m.title,
        category:
          m.category === 'learning' ||
          m.category === 'project' ||
          m.category === 'opportunity' ||
          m.category === 'identity'
            ? m.category
            : 'learning',
        estHours: m.estHours || 8,
        resourceHint: m.resourceHint,
        outcome: m.outcome,
        completed: false,
      }));

      onReplaceRoadmap(normalized, result.alternativePathways);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not generate roadmap right now.'
      );
    } finally {
      setLoading(false);
    }
  }

  function handleAddCustom(e: React.FormEvent) {
    e.preventDefault();
    if (!customTitle.trim()) return;
    onAddMilestone({
      id: `custom-m-${Date.now()}`,
      phase: customPhase,
      title: customTitle.trim(),
      category: 'learning',
      estHours: customHours,
      resourceHint: 'Self-paced goal added to personal roadmap',
      outcome: 'Verified milestone completion',
      completed: false,
    });
    setCustomTitle('');
  }

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-700">
            Block 02 · Build Your Career Roadmap (What&rsquo;s next?)
          </p>
          <h1 className="text-2xl font-semibold text-slate-900 mt-1">
            {profile.targetCareer}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1">
            <span>{profile.stageLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {completedCount} of {milestones.length} milestones complete
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{totalHours} total est. hours</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRegenerate}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Tailoring Roadmap...</span>
            </>
          ) : (
            <>
              <RefreshCw className="w-4 h-4" />
              <span>Rebuild Roadmap with AI</span>
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Phases List */}
      <div className="space-y-6">
        {PHASES.map((phase) => {
          const phaseItems = milestones.filter((m) => m.phase === phase.id);
          return (
            <section
              key={phase.id}
              className="bg-white border border-slate-200 rounded-xl p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {phase.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">{phase.subtitle}</p>
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {phaseItems.filter((i) => i.completed).length} / {phaseItems.length}{' '}
                  done
                </span>
              </div>

              {phaseItems.length === 0 ? (
                <p className="py-6 text-sm text-slate-500">
                  No milestones in this horizon yet. Add one below or rebuild with AI.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {phaseItems.map((item) => (
                    <div
                      key={item.id}
                      className="py-4 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => onToggleMilestone(item.id)}
                          aria-label={`Toggle ${item.title}`}
                          className="mt-0.5 text-slate-400 hover:text-blue-700 transition-colors shrink-0"
                        >
                          {item.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="capitalize font-medium text-blue-700">
                              {item.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {item.estHours} hrs
                            </span>
                            {item.completed && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-700 font-medium">
                                  Done
                                </span>
                              </>
                            )}
                          </div>
                          <h3
                            className={`text-sm font-semibold mt-0.5 ${
                              item.completed
                                ? 'line-through text-slate-400'
                                : 'text-slate-900'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-1">
                            <span className="font-medium text-slate-700">Guide:</span>{' '}
                            {item.resourceHint}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            <span className="font-medium text-slate-700">Outcome:</span>{' '}
                            {item.outcome}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Add Custom Milestone + Alternative Pathways */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleAddCustom}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <h2 className="text-base font-semibold text-slate-900">
            Add Personal Milestone
          </h2>
          <label className="block">
            <span className="text-xs font-medium text-slate-600 block mb-1">
              Milestone Title
            </span>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="e.g., Complete SQL Indexing practice set"
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-slate-600 block mb-1">
                Horizon
              </span>
              <select
                value={customPhase}
                onChange={(e) =>
                  setCustomPhase(e.target.value as RoadmapMilestone['phase'])
                }
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="now">Next 30 Days</option>
                <option value="semester">3–6 Months</option>
                <option value="launch">6–12+ Months</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-slate-600 block mb-1">
                Est. Hours
              </span>
              <input
                type="number"
                min={1}
                max={100}
                value={customHours}
                onChange={(e) => setCustomHours(Number(e.target.value) || 4)}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg"
              />
            </label>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Roadmap</span>
          </button>
        </form>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Alternative & Adjacent Pathways
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Backup or parallel directions that reuse the skills you are already building
          </p>
          <div className="divide-y divide-slate-100 mt-3">
            {alternativePathways.map((alt) => (
              <div key={alt.title} className="py-3.5">
                <h3 className="text-sm font-semibold text-slate-900">{alt.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{alt.whyConsider}</p>
                <p className="text-xs text-slate-500 mt-1.5">
                  <span className="font-medium text-slate-700">Reusable skills:</span>{' '}
                  {alt.overlapSkills.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
