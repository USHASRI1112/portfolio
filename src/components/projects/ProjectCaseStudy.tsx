import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Github, Workflow } from "lucide-react";
import LayerDiagram from "@/components/common/LayerDiagram";
import ProjectSections from "@/components/projects/ProjectSections";
import type { Project } from "@/types/portfolio";
import { demoUrl, sourceLinks } from "@/data/portfolio";
import { Chip } from "@/components/common/ui";

const ArchitectureFlow = lazy(() => import("@/components/projects/ArchitectureFlow"));

function bullets(items?: string[]) {
  if (!items?.length) return null;

  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
          <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-portfolio-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectCaseStudy({ project }: { project: Project }) {
  const demo = demoUrl(project);
  const sources = sourceLinks(project);
  const { architecture, classDiagram } = project;
  const stackGroups = project.techStackGroups?.length
    ? project.techStackGroups
    : project.techStack?.length ? [{ layer: "Technologies", technologies: project.techStack }] : [];
  const scaleMetrics = project.scaleMetrics ?? [];
  const architectureDiagram = Array.isArray(architecture)
    ? architecture.length > 0 && <LayerDiagram layers={architecture} horizontal />
    : architecture && architecture.nodes.length > 0 && <ArchitectureFlow architecture={architecture} horizontal />;
  const backendDiagram = classDiagram && classDiagram.nodes.length > 0 && (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-foreground">Backend class diagram</h3>
      <ArchitectureFlow architecture={classDiagram} label="Backend class diagram" />
    </div>
  );

  const sections = [
    {
      id: "overview", title: "Overview",
      content: project.overview && <p className="max-w-3xl leading-relaxed text-muted-foreground">{project.overview}</p>,
    },
    {
      id: "scale-impact",
      title: "Scale & Impact",
      content: (scaleMetrics.length > 0 || Boolean(project.scaleImpact?.length)) && (
        <>
          {scaleMetrics.length > 0 && (
            <dl aria-label="Production scale and user impact" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {scaleMetrics.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1 rounded-lg border border-border bg-muted p-3">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="text-xl font-semibold tracking-tight text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {bullets(project.scaleImpact)}
        </>
      ),
    },
    ...(project.workstreams ?? []).map(({ id, title, details, subsections }) => ({
      id,
      title,
      content: subsections?.length ? (
        <div className="space-y-5">
          {bullets(details)}
          {subsections.map(({ id, title, details }) => (
            <section key={id} id={id} className="scroll-mt-24 space-y-2">
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
              {bullets(details)}
            </section>
          ))}
        </div>
      ) : bullets(details),
    })),
    { id: "features", title: "Key features", content: bullets(project.keyFeatures) },
    {
      id: "architecture", title: "Architecture",
      content: (architectureDiagram || backendDiagram) && (
        <div className="space-y-4">
          <Suspense fallback={<p role="status" className="py-8 text-sm text-muted-foreground">Loading diagrams…</p>}>
            {architectureDiagram}
            {backendDiagram}
          </Suspense>
        </div>
      ),
    },
    { id: "decisions", title: "Technical decisions", content: bullets(project.technicalDecisions) },
    { id: "challenges", title: "Challenges & solutions", content: bullets(project.challengesAndSolutions) },
    { id: "outcome", title: "Outcome", content: bullets(project.outcome) },
    {
      id: "stack-links", title: sources.length || demo ? "Tech stack & links" : "Tech stack",
      content: (stackGroups.length > 0 || sources.length > 0 || Boolean(demo)) && (
        <>
          {stackGroups.length > 0 && (
            <dl className="divide-y divide-border rounded-lg border border-border">
              {stackGroups.map(({ layer, technologies }) => (
                <div key={layer} className="grid gap-2 p-3 sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <dt className="text-sm font-medium text-foreground">{layer}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {technologies.map((technology) => <Chip key={technology}>{technology}</Chip>)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform duration-150 hover:-translate-y-0.5"
              >
                Live demo <ArrowUpRight size={15} />
              </a>
            )}
            {sources.map(({ label, url }) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-portfolio-accent hover:text-portfolio-accent"
              >
                <Github size={15} /> {label}
              </a>
            ))}
          </div>
        </>
      ),
    },
  ].filter(({ content }) => Boolean(content));

  return (
    <ProjectSections sections={sections} header={
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted-foreground">
          <span className="rounded-md bg-accent px-2 py-0.5 text-portfolio-accent capitalize">{project.type}</span>
          {project.period && <span>{project.period}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex min-w-0 flex-1 basis-52 items-center gap-3">
            {project.logo && (
              <img src={project.logo} alt="" width={48} height={48} className="size-12 shrink-0 object-contain" />
            )}
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{project.title}</h1>
          </div>
          {(architectureDiagram || backendDiagram) && (
            <Link
              to="#architecture"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-portfolio-accent/30 bg-accent px-3 text-xs font-medium text-portfolio-accent transition-colors hover:border-portfolio-accent"
            >
              <Workflow size={16} aria-hidden="true" /> View architecture
            </Link>
          )}
          {sources.length > 0 && (
            <div className="ml-auto flex shrink-0 items-center gap-2" aria-label="GitHub repositories" role="group">
              {sources.map(({ label, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${label} on GitHub (opens in a new tab)`}
                  className="group relative inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-full border border-border bg-muted px-2.5 text-foreground transition-colors hover:border-portfolio-accent hover:bg-accent hover:text-portfolio-accent motion-safe:transition-[color,background-color,border-color,transform] motion-safe:hover:scale-105"
                >
                  <Github size={17} />
                  {sources.length > 1 && <span className="text-xs font-medium">{label}</span>}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-full right-0 z-10 mt-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs whitespace-nowrap text-foreground opacity-0 shadow-sm transition-opacity group-focus-visible:opacity-100 group-hover:opacity-100 motion-reduce:transition-none"
                  >
                    {label} on GitHub
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.shortDescription}</p>
      </header>
    } />
  );
}
