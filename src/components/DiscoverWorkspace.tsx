import { useState } from 'react';
import { ArrowRight, Check, Loader2, Sparkles } from 'lucide-react';
import { runCareerDiscovery } from '../lib/api';
import type {
  DiscoveryRecommendation,
  DiscoveryReport,
  StudentProfile,
} from '../types';

interface DiscoverWorkspaceProps {
  profile: StudentProfile;
  lastReport: DiscoveryReport | null;
  onSaveReport: (report: DiscoveryReport) => void;
  onAdoptCareer: (rec: DiscoveryRecommendation) => void;
}

const INTEREST_OPTIONS = [
  'Logic Puzzles',
  'Building Useful Apps',
  'Visual Design',
  'Biology & Healthcare',
  'Business & Economics',
  'Hardware & Robotics',
  'Data & Research',
  'Helping Students / Teaching',
];

const SUBJECT_OPTIONS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Applications / CS',
  'Economics / Accountancy',
  'Arts / Design',
  'English & Writing',
];

export function DiscoverWorkspace({
  profile,
  lastReport,
  onSaveReport,
  onAdoptCareer,
}: DiscoverWorkspaceProps) {
  const [stageInput, setStageInput] = useState(profile.stageLabel);
  const [interests, setInterests] = useState<string[]>(profile.interests);
  const [subjects, setSubjects] = useState<string[]>(profile.favoriteSubjects);
  const [workStyle, setWorkStyle] = useState(profile.workStyle);
  const [constraints, setConstraints] = useState(
    'Prefer practical skills, clear ROI, and realistic steps in India'
  );
  const [freeformNote, setFreeformNote] = useState(profile.goalSummary);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [adoptedTitle, setAdoptedTitle] = useState<string | null>(null);

  const toggleItem = (list: string[], item: string, setter: (v: string[]) => void) => {
    if (list.includes(item)) {
      setter(list.filter((i) => i !== item));
    } else {
      setter([...list, item]);
    }
  };

  async function handleDiscover(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAdoptedTitle(null);
    try {
      const report = await runCareerDiscovery({
        studentStage: stageInput,
        interests,
        favoriteSubjects: subjects,
        workStyle,
        constraints,
        freeformNote,
      });
      onSaveReport(report);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to run career discovery right now.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <p className="text-xs font-medium text-blue-700">
          Block 01 · Discover Your Career (Where should I start?)
        </p>
        <h1 className="text-2xl font-semibold text-slate-900 mt-1 text-balance">
          AI Interest, Stream & Career Clarity Assessment
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Whether you just finished Class 10 and are deciding between MPC, BiPC,
          Commerce, or Design—or you are in college figuring out which specialization fits
          you—tell CompassOS what energizes you and adopt a tailored path directly into
          your roadmap.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Intake Form */}
        <form
          onSubmit={handleDiscover}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1.5">
              Academic Stage
            </label>
            <select
              value={stageInput}
              onChange={(e) => setStageInput(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="Class 10 Graduate (Choosing Stream)">
                Class 10 Graduate (Choosing Stream)
              </option>
              <option value="Class 12 / Intermediate (Choosing Degree & Exams)">
                Class 12 / Intermediate (Choosing Degree & Exams)
              </option>
              <option value="B.Tech / Undergraduate Year 1-2">
                B.Tech / Undergraduate Year 1–2
              </option>
              <option value="Final Year College (Specialization & Placements)">
                Final Year College (Specialization & Placements)
              </option>
            </select>
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-900 mb-2">
              Curiosities & Interests
            </span>
            <div className="flex flex-wrap gap-1.5">
              {INTEREST_OPTIONS.map((item) => {
                const selected = interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(interests, item, setInterests)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-900 mb-2">
              Subjects You Enjoy or Score Well In
            </span>
            <div className="flex flex-wrap gap-1.5">
              {SUBJECT_OPTIONS.map((item) => {
                const selected = subjects.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(subjects, item, setSubjects)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1.5">
              How Do You Prefer Learning & Working?
            </label>
            <input
              type="text"
              value={workStyle}
              onChange={(e) => setWorkStyle(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1.5">
              Constraints or Preferences
            </label>
            <input
              type="text"
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 mb-1.5">
              In Your Own Words (What feels confusing right now?)
            </label>
            <textarea
              rows={3}
              value={freeformNote}
              onChange={(e) => setFreeformNote(e.target.value)}
              placeholder="Example: I just finished Class 10. I like biology and coding—do I have to pick between doctor and engineer?"
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing fit with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Personal Career Matches</span>
              </>
            )}
          </button>
        </form>

        {/* Results Panel */}
        <div className="lg:col-span-7 space-y-5">
          {!lastReport && !loading && (
            <div className="bg-white border border-slate-200 rounded-xl p-8">
              <h2 className="text-lg font-semibold text-slate-900">
                Ready for a personalized stream or career diagnosis
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Adjust the academic stage, interests, or confusion note on the left and
                click <span className="font-medium text-slate-900">Generate Personal Career Matches</span>.
                CompassOS will evaluate stream trade-offs, emerging career paths, and
                exact entry steps—then let you adopt any match straight into your active
                Roadmap.
              </p>
              <div className="mt-5 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
                <div>
                  <p className="font-semibold text-slate-900">For Class 10 & 12 Students</p>
                  <p className="mt-1">
                    Compares MPC, BiPC, Commerce + Maths, Design (UCEED/NID), and
                    hybrid tracks like Bioinformatics or FinTech.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">For College Students</p>
                  <p className="mt-1">
                    Maps your favorite subjects to specific engineering roles—Applied AI,
                    Full-Stack Product, Embedded Systems, or Data Engineering.
                  </p>
                </div>
              </div>
            </div>
          )}

          {loading && (
            <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-4">
              <div className="h-5 w-48 bg-slate-100 rounded animate-pulse" />
              <div className="h-4 w-full bg-slate-100 rounded animate-pulse" />
              <div className="h-4 w-5/6 bg-slate-100 rounded animate-pulse" />
              <div className="grid grid-cols-1 gap-4 pt-4">
                <div className="h-32 bg-slate-50 border border-slate-200 rounded-xl animate-pulse" />
                <div className="h-32 bg-slate-50 border border-slate-200 rounded-xl animate-pulse" />
              </div>
            </div>
          )}

          {lastReport && !loading && (
            <>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-xs font-medium text-blue-700">AI Fit Synthesis</p>
                <p className="text-sm text-slate-800 mt-1.5 leading-relaxed">
                  {lastReport.summary}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-900">
                    Immediate step for this week
                  </p>
                  <p className="text-sm text-slate-700 mt-1">
                    {lastReport.immediateNextStep}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {lastReport.recommendations.map((rec, idx) => {
                  const isAdopted = adoptedTitle === rec.title;
                  return (
                    <article
                      key={rec.title}
                      className="bg-white border border-slate-200 rounded-xl p-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono font-medium text-slate-700">
                              Match 0{idx + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{rec.streamOrDegree}</span>
                            <span aria-hidden="true">·</span>
                            <span>{rec.horizon}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-slate-900 mt-1">
                            {rec.title}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onAdoptCareer(rec);
                            setAdoptedTitle(rec.title);
                          }}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                            isAdopted
                              ? 'bg-emerald-700 text-white'
                              : 'bg-blue-700 text-white hover:bg-blue-800'
                          }`}
                        >
                          {isAdopted ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Adopted to OS</span>
                            </>
                          ) : (
                            <>
                              <span>Adopt This Path</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-sm text-slate-700 mt-3 leading-relaxed">
                        {rec.whyItFits}
                      </p>

                      <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                          <p className="font-semibold text-slate-900">
                            Core skills to build
                          </p>
                          <p className="text-slate-600 mt-1">
                            {rec.coreSkills.join(' · ')}
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">
                            Entry exams & concrete steps
                          </p>
                          <p className="text-slate-600 mt-1">
                            {rec.entryExamsOrSteps.join(' · ')}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">
                          Emerging outlook:
                        </span>{' '}
                        {rec.emergingOutlook}
                      </p>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
