import { useEffect, useState } from 'react';
import { Check, Loader2, Send, Sparkles, X } from 'lucide-react';
import { askCareerAgent } from '../lib/api';
import type { CareerOSState, WeeklyActionItem } from '../types';

interface AgentDrawerProps {
  open: boolean;
  initialPrompt?: string;
  state: CareerOSState;
  onClose: () => void;
  onAppendMessages: (
    userMsg: string,
    agentReply: string,
    proactiveNudge: string
  ) => void;
  onApplyWeeklyPlan: (plan: WeeklyActionItem[]) => void;
}

const QUICK_PROMPTS = [
  'Build my personalized weekly action plan based on my current stage and gaps.',
  'Which single project or skill gives me the highest leverage this month?',
  'I want to pivot toward Applied AI Product Engineering—what should change first?',
];

export function AgentDrawer({
  open,
  initialPrompt,
  state,
  onClose,
  onAppendMessages,
  onApplyWeeklyPlan,
}: AgentDrawerProps) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingPlan, setPendingPlan] = useState<WeeklyActionItem[] | null>(
    null
  );
  const [planApplied, setPlanApplied] = useState(false);

  useEffect(() => {
    if (open && initialPrompt) {
      setPrompt(initialPrompt);
    }
  }, [open, initialPrompt]);

  if (!open) return null;

  async function handleAsk(textToSend: string) {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);
    setPlanApplied(false);

    try {
      const response = await askCareerAgent({
        profile: state.profile,
        milestones: state.milestones,
        skills: state.skills,
        projects: state.projects,
        opportunities: state.opportunities,
        prompt: trimmed,
      });

      onAppendMessages(trimmed, response.agentReply, response.proactiveNudge);
      const formattedPlan: WeeklyActionItem[] = response.weeklyPlan.map(
        (item, idx) => ({
          id: `agent-w-${Date.now()}-${idx}`,
          title: item.title,
          block:
            item.block === 'Learn' ||
            item.block === 'Build' ||
            item.block === 'Apply' ||
            item.block === 'Explore'
              ? item.block
              : 'Learn',
          duration: item.duration,
          reason: item.reason,
          done: false,
        })
      );
      setPendingPlan(formattedPlan);
      setPrompt('');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Career agent request failed.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/30"
      role="dialog"
      aria-modal="true"
      aria-label="Personal AI Career Agent"
    >
      <div className="w-full max-w-xl bg-white h-full border-l border-slate-200 flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-700">
              Block 08 · Personal AI Career Agent
            </p>
            <h2 className="text-lg font-semibold text-slate-900">
              Connected Mentor for {state.profile.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Career Agent"
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Context Strip */}
        <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 text-xs text-slate-600 flex flex-wrap items-center gap-2">
          <span className="font-medium text-slate-800">
            {state.profile.stageLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span>{state.profile.targetCareer}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {state.skills.filter((s) => s.level === 'Need to Learn').length} skill
            gaps
          </span>
        </div>

        {/* Conversation Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {state.agentMessages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-xl p-4 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-blue-700 text-white ml-8'
                  : 'bg-slate-50 border border-slate-200 text-slate-800 mr-4'
              }`}
            >
              <p>{msg.content}</p>
              {msg.proactiveNudge && (
                <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-700">
                  <span className="font-semibold text-blue-700">
                    Proactive recommendation:{' '}
                  </span>
                  {msg.proactiveNudge}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-600 flex items-center gap-2 mr-4">
              <Loader2 className="w-4 h-4 animate-spin text-blue-700" />
              <span>
                Synthesizing your stage, skill gaps, projects, and deadlines...
              </span>
            </div>
          )}

          {pendingPlan && pendingPlan.length > 0 && (
            <div className="bg-white border border-blue-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Proposed Weekly Action Plan
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    onApplyWeeklyPlan(pendingPlan);
                    setPlanApplied(true);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    planApplied
                      ? 'bg-emerald-700 text-white'
                      : 'bg-blue-700 text-white hover:bg-blue-800'
                  }`}
                >
                  {planApplied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Applied to Overview</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Apply to My Weekly Plan</span>
                    </>
                  )}
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {pendingPlan.map((task) => (
                  <div key={task.id} className="py-2 text-xs">
                    <p className="font-medium text-slate-900">
                      <span className="text-blue-700 mr-1.5">
                        {task.block} · {task.duration}
                      </span>
                      — {task.title}
                    </p>
                    <p className="text-slate-500 mt-0.5">{task.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
              {error}
            </div>
          )}
        </div>

        {/* Quick Prompts + Composer */}
        <div className="p-4 border-t border-slate-200 bg-white space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleAsk(q)}
                className="text-left px-2.5 py-1.5 text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk(prompt);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask about streams, skill gaps, projects, or your weekly plan..."
              className="flex-1 px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              aria-label="Send message to Career Agent"
              className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-lg transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
