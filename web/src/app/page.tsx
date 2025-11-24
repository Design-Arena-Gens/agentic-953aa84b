import {
  ArrowUpRight,
  BadgeCheck,
  Blocks,
  Bolt,
  Code,
  Github,
  Layers,
  Linkedin,
  Mail,
  MonitorSmartphone,
  Sparkles,
  TestTubes,
} from "lucide-react";
import { AngularWidget } from "@/components/angular-widget";

const heroStats = [
  { label: "Product releases", value: "18 shipped", detail: "React & Angular" },
  { label: "Team velocity lift", value: "24%", detail: "after UI kit rollout" },
  { label: "Accessibility audits", value: "12 passed", detail: "WCAG 2.2 AA" },
];

const focusAreas = [
  {
    title: "React systems thinking",
    description:
      "Hooks-first architecture, server components, and design system engineering that scales without regressions.",
    icon: MonitorSmartphone,
    bullets: [
      "Built composable UI libraries with Storybook & Chromatic coverage.",
      "Partnered with product to co-design experimentation-ready layouts.",
    ],
  },
  {
    title: "Angular platform depth",
    description:
      "Nx-driven workspaces, zoneless change detection experiments, and typed forms delivered at enterprise cadence.",
    icon: Layers,
    bullets: [
      "Migrated legacy AngularJS surfaces to standalone Angular 17.",
      "Improved lighthouse performance scores from 64 → 93 in 6 sprints.",
    ],
  },
];

const skills = [
  {
    title: "Design systems",
    description:
      "Token-driven styling, accessible patterns, and documentation pipelines that unlock multi-team reuse.",
    icon: Sparkles,
    tags: ["Storybook", "Radix UI", "Tailwind"],
  },
  {
    title: "Performance & quality",
    description:
      "Budgets, bundle tracing, visual diffing, and CI automation that keep regressions from reaching production.",
    icon: Bolt,
    tags: ["Vitest", "Playwright", "Lighthouse"],
  },
  {
    title: "Type-safe delivery",
    description:
      "End-to-end TypeScript, shared schemas, and contract tests that align frontend, backend, and design.",
    icon: Code,
    tags: ["tRPC", "Zod", "React Query"],
  },
  {
    title: "Collaboration rituals",
    description:
      "Discovery workshops, async decision records, and feedback loops that keep stakeholders in lockstep.",
    icon: BadgeCheck,
    tags: ["Product briefs", "ADR", "Journey maps"],
  },
];

const timeline = [
  {
    period: "2024 · Flowwave",
    role: "Frontend Engineer",
    summary:
      "Own the React and Angular hybrid workspace powering customer analytics for 140+ teams.",
    achievements: [
      "Architected migration to Next.js App Router with shared auth services.",
      "Rolled out Angular-powered experimentation panel without interrupting React roadmap.",
      "Coached 4 engineers on component contract testing; reduced QA cycle time by 35%.",
    ],
  },
  {
    period: "2022 — 2023 · Craftline",
    role: "UI Engineer",
    summary:
      "Launched multi-tenant admin portals across Angular and React stacks for fintech clients.",
    achievements: [
      "Delivered reusable charting primitives used in 6 product lines.",
      "Introduced performance budgets and lint rules that cut largest bundles by 41%.",
      "Led design system task force; wrote 27 interaction specs adopted org-wide.",
    ],
  },
  {
    period: "2021 — 2022 · Freelance",
    role: "Frontend Specialist",
    summary:
      "Partnered with startup founders to validate MVPs, prototype experiences, and harden UI foundations.",
    achievements: [
      "Delivered Angular PWA with offline-first data sync in five weeks.",
      "Shipped React Native prototype that unlocked seed-stage funding conversations.",
    ],
  },
];

