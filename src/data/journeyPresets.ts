import type { CareerOSState, OpportunityItem, StudentStageId } from '../types';

export const STUDENT_AVATAR_URL =
  '/src/assets/images/student_avatar_aarav_1796290167791.jpg';
export const HERO_DESK_IMAGE_URL =
  '/src/assets/images/hero_career_compass_1796290167848.jpg';
export const JOURNEY_BANNER_IMAGE_URL =
  '/src/assets/images/stage_illustration_journey_1796290170118.jpg';

export const STAGE_META: {
  id: StudentStageId;
  shortLabel: string;
  fullLabel: string;
  summary: string;
}[] = [
  {
    id: 'class_10',
    shortLabel: 'Class 10',
    fullLabel: 'Class 10 Graduate',
    summary: 'Choosing a stream, building curiosity, and shipping first mini-projects',
  },
  {
    id: 'class_12',
    shortLabel: 'Class 12 / Inter',
    fullLabel: 'Intermediate / Class 12',
    summary: 'Aligning entrance prep, degree selection, and foundational coding habits',
  },
  {
    id: 'college_mid',
    shortLabel: 'College Year 2',
    fullLabel: 'B.Tech Year 2 Student',
    summary: 'Closing skill gaps, building portfolio proof, and entering hackathons',
  },
  {
    id: 'final_year',
    shortLabel: 'Final Year',
    fullLabel: 'Final Year & Placement Ready',
    summary: 'Converting projects and open-source work into internships and offers',
  },
];

export const BASE_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'opp-atl-marathon',
    title: 'ATL Tinkerpreneur & Student Innovation Challenge',
    type: 'Competition',
    organizer: 'Atal Innovation Mission',
    deadline: 'Mar 28, 2027',
    eligibleStages: ['class_10', 'class_12'],
    requiredSkills: ['Problem Framing', 'Basic Python', 'Prototype Demo'],
    mode: 'Online · Team or Solo',
    summary:
      'National innovation sprint helping school and intermediate students turn everyday local problems into working digital or hardware prototypes.',
    status: 'Preparing',
  },
  {
    id: 'opp-inspire-manak',
    title: 'INSPIRE Awards & Young Scientist Fellowship',
    type: 'Scholarship',
    organizer: 'Dept. of Science & Technology',
    deadline: 'Apr 15, 2027',
    eligibleStages: ['class_10', 'class_12'],
    requiredSkills: ['Scientific Writing', 'Logic & Math', 'Working Model'],
    mode: 'District & National Showcase',
    summary:
      'Merit grant supporting Class 10–12 students exploring STEM prototypes, environmental sensing, or applied math projects.',
    status: 'Saved',
  },
  {
    id: 'opp-swift-challenge',
    title: 'Young Builders App & Web Design Sprint',
    type: 'Hackathon',
    organizer: 'Open Student Collective',
    deadline: 'May 04, 2027',
    eligibleStages: ['class_10', 'class_12', 'college_mid'],
    requiredSkills: ['HTML/CSS', 'UI Wireframing', 'JavaScript Basics'],
    mode: 'Remote · 48 Hours',
    summary:
      'Beginner-friendly weekend buildathon focused on clarity of problem solving and clean interactive prototypes rather than complex infrastructure.',
    status: 'Saved',
  },
  {
    id: 'opp-sih',
    title: 'Smart India Hackathon (SIH) Internal Qualifier',
    type: 'Hackathon',
    organizer: 'Ministry of Education & ACE Engineering College',
    deadline: 'Feb 18, 2027',
    eligibleStages: ['college_mid', 'final_year'],
    requiredSkills: ['React / TypeScript', 'REST APIs', 'AI Integration', 'Pitch Deck'],
    mode: 'Campus + National Finale',
    summary:
      'Flagship national hackathon solving civic, EdTech, and agritech problem statements with 6-member student engineering teams.',
    status: 'Preparing',
  },
  {
    id: 'opp-gsoc',
    title: 'Google Summer of Code (GSoC) Contributor Prep',
    type: 'Fellowship',
    organizer: 'Open Source Organizations',
    deadline: 'Apr 02, 2027',
    eligibleStages: ['college_mid', 'final_year'],
    requiredSkills: ['Git & GitHub', 'TypeScript or Python', 'Reading Codebases'],
    mode: 'Remote Stipend Fellowship',
    summary:
      '12-week mentored open-source engineering fellowship; early PRs and issue triage between December and March dramatically raise selection odds.',
    status: 'Saved',
  },
  {
    id: 'opp-swe-intern',
    title: 'Product & Applied AI Summer Internship',
    type: 'Internship',
    organizer: 'DeccanLabs AI (Hyderabad)',
    deadline: 'Jan 30, 2027',
    eligibleStages: ['college_mid', 'final_year'],
    requiredSkills: ['TypeScript', 'Node.js / Express', 'LLM APIs', 'GitHub Portfolio'],
    mode: 'Hybrid · Hyderabad',
    summary:
      'Paid 10-week engineering internship building full-stack AI workflows and evaluation tooling with senior product engineers.',
    status: 'Applied',
  },
  {
    id: 'opp-apm-fellow',
    title: 'Early-Career Systems & Backend Engineer Track',
    type: 'Internship',
    organizer: 'FinGrid Technologies',
    deadline: 'Feb 10, 2027',
    eligibleStages: ['final_year'],
    requiredSkills: ['System Design', 'SQL & APIs', 'TypeScript / Go', 'DSA'],
    mode: 'Full-Time PPO Conversion',
    summary:
      'Final-year internship-to-FTE role evaluating clean API architecture, debugging fluency, and production project ownership.',
    status: 'Interviewing',
  },
];

