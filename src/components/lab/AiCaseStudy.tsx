import { ArrowUpRight, Check, TriangleAlert } from "lucide-react";
import type { AiExperiment } from "@/types/portfolio";
import { Card, Chip, Label, SectionTitle } from "@/components/common/ui";
import { Github } from "lucide-react";
import LayerDiagram from "@/components/common/LayerDiagram";
import DraftBadge from "./DraftBadge";

function Bullets({ items, icon: Icon = Check }: { items: string[]; icon?: typeof Check }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
          <Icon size={16} className="mt-0.5 shrink-0 text-portfolio-accent" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function AiCaseStudy({ experiment: e }: { experiment: AiExperiment }) {
  return (
    <article className="space-y-10">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted-foreground">
          <span className="rounded-md bg-accent px-2 py-0.5 text-portfolio-accent">AI Lab</span>
          {e.status && <span>{e.status}</span>}
          <DraftBadge draft={e.draft} />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{e.title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{e.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {e.techStack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
        {(e.demo || e.github) && (
          <div className="flex flex-wrap gap-2 pt-1">
            {e.demo && (
              <a
                href={e.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform duration-150 hover:-translate-y-0.5"
              >
                Live demo <ArrowUpRight size={15} />
              </a>
            )}
            {e.github && (
              <a
                href={e.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-portfolio-accent hover:text-portfolio-accent"
              >
                <Github size={15} /> Source code
              </a>
            )}
          </div>
        )}
      </header>

      {e.problem && (
        <section>
          <SectionTitle>The problem</SectionTitle>
          <p className="max-w-3xl leading-relaxed text-muted-foreground">{e.problem}</p>
        </section>
      )}

      {e.pipeline && e.pipeline.length > 0 && (
        <section>
          <SectionTitle>How it works</SectionTitle>
          <LayerDiagram layers={e.pipeline} />
        </section>
      )}

      {e.howAiIsUsed && e.howAiIsUsed.length > 0 && (
        <section>
          <SectionTitle>How the AI is used</SectionTitle>
          <Bullets items={e.howAiIsUsed} />
        </section>
      )}

      {e.evaluation && (
        <Card>
          <Label>How I checked it works</Label>
          <p className="mt-3 leading-relaxed text-foreground">{e.evaluation}</p>
        </Card>
      )}

      {e.limitations && e.limitations.length > 0 && (
        <section>
          <SectionTitle>Limitations</SectionTitle>
          <Bullets items={e.limitations} icon={TriangleAlert} />
        </section>
      )}

      {e.learnings && e.learnings.length > 0 && (
        <section>
          <SectionTitle>What I learned</SectionTitle>
          <Bullets items={e.learnings} />
        </section>
      )}
    </article>
  );
}
