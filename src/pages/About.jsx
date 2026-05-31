import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

const techStack = [
  { name: 'React 19', role: 'UI Framework', icon: '⚛️' },
  { name: 'Vite', role: 'Build Tool', icon: '⚡' },
  { name: 'Tailwind CSS', role: 'Styling', icon: '🎨' },
  { name: 'React Router', role: 'Navigation', icon: '🧭' },
  { name: 'Git & GitHub', role: 'Version Control', icon: '📦' },
  { name: 'Vercel', role: 'Deployment', icon: '🚀' },
]

const objectives = [
  {
    goal: 'Apply web design and development principles using ReactJS as a frontend',
    phase1: 'Static HTML pages with inline and external CSS only',
    phase2: 'Full React SPA with reusable components, routing, and state management',
  },
  {
    goal: 'Understand responsive web design and UI/UX design',
    phase1: 'Basic @media query at 600px breakpoint',
    phase2: 'Tailwind responsive grid, mobile hamburger menu, touch-friendly UI, animations',
  },
  {
    goal: 'Demonstrate version control and deployment skills using Git and GitHub',
    phase1: 'No version control or deployment',
    phase2: 'Git commit history, GitHub repository, and Vercel/Netlify deployment',
  },
]

const functionalRequirements = [
  { req: 'ReactJS frontend (Bootstrap or Tailwind CSS)', phase1: 'HTML + CSS only', phase2: 'React 19 + Tailwind CSS v4', met: true },
  { req: 'At least 4 pages (Home, About, Features, Contact)', phase1: '5 pages (no About page)', phase2: '6 pages: Home, About, Teams, Players, Matches, Contact', met: true },
  { req: 'Responsive design (desktop and mobile)', phase1: 'Basic mobile stacking', phase2: 'Full responsive layout with mobile nav & card grids', met: true },
  { req: 'Continue Phase 1 project', phase1: 'Football World — HTML/CSS', phase2: 'Same theme rebuilt as interactive React app', met: true },
  { req: 'Functional web application (real-world / useful task)', phase1: 'Static information display', phase2: 'Search, form validation, lazy loading, interactive contact', met: true },
]

const technicalRequirements = [
  { req: 'Git for version control (commit history)', phase1: 'Not used', phase2: 'Git initialized with multiple meaningful commits', met: true },
  { req: 'Host on GitHub Pages, Vercel, or Netlify', phase1: 'Local files only', phase2: 'Configured for Vercel deployment (vercel.json)', met: true },
  { req: 'README.md — project description', phase1: 'No README', phase2: 'Full README with features and course info', met: true },
  { req: 'README.md — setup instructions', phase1: 'No README', phase2: 'Install, dev, and build steps documented', met: true },
  { req: 'README.md — screenshots of the UI', phase1: 'No README', phase2: 'screenshots/ folder with capture guide', met: true },
]

const deliverables = [
  { item: 'Project Report (PDF) — title page, abstract, system design', status: 'To submit via Google Classroom' },
  { item: 'Project Report — technologies used & code snippets', status: 'To submit via Google Classroom' },
  { item: 'Source Code Repository Link (GitHub)', status: 'All code, assets, and documentation included' },
  { item: 'Group contribution statement', status: 'Solo project — 100% Simon Boulos' },
]

const evaluation = [
  { component: 'UI/UX Design', marks: 60, detail: 'Football theme, glass cards, animations, uniform card grid, search, mobile menu' },
  { component: 'Code Quality', marks: 20, detail: 'Component structure, data files, hooks, README, Git history' },
  { component: 'GitHub & Deployment', marks: 10, detail: 'Public repo + live deployed URL' },
  { component: 'Report & Presentation', marks: 10, detail: 'PDF report with screenshots and system design diagram' },
]

function ComparisonRow({ label, phase1, phase2, highlight }) {
  return (
    <div className={`rounded-xl border p-4 ${highlight ? 'border-pitch-400/25 bg-pitch-600/8' : 'border-white/8 bg-white/3'}`}>
      <p className="text-xs font-bold uppercase tracking-wider text-pitch-300">{label}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-[10px] font-semibold uppercase text-pitch-400/60">Phase 1</p>
          <p className="text-sm text-pitch-200/75">{phase1}</p>
        </div>
        <div>
          <p className="mb-1 text-[10px] font-semibold uppercase text-gold-400/80">Phase 2</p>
          <p className="text-sm text-white/90">{phase2}</p>
        </div>
      </div>
    </div>
  )
}

