import { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Loader2,
  Plus,
  Sparkles,
} from 'lucide-react';
import { generateProjectBlueprint } from '../lib/api';
import type { PortfolioProject, SkillItem, StudentProfile } from '../types';

interface BuildWorkspaceProps {
  profile: StudentProfile;
  skills: SkillItem[];
  projects: PortfolioProject[];
  onUpdateSkillLevel: (id: string, level: SkillItem['level']) => void;
  onAddSkill: (skill: SkillItem) => void;
  onToggleProjectStep: (projectId: string, stepIndex: number) => void;
  onAddProject: (project: PortfolioProject) => void;
}

const SKILL_LEVELS: SkillItem['level'][] = [
  'Need to Learn',
  'Learning',
  'Practiced',
  'Project-Ready',
];

export function BuildWorkspace({
  profile,
  skills,
  projects,
  onUpdateSkillLevel,
  onAddSkill,
  onToggleProjectStep,
  onAddProject,
}: BuildWorkspaceProps) {
  const [skillFilter, setSkillFilter] = useState<'all' | 'gaps'>('all');
  const [newSkillName, setNewSkillName] = useState('');
  const [projectTopic, setProjectTopic] = useState('');
  const [projectDifficulty, setProjectDifficulty] = useState<
    PortfolioProject['difficulty']
  >(profile.stage === 'class_10' ? 'Starter' : 'Intermediate');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const visibleSkills =
    skillFilter === 'gaps'
      ? skills.filter(
          (s) => s.level === 'Need to Learn' || s.level === 'Learning'
        )
      : skills;

  function handleCreateSkill(e: React.FormEvent) {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    onAddSkill({
      id: `skill-${Date.now()}`,
      name: newSkillName.trim(),
      category: 'Custom',
      level: 'Need to Learn',
      priority: 'Core',
      dailyTask: 'Spend 25 minutes completing one hands-on exercise',
    });
    setNewSkillName('');
  }

  async function handleGenerateProject(e: React.FormEvent) {
    e.preventDefault();
    setGenerating(true);
    setError(null);
    try {
      const blueprint = await generateProjectBlueprint({
        studentStage: profile.stageLabel,
        targetCareer: profile.targetCareer,
        currentSkills: skills.map((s) => `${s.name} (${s.level})`),
        projectTopic:
          projectTopic.trim() ||
          `Solve a real student or community challenge aligned with ${profile.targetCareer}`,
        difficulty: projectDifficulty,
      });

      const newProject: PortfolioProject = {
        id: `proj-${Date.now()}`,
        title: blueprint.title,
        status: 'Planned',
        difficulty:
          blueprint.difficulty === 'Starter' ||
          blueprint.difficulty === 'Intermediate' ||
          blueprint.difficulty === 'Capstone'
            ? blueprint.difficulty
            : projectDifficulty,
        problemStatement: blueprint.problemStatement,
        techStack: blueprint.techStack,
        architectureSteps: blueprint.architectureSteps.map((label) => ({
          label,
          done: false,
        })),
        githubRepoHint: blueprint.githubRepoHint,
        resumeBullet: blueprint.resumeBullet,
      };

      onAddProject(newProject);
      setProjectTopic('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not generate project blueprint.'
      );
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <p className="text-xs font-medium text-blue-700">
          Blocks 03 & 04 · Learn, Upskill & Build Showcase
        </p>
        <h1 className="text-2xl font-semibold text-slate-900 mt-1">
          Skill-Gap Tracker & AI Project Portfolio Builder
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Identify exactly which skills are blocking your target roles, practice one
          focused micro-task a day, and turn those skills into GitHub-ready projects with
          measurable resume outcomes.
        </p>
      </div>

      {/* Skill-Gap Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Skill-Gap Matrix
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Update proficiency as you practice—your Career Agent reads this live
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setSkillFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                skillFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Skills ({skills.length})
            </button>
            <button
              type="button"
              onClick={() => setSkillFilter('gaps')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                skillFilter === 'gaps'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Active Gaps (
              {
                skills.filter(
                  (s) => s.level === 'Need to Learn' || s.level === 'Learning'
                ).length
              }
              )
            </button>
          </div>
        </div>

        <div className="overflow-x-auto mt-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-3 pr-4 font-medium">Skill & Category</th>
                <th className="py-3 pr-4 font-medium">Daily Micro-Plan</th>
                <th className="py-3 pr-4 font-medium">Priority</th>
                <th className="py-3 font-medium text-right">Current Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {visibleSkills.map((skill) => (
                <tr key={skill.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-slate-900">{skill.name}</p>
                    <p className="text-xs text-slate-500">{skill.category}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600 max-w-md">
                    {skill.dailyTask}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600 whitespace-nowrap">
                    {skill.priority}
                  </td>
                  <td className="py-3.5 text-right whitespace-nowrap">
                    <select
                      aria-label={`Proficiency for ${skill.name}`}
                      value={skill.level}
                      onChange={(e) =>
                        onUpdateSkillLevel(
                          skill.id,
                          e.target.value as SkillItem['level']
                        )
                      }
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                        skill.level === 'Project-Ready'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : skill.level === 'Need to Learn'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {SKILL_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form
          onSubmit={handleCreateSkill}
          className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-2"
        >
          <input
            type="text"
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            placeholder="Add a skill to track (e.g., Docker, Figma, SQL Joins)"
            className="flex-1 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Skill</span>
          </button>
        </form>
      </section>

      {/* AI Project Blueprint Generator + Portfolio Projects */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleGenerateProject}
          className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              AI Project Planner
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Turn your current skills into a scoped, buildable GitHub portfolio project
            </p>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-slate-600 block mb-1">
              Problem Area or Interest
            </span>
            <textarea
              rows={3}
              value={projectTopic}
              onChange={(e) => setProjectTopic(e.target.value)}
              placeholder="e.g., Local bus timing helper for college students, or AI flashcard reviewer for physics"
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-600 block mb-1">
              Scope Difficulty
            </span>
            <select
              value={projectDifficulty}
              onChange={(e) =>
                setProjectDifficulty(
                  e.target.value as PortfolioProject['difficulty']
                )
              }
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
            >
              <option value="Starter">Starter (Weekend Build)</option>
              <option value="Intermediate">Intermediate (1–2 Weeks)</option>
              <option value="Capstone">Capstone (Hackathon / Portfolio)</option>
            </select>
          </label>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={generating}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Planning Project...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Project Blueprint</span>
              </>
            )}
          </button>
        </form>

        <div className="lg:col-span-8 space-y-4">
          {projects.map((project) => {
            const doneSteps = project.architectureSteps.filter((s) => s.done).length;
            return (
              <article
                key={project.id}
                className="bg-white border border-slate-200 rounded-xl p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span
                        className={`font-medium ${
                          project.status === 'Shipped'
                            ? 'text-emerald-700'
                            : 'text-blue-700'
                        }`}
                      >
                        {project.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">github.com/{project.githubRepoHint}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mt-1">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    {doneSteps} / {project.architectureSteps.length} steps
                  </span>
                </div>

                <p className="text-sm text-slate-700 mt-2">
                  {project.problemStatement}
                </p>

                <p className="text-xs text-slate-500 mt-2">
                  <span className="font-medium text-slate-700">Stack:</span>{' '}
                  {project.techStack.join(' · ')}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  {project.architectureSteps.map((step, idx) => (
                    <button
                      key={step.label}
                      type="button"
                      onClick={() => onToggleProjectStep(project.id, idx)}
                      className="w-full text-left flex items-start gap-2.5 py-1 group"
                    >
                      {step.done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 group-hover:text-blue-700 mt-0.5 shrink-0" />
                      )}
                      <span
                        className={`text-sm ${
                          step.done
                            ? 'line-through text-slate-400'
                            : 'text-slate-800'
                        }`}
                      >
                        {step.label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">
                    Resume impact line:
                  </span>{' '}
                  {project.resumeBullet}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
