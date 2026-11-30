import { Link } from "react-router-dom";
import { ArrowUpRight, Brain, ChevronDown, Puzzle, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { aiExperiments, dsa, labChallenges } from "@/data/portfolio";
import { Chip, Label } from "@/components/common/ui";
import DraftBadge from "@/components/lab/DraftBadge";
import type { DsaProblem } from "@/types/portfolio";

const TABS = [
  { id: "challenges", label: "Challenges", icon: Puzzle },
  { id: "dsa", label: "DSA Corner", icon: Brain },
  { id: "ai", label: "AI Lab", icon: Sparkles },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function Lab() {
  const [tab, setTab] = useState<TabId>(labChallenges.length ? "challenges" : "dsa");

  return (
    <div className="portfolio-enter mx-auto max-w-5xl space-y-6 px-6 py-20">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">ProblemLab</h1>
        <p className="text-sm text-muted-foreground">How I approach problems: real engineering challenges, DSA patterns and AI experiments.</p>
      </header>

      <div role="tablist" aria-label="ProblemLab sections" className="flex gap-1 rounded-xl border border-border bg-muted p-1">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition-colors sm:text-sm ${
              tab === id ? "bg-card text-portfolio-accent shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      <div role="tabpanel">
        {tab === "challenges" && <Challenges />}
        {tab === "dsa" && <DsaCorner />}
        {tab === "ai" && <AiLab />}
      </div>
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">{children}</p>
  );
}

function Challenges() {
  if (labChallenges.length === 0) return <Empty>Case studies are being written up. Check back soon.</Empty>;
  return (
    <ul className="space-y-3">
      {labChallenges.map((c) => (
        <li key={c.id}>
          <Link
            to={`/lab/${c.id}`}
            className="group block rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-accent/40"
          >
            <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="text-portfolio-accent">EXP-{c.number}</span>
                {c.project && <span>· {c.project}</span>}
                <DraftBadge draft={c.draft} />
              </span>
              {c.status && (
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {c.status}
                </span>
              )}
            </div>
            <h3 className="mt-2 flex items-center gap-1.5 text-lg font-semibold text-foreground">
              {c.title}
              <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-portfolio-accent" />
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.problem}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function DsaCorner() {
  const [pattern, setPattern] = useState<string | null>(null);
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    dsa.problems.forEach((p) => m.set(p.pattern, (m.get(p.pattern) ?? 0) + 1));
    return [...m.entries()];
  }, []);
  const list = pattern ? dsa.problems.filter((p) => p.pattern === pattern) : dsa.problems;

  if (dsa.problems.length === 0 && dsa.currentlyLearning.length === 0)
    return <Empty>My DSA pattern notebook is on its way.</Empty>;

  const chip = (active: boolean) =>
    `rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
      active ? "border-portfolio-accent/40 bg-accent text-portfolio-accent" : "border-border text-muted-foreground hover:text-foreground"
    }`;

  return (
    <div className="space-y-4">
      <div>
        <Label>Patterns</Label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button type="button" className={chip(pattern === null)} onClick={() => setPattern(null)}>
            All ({dsa.problems.length})
          </button>
          {counts.map(([name, n]) => (
            <button key={name} type="button" className={chip(pattern === name)} onClick={() => setPattern(name)}>
              {name} ({n})
            </button>
          ))}
          {dsa.currentlyLearning.map((name) => (
            <span key={name} className="rounded-lg border border-dashed border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
              {name} · learning…
            </span>
          ))}
        </div>
      </div>

      <ul className="divide-y divide-border rounded-xl border border-border bg-card">
        {list.map((p) => (
          <DsaRow key={p.title} problem={p} />
        ))}
      </ul>

      {dsa.profileUrl && (
        <a
          href={dsa.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm text-portfolio-accent hover:underline"
        >
          See my full practice history <ArrowUpRight size={14} />
        </a>
      )}
    </div>
  );
}

const difficultyColor = {
  Easy: "text-portfolio-accent",
  Medium: "text-amber-600 dark:text-amber-400",
  Hard: "text-red-500 dark:text-red-400",
};

function DsaRow({ problem: p }: { problem: DsaProblem }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted"
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-sm font-medium text-foreground">
            <span className="truncate">{p.title}</span>
            <DraftBadge draft={p.draft} />
          </span>
          <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">
            <span className={difficultyColor[p.difficulty]}>{p.difficulty}</span> · {p.pattern}
          </span>
        </span>
        <span className="hidden font-mono text-xs text-foreground sm:block">{p.time}</span>
        <ChevronDown size={16} className={`shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="space-y-3 px-4 pb-4 text-sm leading-relaxed">
          <p className="text-foreground">
            <span className="font-mono text-[11px] tracking-wider text-portfolio-accent uppercase">The trick · </span>
            {p.trick}
          </p>
          {(p.firstAttempt || p.improved) && (
            <div className="grid gap-2 sm:grid-cols-2">
              {p.firstAttempt && (
                <div className="rounded-lg border border-border bg-muted p-3">
                  <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">First attempt</p>
                  <p className="mt-1 text-muted-foreground">{p.firstAttempt}</p>
                </div>
              )}
              {p.improved && (
                <div className="rounded-lg border border-portfolio-accent/30 bg-accent p-3">
                  <p className="font-mono text-[11px] tracking-wider text-portfolio-accent uppercase">Improved</p>
                  <p className="mt-1 text-foreground">{p.improved}</p>
                </div>
              )}
            </div>
          )}
          <p className="font-mono text-xs text-muted-foreground">
            Time {p.time} · Space {p.space}
          </p>
          {p.recognise && <p className="text-muted-foreground">💡 {p.recognise}</p>}
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-portfolio-accent hover:underline">
              View problem <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      )}
    </li>
  );
}

function AiLab() {
  if (aiExperiments.length === 0) return <Empty>AI experiments are being documented. Check back soon.</Empty>;
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {aiExperiments.map((e) => (
        <li key={e.id}>
          <Link
            to={`/lab/${e.id}`}
            className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-accent/40"
          >
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5 text-portfolio-accent">
                <Sparkles size={12} /> AI
                <DraftBadge draft={e.draft} />
              </span>
              {e.status && <span>{e.status}</span>}
            </div>
            <h3 className="mt-2 flex items-center gap-1.5 font-semibold text-foreground">
              {e.title}
              <ArrowUpRight size={15} className="text-muted-foreground group-hover:text-portfolio-accent" />
            </h3>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{e.summary}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {e.techStack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