export function createPresetForStage(stage: StudentStageId): CareerOSState {
  switch (stage) {
    case 'class_10':
      return {
        profile: {
          name: 'Aarav Sharma',
          stage: 'class_10',
          stageLabel: 'Class 10 Graduate',
          location: 'Hyderabad, India',
          targetCareer: 'AI & Human-Centered Software Engineering',
          streamOrMajor: 'Exploring MPC vs. Design + CS Track',
          weeklyHours: 8,
          interests: ['Logic Puzzles', 'Building Useful Apps', 'Visual Design', 'Science'],
          favoriteSubjects: ['Mathematics', 'Computer Applications', 'Physics'],
          workStyle: 'Hands-on builder who learns fastest by making mini tools',
          goalSummary:
            'Just finished Class 10 boards. Torn between MPC, BiPC, and Commerce—want a clear stream decision and simple weekend projects.',
          avatarUrl: STUDENT_AVATAR_URL,
        },
        milestones: [
          {
            id: 'c10-m1',
            phase: 'now',
            title: 'Compare MPC vs. Commerce+Math vs. Design pathways',
            category: 'identity',
            estHours: 3,
            resourceHint: 'Use Discover Career Assessment & parent-mentor checklist',
            outcome: 'Confident Class 11 stream choice with 2 backup tracks',
            completed: true,
          },
          {
            id: 'c10-m2',
            phase: 'now',
            title: 'Complete Python & Logic Basics (loops, functions, lists)',
            category: 'learning',
            estHours: 10,
            resourceHint: 'CS50P Week 0–3 or free interactive Python exercises',
            outcome: 'Write small CLI calculators and quiz scripts independently',
            completed: false,
          },
          {
            id: 'c10-m3',
            phase: 'semester',
            title: 'Build a Study Schedule & Formula Helper Web Page',
            category: 'project',
            estHours: 12,
            resourceHint: 'HTML, CSS, and beginner JavaScript on GitHub Pages',
            outcome: 'First live link you can show teachers and competitions',
            completed: false,
          },
          {
            id: 'c10-m4',
            phase: 'semester',
            title: 'Submit an entry to ATL Tinkerpreneur or Young Builders Sprint',
            category: 'opportunity',
            estHours: 14,
            resourceHint: 'Partner with 1 classmate to frame a school-life problem',
            outcome: 'First competition certificate and prototype demo video',
            completed: false,
          },
          {
            id: 'c10-m5',
            phase: 'launch',
            title: 'Set up clean GitHub profile with 2 documented starter repos',
            category: 'identity',
            estHours: 4,
            resourceHint: 'Write clear problem-solution READMEs with screenshots',
            outcome: 'Early digital portfolio ahead of Class 11–12 peers',
            completed: false,
          },
        ],
        alternativePathways: [
          {
            title: 'Product & UX Design (B.Des via UCEED/NID)',
            whyConsider:
              'Keeps visual creativity central while applying technology to everyday user experiences.',
            overlapSkills: ['HTML/CSS', 'Problem Framing', 'User Empathy'],
          },
          {
            title: 'Quantitative Finance & Data Analytics (MPC / Commerce+Math)',
            whyConsider:
              'Blends strong Class 10 mathematics interest with real-world economics and data modeling.',
            overlapSkills: ['Mathematics', 'Python Basics', 'Logical Reasoning'],
          },
        ],
        skills: [
          {
            id: 's-c10-1',
            name: 'Problem Framing & Logic',
            category: 'Foundation',
            level: 'Practiced',
            priority: 'Core',
            dailyTask: 'Solve 2 logic or Olympiad reasoning puzzles (20 min)',
          },
          {
            id: 's-c10-2',
            name: 'Python Fundamentals',
            category: 'Programming',
            level: 'Learning',
            priority: 'Core',
            dailyTask: 'Practice 1 small function exercise without looking at notes',
          },
          {
            id: 's-c10-3',
            name: 'HTML, CSS & Web Basics',
            category: 'Web',
            level: 'Need to Learn',
            priority: 'Supporting',
            dailyTask: 'Build 1 clean card layout using Flexbox or Grid',
          },
          {
            id: 's-c10-4',
            name: 'Git & GitHub Publishing',
            category: 'Workflow',
            level: 'Need to Learn',
            priority: 'Supporting',
            dailyTask: 'Commit 1 file and write a 4-line README',
          },
        ],
        projects: [
          {
            id: 'p-c10-1',
            title: 'Board Exam Doubt & Revision Tracker',
            status: 'In Progress',
            difficulty: 'Starter',
            problemStatement:
              'Class 10–11 students lose track of weak textbook chapters before unit tests.',
            techStack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
            architectureSteps: [
              { label: 'Design chapter confidence checklist (Weak / Okay / Mastered)', done: true },
              { label: 'Store revision dates in browser localStorage', done: false },
              { label: 'Add 25-minute focus timer for weak topics', done: false },
              { label: 'Publish live demo on GitHub Pages', done: false },
            ],
            githubRepoHint: 'revision-compass-starter',
            resumeBullet:
              'Built a browser-based chapter confidence tracker helping students prioritize weak Class 10–11 topics before exams.',
          },
        ],
        opportunities: BASE_OPPORTUNITIES.map((o) => ({
          ...o,
          status: o.eligibleStages.includes('class_10') ? o.status : 'Saved',
        })),
        weeklyPlan: [
          {
            id: 'w-c10-1',
            title: 'Finalize Class 11 stream choice with pros/cons matrix',
            block: 'Explore',
            duration: '45 min',
            reason: 'Unlocks clarity for subject registration and summer prep',
            done: true,
          },
          {
            id: 'w-c10-2',
            title: 'Complete 3 Python loop & list mini-challenges',
            block: 'Learn',
            duration: '2 hrs',
            reason: 'Builds coding fluency alongside Class 11 math',
            done: false,
          },
          {
            id: 'w-c10-3',
            title: 'Wire localStorage save logic in Revision Tracker',
            block: 'Build',
            duration: '2.5 hrs',
            reason: 'Turns a static page into your first interactive app',
            done: false,
          },
          {
            id: 'w-c10-4',
            title: 'Draft 1-page problem note for ATL Tinkerpreneur',
            block: 'Apply',
            duration: '1 hr',
            reason: 'Submission window closes Mar 28; early draft reduces stress',
            done: false,
          },
        ],
        agentMessages: [
          {
            id: 'msg-c10-init',
            role: 'agent',
            content:
              'Welcome to CompassOS, Aarav. Right after Class 10, your biggest lever is locking in a stream without closing doors—MPC keeps Engineering, AI, Data Science, and even Design (UCEED) open. This week, let us balance your stream decision with 2 hours of Python and one real starter project.',
            proactiveNudge:
              'ATL Tinkerpreneur accepts solo or 2-student school prototypes. Finishing step 2 of your Revision Tracker gives you a ready submission.',
            timestamp: 'Just now',
          },
        ],
        lastDiscoveryReport: null,
      };

    case 'class_12':
      return {
        profile: {
          name: 'Aarav Sharma',
          stage: 'class_12',
          stageLabel: 'Intermediate / Class 12',
          location: 'Hyderabad, India',
          targetCareer: 'Applied AI & Full-Stack Software Engineer',
          streamOrMajor: 'MPC (Maths, Physics, Chemistry) · Preparing EAMCET & JEE',
          weeklyHours: 10,
          interests: ['Artificial Intelligence', 'Web Products', 'Hackathons', 'Math'],
          favoriteSubjects: ['Mathematics', 'Computer Science', 'Physics'],
          workStyle: 'Structured problem solver balancing boards with practical coding',
          goalSummary:
            'In Class 12 MPC—balancing board/entrance prep while choosing between CS, AI/ML, and ECE degrees and building a real beginner portfolio.',
          avatarUrl: STUDENT_AVATAR_URL,
        },
        milestones: [
          {
            id: 'c12-m1',
            phase: 'now',
            title: 'Shortlist B.Tech CSE / AI-DS colleges & backup entrances',
            category: 'identity',
            estHours: 4,
            resourceHint: 'Compare JEE Main, EAMCET, BITSAT, and UGEE cutoffs',
            outcome: 'Clear target college tier list without single-exam anxiety',
            completed: true,
          },
          {
            id: 'c12-m2',
            phase: 'now',
            title: 'Master JavaScript + Git workflow (4 hrs/weekend)',
            category: 'learning',
            estHours: 14,
            resourceHint: 'JavaScript.info essentials + 5 DOM mini-exercises',
            outcome: 'Ready to build interactive web apps in college Week 1',
            completed: true,
          },
          {
            id: 'c12-m3',
            phase: 'semester',
            title: 'Ship a Smart Study Planner with Gemini API summary helper',
            category: 'project',
            estHours: 18,
            resourceHint: 'React + Express API route for safe prompt handling',
            outcome: 'Portfolio flagship project before first college semester',
            completed: false,
          },
          {
            id: 'c12-m4',
            phase: 'semester',
            title: 'Compete in Young Builders 48-Hour Design Sprint',
            category: 'opportunity',
            estHours: 16,
            resourceHint: 'Ship a clean 2-minute demo video and live URL',
            outcome: 'Real hackathon teamwork experience prior to university',
            completed: false,
          },
          {
            id: 'c12-m5',
            phase: 'launch',
            title: 'Prepare First-Year College Readiness Kit (Linux, Git, LinkedIn)',
            category: 'identity',
            estHours: 6,
            resourceHint: 'Set up clean GitHub profile & document 2 weekend builds',
            outcome: 'Stand out immediately for college tech clubs and SIH teams',
            completed: false,
          },
        ],
        alternativePathways: [
          {
            title: 'Computational Design & Human-Computer Interaction (B.Des / CS)',
            whyConsider:
              'Strong fit if you enjoy frontend product craft and visual storytelling alongside engineering.',
            overlapSkills: ['JavaScript', 'UI Prototyping', 'Problem Framing'],
          },
          {
            title: 'Electronics & Embedded AI (ECE + Edge ML)',
            whyConsider:
              'Ideal if Physics circuits interest you as much as software code.',
            overlapSkills: ['Physics', 'Python', 'Logical Systems'],
          },
        ],
        skills: [
          {
            id: 's-c12-1',
            name: 'Python & Problem Solving',
            category: 'Programming',
            level: 'Practiced',
            priority: 'Core',
            dailyTask: 'Solve 1 array/string problem in 20 minutes after math study',
          },
          {
            id: 's-c12-2',
            name: 'JavaScript & DOM',
            category: 'Web',
            level: 'Learning',
            priority: 'Core',
            dailyTask: 'Practice fetch() and async/await with a small JSON dataset',
          },
          {
            id: 's-c12-3',
            name: 'Git & Collaborative Repos',
            category: 'Workflow',
            level: 'Practiced',
            priority: 'Core',
            dailyTask: 'Practice branching and pull requests on your own repo',
          },
          {
            id: 's-c12-4',
            name: 'React Component Thinking',
            category: 'Frontend',
            level: 'Need to Learn',
            priority: 'Supporting',
            dailyTask: 'Break 1 UI screen into 3 reusable state-driven components',
          },
        ],
        projects: [
          {
            id: 'p-c12-1',
            title: 'Entrance Exam Formula & Mistake Log',
            status: 'Shipped',
            difficulty: 'Starter',
            problemStatement:
              'MPC students repeat the same calculus and physics sign errors across mock tests.',
            techStack: ['HTML/CSS', 'JavaScript', 'Charting', 'LocalStorage'],
            architectureSteps: [
              { label: 'Tag mock-test errors by chapter and mistake type', done: true },
              { label: 'Generate weekly revision queue of top 5 error patterns', done: true },
              { label: 'Deploy clean responsive view for mobile study', done: true },
              { label: 'Publish README with before/after score workflow', done: true },
            ],
            githubRepoHint: 'mpc-mistake-ledger',
            resumeBullet:
              'Created an error-pattern revision tracker for JEE/EAMCET prep with chapter tagging and automated weak-topic queues.',
          },
          {
            id: 'p-c12-2',
            title: 'College Branch & Cutoff Explorer',
            status: 'In Progress',
            difficulty: 'Intermediate',
            problemStatement:
              'Class 12 students struggle to compare CSE, AI-ML, and ECE syllabi side-by-side.',
            techStack: ['React', 'TypeScript', 'Tailwind CSS'],
            architectureSteps: [
              { label: 'Structure syllabus dataset across 4 engineering branches', done: true },
              { label: 'Add filter by interest (Math, Hardware, Web, AI)', done: false },
              { label: 'Integrate Gemini summary for career outcomes per branch', done: false },
              { label: 'Ship live interactive explorer', done: false },
            ],
            githubRepoHint: 'branch-compass-india',
            resumeBullet:
              'Developing a TypeScript comparison tool helping Class 12 students evaluate CSE, AI, and ECE curricula.',
          },
        ],
        opportunities: BASE_OPPORTUNITIES,
        weeklyPlan: [
          {
            id: 'w-c12-1',
            title: 'Lock 3 target engineering branches & 5 college options',
            block: 'Explore',
            duration: '1 hr',
            reason: 'Removes counselling guesswork after board exams',
            done: true,
          },
          {
            id: 'w-c12-2',
            title: 'Finish React props & state weekend mini-module',
            block: 'Learn',
            duration: '3 hrs',
            reason: 'Directly unlocks step 2 of your Branch Explorer project',
            done: false,
          },
          {
            id: 'w-c12-3',
            title: 'Wire interest filter in College Branch Explorer',
            block: 'Build',
            duration: '3 hrs',
            reason: 'Gives you a live project ready for Young Builders Sprint',
            done: false,
          },
          {
            id: 'w-c12-4',
            title: 'Register for Young Builders 48-Hour Design Sprint',
            block: 'Apply',
            duration: '30 min',
            reason: 'Great warm-up before college hackathons',
            done: false,
          },
        ],
        agentMessages: [
          {
            id: 'msg-c12-init',
            role: 'agent',
            content:
              'Aarav, you have already built strong momentum with your Mistake Ledger and Python basics. Since entrance exams take priority on weekdays, keep coding strictly to 6 weekend hours focused on React + TypeScript so you enter B.Tech ready to ship immediately.',
            proactiveNudge:
              'Finishing your Branch Explorer filter this weekend makes you eligible to submit it to the Young Builders Sprint.',
            timestamp: 'Just now',
          },
        ],
        lastDiscoveryReport: null,
      };

    case 'college_mid':
      return {
        profile: {
          name: 'Aarav Sharma',
          stage: 'college_mid',
          stageLabel: 'B.Tech Year 2 Student',
          location: 'ACE Engineering College, Hyderabad',
          targetCareer: 'Full-Stack AI & Product Engineer',
          streamOrMajor: 'B.Tech Computer Science & Engineering (Semester 4)',
          weeklyHours: 14,
          interests: ['Generative AI', 'Full-Stack Web', 'Open Source', 'Hackathons'],
          favoriteSubjects: ['Data Structures', 'DBMS', 'Software Engineering'],
          workStyle: 'Rapid prototyper aiming for Smart India Hackathon & first paid internship',
          goalSummary:
            'In 2nd year B.Tech CSE. Know basic React & Python, but unsure which high-impact projects, hackathons, and skills actually convert into a summer internship.',
          avatarUrl: STUDENT_AVATAR_URL,
        },
        milestones: [
          {
            id: 'cm-m1',
            phase: 'now',
            title: 'Bridge TypeScript + Express REST API gap',
            category: 'learning',
            estHours: 12,
            resourceHint: 'Build typed endpoints with validation and Gemini SDK',
            outcome: 'Move from frontend-only demos to real full-stack apps',
            completed: true,
          },
          {
            id: 'cm-m2',
            phase: 'now',
            title: 'Ship 1 end-to-end AI Career/Campus project with clean GitHub repo',
            category: 'project',
            estHours: 20,
            resourceHint: 'Include live deployment link + architecture diagram in README',
            outcome: 'Credible flagship project to attach to internship applications',
            completed: false,
          },
          {
            id: 'cm-m3',
            phase: 'semester',
            title: 'Compete in Smart India Hackathon (SIH) Internal Qualifier',
            category: 'opportunity',
            estHours: 24,
            resourceHint: 'Form balanced 6-student squad (2 frontend, 2 backend/AI, 2 pitch)',
            outcome: 'Real team shipping sprint + national problem statement exposure',
            completed: false,
          },
          {
            id: 'cm-m4',
            phase: 'semester',
            title: 'Make 3 merged open-source PRs ahead of GSoC window',
            category: 'learning',
            estHours: 16,
            resourceHint: 'Start with documentation, test fixes, and good-first-issues',
            outcome: 'Proven ability to read and contribute to real-world codebases',
            completed: false,
          },
          {
            id: 'cm-m5',
            phase: 'launch',
            title: 'Refine 1-page technical resume & secure summer internship',
            category: 'identity',
            estHours: 10,
            resourceHint: 'Target 15 high-fit startups & product teams with tailored notes',
            outcome: 'First paid summer engineering internship before 3rd year',
            completed: false,
          },
        ],
        alternativePathways: [
          {
            title: 'Backend & Cloud Infrastructure Engineer',
            whyConsider:
              'Strong option if you prefer APIs, databases, and distributed reliability over UI craft.',
            overlapSkills: ['TypeScript', 'Node.js / Express', 'SQL & APIs'],
          },
          {
            title: 'AI Solutions & Developer Relations Engineer',
            whyConsider:
              'Combines building live AI prototypes with clear technical writing and demos.',
            overlapSkills: ['LLM APIs', 'React', 'Technical Communication'],
          },
        ],
        skills: [
          {
            id: 's-cm-1',
            name: 'React & TypeScript',
            category: 'Frontend',
            level: 'Project-Ready',
            priority: 'Core',
            dailyTask: 'Refactor 1 component to strict TypeScript interfaces',
          },
          {
            id: 's-cm-2',
            name: 'Node.js & Express APIs',
            category: 'Backend',
            level: 'Practiced',
            priority: 'Core',
            dailyTask: 'Add structured request validation and error handling to 1 route',
          },
          {
            id: 's-cm-3',
            name: 'Gemini SDK & Structured Outputs',
            category: 'Applied AI',
            level: 'Learning',
            priority: 'Core',
            dailyTask: 'Test JSON responseSchema reliability across edge-case inputs',
          },
          {
            id: 's-cm-4',
            name: 'Data Structures & Problem Solving',
            category: 'CS Core',
            level: 'Learning',
            priority: 'Core',
            dailyTask: 'Solve 2 medium tree/graph or sliding-window problems (40 min)',
          },
          {
            id: 's-cm-5',
            name: 'PostgreSQL & Schema Design',
            category: 'Data',
            level: 'Need to Learn',
            priority: 'Supporting',
            dailyTask: 'Write 3 relational join queries and index an application table',
          },
        ],
        projects: [
          {
            id: 'p-cm-1',
            title: 'Campus Placement & Hackathon Squad Matcher',
            status: 'Shipped',
            difficulty: 'Intermediate',
            problemStatement:
              'Students struggle to find teammates with complementary frontend, backend, and ML skills for SIH.',
            techStack: ['React', 'TypeScript', 'Express', 'Tailwind CSS'],
            architectureSteps: [
              { label: 'Build skill-tag matching algorithm across student roles', done: true },
              { label: 'Create team readiness checklist and invite workflow', done: true },
              { label: 'Deploy live web app for incognito public access', done: true },
              { label: 'Publish architecture README and demo walkthrough', done: true },
            ],
            githubRepoHint: 'squad-forge-campus',
            resumeBullet:
              'Built a full-stack team formation platform matching 120+ college developers by complementary stack for hackathon qualifiers.',
          },
          {
            id: 'p-cm-2',
            title: 'CompassOS — Personal AI Career Companion',
            status: 'In Progress',
            difficulty: 'Capstone',
            problemStatement:
              'Courses, hackathons, and internships are scattered; students lack a unified AI guide connecting stage to execution.',
            techStack: ['React', 'TypeScript', 'Node.js', 'Gemini 4 API'],
            architectureSteps: [
              { label: 'Design 8-block Career OS schema & stage presets', done: true },
              { label: 'Implement server-side Gemini structured JSON endpoints', done: true },
              { label: 'Connect Block 8 Career Agent to live weekly plan state', done: false },
              { label: 'Record 2-minute live journey demo from Class 10 to job', done: false },
            ],
            githubRepoHint: 'compass-career-os',
            resumeBullet:
              'Engineered an agentic Career OS using Gemini structured outputs to unify roadmaps, skill gaps, projects, and internship matching.',
          },
        ],
        opportunities: BASE_OPPORTUNITIES,
        weeklyPlan: [
          {
            id: 'w-cm-1',
            title: 'Finish Step 3 of CompassOS Career Agent state sync',
            block: 'Build',
            duration: '4 hrs',
            reason: 'Turns your capstone project into a functional live demo',
            done: false,
          },
          {
            id: 'w-cm-2',
            title: 'Complete PostgreSQL joins & indexing crash lab',
            block: 'Learn',
            duration: '3 hrs',
            reason: 'Closes your #1 backend skill gap for DeccanLabs internship',
            done: false,
          },
          {
            id: 'w-cm-3',
            title: 'Run AI Readiness Check & tailor pitch for SIH Qualifier',
            block: 'Apply',
            duration: '1.5 hrs',
            reason: 'Internal qualifier deadline is Feb 18; lock your problem statement',
            done: false,
          },
          {
            id: 'w-cm-4',
            title: 'Triage 2 good-first-issues on target GSoC TypeScript repo',
            block: 'Explore',
            duration: '2 hrs',
            reason: 'Early PR visibility beats last-minute March proposals',
            done: false,
          },
        ],
        agentMessages: [
          {
            id: 'msg-cm-init',
            role: 'agent',
            content:
              'Hey Aarav — you are in the sweet spot of Year 2. Your React & TypeScript foundation is already Project-Ready, and your DeccanLabs AI Internship application is submitted. Closing your SQL gap and shipping CompassOS cleanly this week will give you strong talking points for both SIH and technical interviews.',
            proactiveNudge:
              'DeccanLabs lists PostgreSQL/SQL alongside Node.js. Spending 3 hours on relational schema design this week moves your match from Stretch Goal to Eligible Now.',
            timestamp: 'Just now',
          },
        ],
        lastDiscoveryReport: null,
      };

    case 'final_year':
      return {
        profile: {
          name: 'Aarav Sharma',
          stage: 'final_year',
          stageLabel: 'Final Year & Placement Ready',
          location: 'ACE Engineering College, Hyderabad',
          targetCareer: 'Software Development & Applied AI Engineer (FTE)',
          streamOrMajor: 'B.Tech CSE (Semester 7) · Placement & PPO Track',
          weeklyHours: 16,
          interests: ['Production AI Systems', 'Distributed Backend', 'Product Engineering'],
          favoriteSubjects: ['System Design', 'Operating Systems', 'Machine Learning'],
          workStyle: 'Production-minded engineer focused on interview mastery & system reliability',
          goalSummary:
            'Final year CSE. Completed 1 summer internship and 3 shipped projects; focused on converting FinGrid interview loop and securing top product engineering offers.',
          avatarUrl: STUDENT_AVATAR_URL,
        },
        milestones: [
          {
            id: 'fy-m1',
            phase: 'now',
            title: 'Run 4 timed DSA & Low-Level Design mock interviews',
            category: 'learning',
            estHours: 10,
            resourceHint: 'Focus on graphs, DP, concurrency, and clean API classes',
            outcome: 'Zero freeze under 45-minute live coding pressure',
            completed: true,
          },
          {
            id: 'fy-m2',
            phase: 'now',
            title: 'Audit flagship GitHub repos for tests, benchmarks, and live demos',
            category: 'identity',
            estHours: 6,
            resourceHint: 'Add latency/cost metrics and setup scripts to top 2 repos',
            outcome: 'Interviewer-ready codebase walkthroughs',
            completed: true,
          },
          {
            id: 'fy-m3',
            phase: 'semester',
            title: 'Complete FinGrid Systems & Backend Interview Loop',
            category: 'opportunity',
            estHours: 12,
            resourceHint: 'Review SQL indexing, caching, and your internship architecture',
            outcome: 'Convert interview pipeline into full-time FTE offer',
            completed: false,
          },
          {
            id: 'fy-m4',
            phase: 'semester',
            title: 'Ship Final Year Capstone: Multi-Agent Evaluation Pipeline',
            category: 'project',
            estHours: 24,
            resourceHint: 'Add automated rubric grading + latency telemetry',
            outcome: 'Differentiates you from generic CRUD-only graduates',
            completed: false,
          },
          {
            id: 'fy-m5',
            phase: 'launch',
            title: 'Negotiate & finalize first full-time Software Engineer role',
            category: 'identity',
            estHours: 5,
            resourceHint: 'Compare growth, mentorship, engineering culture, and compensation',
            outcome: 'Smooth transition from student to full-time engineer',
            completed: false,
          },
        ],
        alternativePathways: [
          {
            title: 'Product Engineer at Early-Stage AI Startup',
            whyConsider:
              'High ownership across full-stack + AI features where shipped prototypes matter more than rigid GPA cutoffs.',
            overlapSkills: ['React / TypeScript', 'Gemini APIs', 'Rapid Shipping'],
          },
          {
            title: 'MS / Specialized Research Fellowship',
            whyConsider:
              'Strong secondary path if your multi-agent evaluation capstone sparks deeper research interest.',
            overlapSkills: ['Applied AI', 'Technical Writing', 'Experiment Design'],
          },
        ],
        skills: [
          {
            id: 's-fy-1',
            name: 'Full-Stack TypeScript & Node.js',
            category: 'Engineering',
            level: 'Project-Ready',
            priority: 'Core',
            dailyTask: 'Review 1 production error-handling or rate-limit pattern',
          },
          {
            id: 's-fy-2',
            name: 'System Design & Databases',
            category: 'Architecture',
            level: 'Practiced',
            priority: 'Core',
            dailyTask: 'Sketch 1 system design flow (caching, queues, sharding) in 20 min',
          },
          {
            id: 's-fy-3',
            name: 'DSA & Algorithmic Fluency',
            category: 'Interviews',
            level: 'Practiced',
            priority: 'Core',
            dailyTask: 'Solve 2 timed medium/hard problems explaining complexity aloud',
          },
          {
            id: 's-fy-4',
            name: 'Applied AI Evaluation & Agents',
            category: 'Specialization',
            level: 'Project-Ready',
            priority: 'Supporting',
            dailyTask: 'Add 5 regression test cases to your capstone prompt suite',
          },
        ],
        projects: [
          {
            id: 'p-fy-1',
            title: 'CompassOS — Personal AI Career Companion',
            status: 'Shipped',
            difficulty: 'Capstone',
            problemStatement:
              'Unified AI career OS guiding students from Class 10 discovery through college projects and placements.',
            techStack: ['React', 'TypeScript', 'Express', 'Gemini 4 API'],
            architectureSteps: [
              { label: 'Multi-stage state model & local persistence', done: true },
              { label: 'Server-side Gemini structured JSON orchestration', done: true },
              { label: 'Opportunity eligibility gap analyzer', done: true },
              { label: 'Public incognito deployment & walkthrough', done: true },
            ],
            githubRepoHint: 'compass-career-os',
            resumeBullet:
              'Architected a full-stack AI Career OS with Gemini structured outputs, reducing student roadmap-to-application friction across 4 academic stages.',
          },
          {
            id: 'p-fy-2',
            title: 'PromptEval — Automated LLM Regression Suite',
            status: 'In Progress',
            difficulty: 'Capstone',
            problemStatement:
              'Teams ship prompt updates without knowing if structured JSON accuracy regressed.',
            techStack: ['TypeScript', 'Node.js', 'SQLite/Postgres', 'Gemini SDK'],
            architectureSteps: [
              { label: 'Define golden test dataset of 30 student queries', done: true },
              { label: 'Run batch schema validation & latency assertions', done: true },
              { label: 'Build diff view comparing prompt v1 vs v2 pass rates', done: false },
              { label: 'Publish CLI & GitHub Action integration', done: false },
            ],
            githubRepoHint: 'prompt-eval-runner',
            resumeBullet:
              'Building an automated schema & regression benchmark runner for production Gemini workflows.',
          },
        ],
        opportunities: BASE_OPPORTUNITIES.map((o) =>
          o.id === 'opp-swe-intern' ? { ...o, status: 'Applied' } : o
        ),
        weeklyPlan: [
          {
            id: 'w-fy-1',
            title: 'Rehearse 2 system design scenarios for FinGrid Backend loop',
            block: 'Learn',
            duration: '4 hrs',
            reason: 'Interviewing stage active; backend scaling questions are high-weight',
            done: false,
          },
          {
            id: 'w-fy-2',
            title: 'Complete diff comparison UI in PromptEval Capstone',
            block: 'Build',
            duration: '5 hrs',
            reason: 'Strong differentiator for applied AI engineering interviews',
            done: false,
          },
          {
            id: 'w-fy-3',
            title: 'Send 5 targeted referrals with CompassOS live link',
            block: 'Apply',
            duration: '2 hrs',
            reason: 'Live deployed apps convert cold outreach 3x better than PDFs alone',
            done: false,
          },
          {
            id: 'w-fy-4',
            title: 'Prepare concise 90-second story for each resume project',
            block: 'Explore',
            duration: '1.5 hrs',
            reason: 'Sharpens behavioral and technical deep-dive rounds',
            done: true,
          },
        ],
        agentMessages: [
          {
            id: 'msg-fy-init',
            role: 'agent',
            content:
              'Look how far this journey has come from Class 10: you now have shipped full-stack AI systems, GSoC-level Git habits, and an active FinGrid interview loop. This week, prioritize FinGrid backend design prep and ship the diff view in PromptEval so every conversation points to working code.',
            proactiveNudge:
              'Your CompassOS repo is already Shipped — link the live incognito URL at the top of your resume so recruiters can test it in 10 seconds.',
            timestamp: 'Just now',
          },
        ],
        lastDiscoveryReport: null,
      };
  }
}