function RequirementRow({ req, phase1, phase2, met }) {
  return (
    <div className="flex gap-3 rounded-xl border border-white/8 bg-white/3 p-4">
      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${met ? 'bg-pitch-600/40 text-pitch-200' : 'bg-white/10 text-white/40'}`}>
        {met ? '✓' : '○'}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-white">{req}</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <p className="text-xs text-pitch-300/70"><span className="font-semibold text-pitch-400">Phase 1:</span> {phase1}</p>
          <p className="text-xs text-pitch-100/85"><span className="font-semibold text-gold-400">Phase 2:</span> {phase2}</p>
        </div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <>
      <PageHeader
        badge="About"
        title="About Football World"
        subtitle="CSCI390 Web Programming — Phase 2 project continuing the Phase 1 HTML/CSS football website."
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-10 animate-fade-up">
          {/* Course info */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-pitch-300">
              Department of Computer Science and Information Technology
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">CSCI390: Web Programming</h2>
            <p className="mt-1 text-lg font-semibold text-gold-400">Project Phase 2</p>
            <p className="section-subtitle mt-4 max-w-none">
              Football World is a functional frontend web application that continues the Phase 1
              project. It helps users explore football teams, players, and match schedules — rebuilt
              with ReactJS to meet all Phase 2 functional and technical requirements.
            </p>
          </div>

          {/* Phase 2 Objectives comparison */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="section-title text-2xl">Phase 2 Objectives — Comparison</h2>
            <p className="section-subtitle mt-2 max-w-none">
              How this project addresses each Phase 2 objective compared to Phase 1.
            </p>
            <div className="mt-6 space-y-4">
              {objectives.map((obj) => (
                <ComparisonRow
                  key={obj.goal}
                  label={obj.goal}
                  phase1={obj.phase1}
                  phase2={obj.phase2}
                  highlight
                />
              ))}
            </div>
          </div>

          {/* Side-by-side overview */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="section-title text-2xl">Phase 1 vs Phase 2 Overview</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-pitch-300">Phase 1</p>
                <p className="mt-2 text-lg font-semibold text-white">HTML & CSS Website</p>
                <ul className="mt-4 space-y-2 text-sm text-pitch-200/80">
                  <li>• 5 static HTML pages</li>
                  <li>• External style.css file</li>
                  <li>• Card layouts & match table</li>
                  <li>• Basic responsive @media query</li>
                  <li>• Contact form without validation</li>
                  <li>• No JavaScript, Git, or deployment</li>
                  <li>• Live Server for local testing</li>
                </ul>
              </div>
              <div className="rounded-xl border border-gold-400/30 bg-pitch-600/10 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-400">Phase 2</p>
                <p className="mt-2 text-lg font-semibold text-white">React & Tailwind SPA</p>
                <ul className="mt-4 space-y-2 text-sm text-pitch-200/80">
                  <li>• 6 React pages with React Router</li>
                  <li>• Tailwind CSS v4 + component architecture</li>
                  <li>• Search, lazy load & form validation</li>
                  <li>• Full mobile responsive UI/UX</li>
                  <li>• Interactive contact icons & developer card</li>
                  <li>• Git version control & GitHub repo</li>
                  <li>• Vercel deployment ready</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Functional requirements */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="section-title text-2xl">Functional Requirements</h2>
            <p className="section-subtitle mt-2">Frontend requirements from the Phase 2 brief.</p>
            <div className="mt-6 space-y-3">
              {functionalRequirements.map((item) => (
                <RequirementRow key={item.req} {...item} />
              ))}
            </div>
          </div>

          {/* Technical requirements */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="section-title text-2xl">Technical Requirements</h2>
            <p className="section-subtitle mt-2">Git, deployment, and documentation requirements.</p>
            <div className="mt-6 space-y-3">
              {technicalRequirements.map((item) => (
                <RequirementRow key={item.req} {...item} />
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="section-title text-2xl">Deliverables</h2>
            <div className="mt-6 space-y-3">
              {deliverables.map((d) => (
                <div key={d.item} className="flex gap-3 rounded-xl border border-white/8 bg-white/3 p-4">
                  <span className="mt-0.5 text-gold-400">📄</span>
                  <div>
                    <p className="font-semibold text-white">{d.item}</p>
                    <p className="mt-1 text-sm text-pitch-200/70">{d.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Evaluation criteria */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="section-title text-2xl">Evaluation Criteria</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[400px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-pitch-300">
                    <th className="pb-3 pr-4 font-semibold">Component</th>
                    <th className="pb-3 pr-4 font-semibold">Marks</th>
                    <th className="pb-3 font-semibold">How This Project Addresses It</th>
                  </tr>
                </thead>
                <tbody>
                  {evaluation.map((row) => (
                    <tr key={row.component} className="border-b border-white/5">
                      <td className="py-4 pr-4 font-semibold text-white">{row.component}</td>
                      <td className="py-4 pr-4 text-gold-400">{row.marks}</td>
                      <td className="py-4 text-pitch-200/80">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-pitch-300/60">
              Submission deadline: Sunday 31 May, 2026 · Submit PDF report and GitHub link via Google Classroom.
            </p>
          </div>

          {/* Tech stack */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="section-title text-2xl">Technologies Used</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 text-center transition-all hover:-translate-y-1 hover:border-pitch-400/30"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <p className="mt-2 font-bold text-white">{tech.name}</p>
                  <p className="mt-0.5 text-xs text-pitch-300">{tech.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Developer */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="section-title text-2xl">Developer</h2>
            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pitch-600 to-pitch-800 text-2xl font-bold text-gold-400 ring-2 ring-gold-400/30">
                SB
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xl font-bold text-white">Simon Boulos</p>
                <p className="mt-1 text-sm text-pitch-200/80">Student ID: 52330842</p>
                <p className="mt-1 text-sm text-pitch-200/80">CSCI390 — Web Programming</p>
                <p className="mt-1 text-sm text-pitch-200/80">Instructor: Dr. Ihab Hassoun</p>
                <p className="mt-1 text-sm text-pitch-300/60">Solo Project · Academic Integrity: 100% original work</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3 sm:justify-start">
              <Link to="/teams" className="btn-primary">Explore Teams</Link>
              <Link to="/contact" className="btn-outline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