const projects = [
  {
    name: "Pulseboard",
    description:
      "Realtime health dashboards aligning CS and product teams. React pages hydrate Angular microfrontends via federated modules.",
    impact:
      "Increased release confidence by pairing live telemetry with action playbooks and auto-escalations.",
    meta: ["Next.js", "Module Federation", "WebSockets"],
    link: "https://github.com/",
  },
  {
    name: "Aurora Design System",
    description:
      "Tokenized design system spanning React and Angular with shared Figma pipelines and visual regression safeguards.",
    impact:
      "Cut net-new component delivery time from 8 days to 2.5, while improving accessibility scorecards.",
    meta: ["Storybook", "Angular Elements", "Vitest"],
    link: "https://github.com/",
  },
  {
    name: "Insight Studio",
    description:
      "Analytics workbench letting PMs prototype funnels with drag-and-drop signals powered by RxJS orchestration.",
    impact:
      "Unlocked self-serve discovery sessions and reduced bespoke analyst requests by 48%.",
    meta: ["Angular", "RxJS", "Tailwind"],
    link: "https://github.com/",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 md:px-10 lg:px-16">
      <header className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl shadow-slate-500/10 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/30 md:p-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              Avery Parker
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 md:text-5xl lg:text-6xl">
              Frontend developer shaping resilient product surfaces with React and Angular.
            </h1>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Three years of building design systems, high-signal dashboards, and performance-sensitive
              workflows. I bridge product intent and engineering execution, balancing delivery speed with
              maintainability.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:avery@uiwave.dev"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition hover:scale-[1.01] hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:shadow-white/20"
              >
                <Mail className="h-4 w-4" />
                Start a project
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
              >
                View projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-slate-900 dark:hover:text-white"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-slate-900 dark:hover:text-white"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="grid gap-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-inner dark:border-slate-800 dark:bg-slate-950/70">
            {heroStats.map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/70 px-5 py-4 shadow-sm dark:bg-slate-900/70">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {item.value}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="grid gap-8 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-8 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl shadow-slate-500/10 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/40">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            React & Angular fluency
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {focusAreas.map((area) => (
              <article
                key={area.title}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200/70 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700/60 dark:bg-slate-950/80"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                  <area.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{area.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{area.description}</p>
                </div>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {area.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
        <AngularWidget />
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-500/10 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:shadow-black/40">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Skill stack</h2>
        <p className="mt-3 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
          Engineering craft shaped by component ergonomics, thin slices, and outcome-driven ceremonies.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {skills.map((skill) => (
            <article
              key={skill.title}
              className="group rounded-2xl border border-slate-200/70 bg-white/80 p-6 transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg dark:border-slate-800/60 dark:bg-slate-950/70 dark:hover:border-slate-600"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white group-hover:scale-105 dark:bg-white dark:text-slate-900">
                  <skill.icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{skill.title}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{skill.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="projects"
        className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-500/10 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:shadow-black/40"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Cross-framework projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Lean slices, measurable impact, and developer experience guardrails that keep releases fast and safe.
            </p>
          </div>
          <a
            href="mailto:avery@uiwave.dev"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
          >
            Request full case studies
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-8 space-y-6">
          {projects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col gap-4 rounded-3xl border border-slate-200/70 bg-white/80 p-6 transition hover:-translate-y-1 hover:shadow-2xl dark:border-slate-800/60 dark:bg-slate-950/70"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{project.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{project.description}</p>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  Preview
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">{project.impact}</p>
              <div className="flex flex-wrap gap-2">
                {project.meta.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white dark:bg-white dark:text-slate-900"
                  >
                    <Blocks className="h-3 w-3" />
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-500/10 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:shadow-black/40">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Experience timeline</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Highlights that blend React craftsmanship, Angular depth, and light-weight leadership.
          </p>
        </div>
        <div className="mt-6 space-y-6">
          {timeline.map((item) => (
            <article
              key={item.period}
              className="rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/70"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">
                    {item.period}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {item.role}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white dark:bg-white dark:text-slate-900">
                  <Bolt className="h-3.5 w-3.5" />
                  Impact
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{item.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {item.achievements.map((achievement) => (
                  <li key={achievement} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white/90 p-8 text-slate-900 shadow-xl shadow-slate-500/15 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold">Let’s build the next release together</h2>
            <p className="max-w-xl text-sm text-slate-600 dark:text-slate-400">
              I plug into product squads fast, bring calm to handoffs, and keep React and Angular surfaces
              aligned. Tell me about the release pressure we can relieve.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
                <Mail className="h-4 w-4" />
                avery@uiwave.dev
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
                <TestTubes className="h-4 w-4" />
                Available for discovery sprint
              </span>
            </div>
          </div>
          <a
            href="https://cal.com"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition hover:scale-[1.01] hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:shadow-white/20"
          >
            Book a strategy call
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <footer className="pb-8 text-center text-xs uppercase tracking-[0.4em] text-slate-500 dark:text-slate-500">
        Crafted with React, empowered by Angular — © {new Date().getFullYear()} Avery Parker
      </footer>
    </main>
  );
}
