import { useState } from 'react';
import { Loader2, Search, Sparkles } from 'lucide-react';
import { analyzeOpportunityReadiness } from '../lib/api';
import type {
  ApplicationStatus,
  OpportunityItem,
  OpportunityReadinessReport,
  PortfolioProject,
  SkillItem,
  StudentProfile,
} from '../types';

interface OpportunitiesWorkspaceProps {
  profile: StudentProfile;
  skills: SkillItem[];
  projects: PortfolioProject[];
  opportunities: OpportunityItem[];
  onUpdateStatus: (id: string, status: ApplicationStatus) => void;
}

const STATUS_OPTIONS: ApplicationStatus[] = [
  'Saved',
  'Preparing',
  'Applied',
  'Interviewing',
];

export function OpportunitiesWorkspace({
  profile,
  skills,
  projects,
  opportunities,
  onUpdateStatus,
}: OpportunitiesWorkspaceProps) {
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [stageOnly, setStageOnly] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOpp, setSelectedOpp] = useState<OpportunityItem | null>(
    opportunities[0] ?? null
  );
  const [readiness, setReadiness] = useState<
    Record<string, OpportunityReadinessReport>
  >({});
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = opportunities.filter((opp) => {
    if (stageOnly && !opp.eligibleStages.includes(profile.stage)) {
      return false;
    }
    if (typeFilter !== 'All' && opp.type !== typeFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        opp.title.toLowerCase().includes(q) ||
        opp.organizer.toLowerCase().includes(q) ||
        opp.requiredSkills.some((s) => s.toLowerCase().includes(q))
      );
    }
    return true;
  });

  async function handleRunReadiness(opp: OpportunityItem) {
    setSelectedOpp(opp);
    setAnalyzingId(opp.id);
    setError(null);
    try {
      const report = await analyzeOpportunityReadiness({
        profile,
        skills,
        projects,
        opportunity: opp,
      });
      setReadiness((prev) => ({ ...prev, [opp.id]: report }));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to evaluate opportunity readiness.'
      );
    } finally {
      setAnalyzingId(null);
    }
  }

  const activeReport = selectedOpp ? readiness[selectedOpp.id] : undefined;

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <p className="text-xs font-medium text-blue-700">
          Blocks 05 & 07 · Discover Opportunities & Get Selected
        </p>
        <h1 className="text-2xl font-semibold text-slate-900 mt-1">
          Hackathons, Scholarships & Internships Matched to {profile.stageLabel}
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Instead of scrolling dozens of scattered portals, filter opportunities
          eligible for your current stage, track applications, and run an honest AI
          eligibility & 7-day preparation check before applying.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {['All', 'Hackathon', 'Internship', 'Fellowship', 'Scholarship'].map(
              (type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTypeFilter(type)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    typeFilter === type
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {type}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            onClick={() => setStageOnly((v) => !v)}
            className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              stageOnly
                ? 'bg-blue-50 text-blue-800 border-blue-200'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {stageOnly
              ? `Filtered for ${profile.stageLabel}`
              : 'Showing All Stages'}
          </button>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search role, organizer, skill..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Opportunity List */}
        <div className="lg:col-span-7 space-y-3">
          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <p className="text-sm font-medium text-slate-900">
                No opportunities match the current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStageOnly(false);
                  setTypeFilter('All');
                  setSearchQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg"
              >
                Show all stages & types
              </button>
            </div>
          ) : (
            filtered.map((opp) => {
              const isSelected = selectedOpp?.id === opp.id;
              return (
                <article
                  key={opp.id}
                  onClick={() => setSelectedOpp(opp)}
                  className={`cursor-pointer bg-white border rounded-xl p-5 transition-colors ${
                    isSelected
                      ? 'border-blue-600 ring-1 ring-blue-600'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-blue-700">
                          {opp.type}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{opp.organizer}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          Due {opp.deadline}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900 mt-1">
                        {opp.title}
                      </h3>
                    </div>

                    <select
                      aria-label={`Application status for ${opp.title}`}
                      value={opp.status}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) =>
                        onUpdateStatus(
                          opp.id,
                          e.target.value as ApplicationStatus
                        )
                      }
                      className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg shrink-0"
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {opp.summary}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500">
                      <span className="font-medium text-slate-700">Skills:</span>{' '}
                      {opp.requiredSkills.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRunReadiness(opp);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Check Readiness</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* AI Eligibility & Prep Panel */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 lg:sticky lg:top-6">
          {!selectedOpp ? (
            <p className="text-sm text-slate-500">
              Select an opportunity to inspect eligibility and run a 7-day prep
              analysis.
            </p>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500">
                  {selectedOpp.type} · {selectedOpp.mode}
                </p>
                <h2 className="text-lg font-semibold text-slate-900 mt-0.5">
                  {selectedOpp.title}
                </h2>
                <p className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
                  Deadline: {selectedOpp.deadline}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleRunReadiness(selectedOpp)}
                disabled={analyzingId === selectedOpp.id}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors"
              >
                {analyzingId === selectedOpp.id ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing Fit & Gaps...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Run AI Eligibility & 7-Day Prep Check</span>
                  </>
                )}
              </button>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                  {error}
                </div>
              )}

              {activeReport ? (
                <div className="space-y-4 pt-3 border-t border-slate-200">
                  <div>
                    <span className="text-xs text-slate-500 block">
                      Readiness Verdict
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        activeReport.eligibilityVerdict === 'Eligible Now'
                          ? 'text-emerald-700'
                          : activeReport.eligibilityVerdict === 'Stretch Goal'
                          ? 'text-amber-700'
                          : 'text-slate-900'
                      }`}
                    >
                      {activeReport.eligibilityVerdict}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-slate-900">
                      Matched Strengths
                    </h3>
                    <ul className="mt-1 space-y-1 text-xs text-slate-700 list-disc pl-4">
                      {activeReport.strengthsMatched.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-slate-900">
                      Missing Gaps to Close
                    </h3>
                    <ul className="mt-1 space-y-1 text-xs text-slate-700 list-disc pl-4">
                      {activeReport.missingGaps.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-slate-900">
                      7-Day Prep Plan
                    </h3>
                    <ol className="mt-1 space-y-1 text-xs text-slate-700 list-decimal pl-4">
                      {activeReport.prepPlan7Days.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <h3 className="text-xs font-semibold text-slate-900">
                      Tailored Application Note
                    </h3>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
                      {activeReport.tailoredPitch}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-2">
                  <p>
                    Click above to compare your current{' '}
                    <span className="font-medium text-slate-900">
                      {skills.length} skills
                    </span>{' '}
                    and{' '}
                    <span className="font-medium text-slate-900">
                      {projects.length} projects
                    </span>{' '}
                    against {selectedOpp.organizer}&rsquo;s requirements.
                  </p>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
