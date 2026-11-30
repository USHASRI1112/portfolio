import { Link } from "react-router-dom";
import { ArrowUpRight, Lightbulb } from "lucide-react";
import type { LabChallenge } from "@/types/portfolio";
import { Card, Chip, Label, SectionTitle } from "@/components/common/ui";
import TimelineDiagram from "./TimelineDiagram";
import DraftBadge from "./DraftBadge";

export default function ChallengeCaseStudy({ challenge: c }: { challenge: LabChallenge }) {
  return (
    <article className="space-y-10">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted-foreground">
          <span className="rounded-md bg-accent px-2 py-0.5 text-portfolio-accent">Challenge #{c.number}</span>
          {c.status && <span>{c.status}</span>}
          <DraftBadge draft={c.draft} />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{c.title}</h1>
        <div className="flex flex-wrap items-center gap-1.5">
          {c.project &&
            (c.projectId ? (
              <Link
                to={`/projects/${c.projectId}`}
                className="inline-flex items-center gap-1 rounded-md border border-portfolio-accent/30 bg-accent px-2 py-0.5 font-mono text-[11px] text-portfolio-accent hover:underline"
              >
                {c.project} <ArrowUpRight size={11} />
              </Link>
            ) : (
              <Chip accent>{c.project}</Chip>
            ))}
          {c.tags.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      </header>

      <section>
        <SectionTitle>The problem</SectionTitle>
        <p className="max-w-3xl text-lg leading-relaxed text-foreground">{c.problem}</p>
        {c.whyHard && <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{c.whyHard}</p>}
      </section>

      {c.diagram && (
        <section>
          <SectionTitle>What happens</SectionTitle>
          <TimelineDiagram diagram={c.diagram} />
        </section>
      )}

      <section>
        <SectionTitle>My approach</SectionTitle>
        <ol className="space-y-3">
          {c.approach.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm leading-relaxed text-foreground">
              <span className="font-mono text-portfolio-accent">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      {(c.implementation || c.code) && (
        <section>
          <SectionTitle>What I implemented</SectionTitle>
          {c.implementation && <p className="max-w-3xl leading-relaxed text-muted-foreground">{c.implementation}</p>}
          {c.code && (
            <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted p-4 font-mono text-[13px] leading-relaxed text-foreground">
              <code>{c.code}</code>
            </pre>
          )}
        </section>
      )}

      {c.result && (
        <section>
          <SectionTitle>Result</SectionTitle>
          <p className="max-w-3xl leading-relaxed text-muted-foreground">{c.result}</p>
        </section>
      )}

      {c.learned && (
        <Card className="border-portfolio-accent/30">
          <Label>What I learned</Label>
          <p className="mt-3 flex gap-3 leading-relaxed text-foreground">
            <Lightbulb size={18} className="mt-0.5 shrink-0 text-portfolio-accent" />
            {c.learned}
          </p>
        </Card>
      )}
    </article>
  );
}
