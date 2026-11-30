import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projectCategory, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

const categories = [
  { id: "professional", label: "Professional" },
  { id: "academic", label: "Academic" },
  { id: "freelance", label: "Independent Work" },
] as const;

const visibleTechCount = 3;

function ProjectCard({ project }: { project: Project }) {
  const detailsUrl = `/projects/${project.id}`;
  const stack = project.techStack ?? [
    ...new Set(project.techStackGroups?.flatMap(({ technologies }) => technologies)),
  ];
  const remainingTechCount = stack.length - visibleTechCount;

  return (
    <article className={cn(
      "flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-portfolio-accent/50",
      project.fullWidth && "gap-6 border-portfolio-accent/40 bg-gradient-to-br from-portfolio-accent-light to-card sm:p-8 md:col-span-2",
    )}>
      <div className="flex items-center gap-3">
        {project.logo && (
          <img src={project.logo} alt="" className={cn(
            "h-10 w-10 shrink-0 object-contain",
            project.fullWidth && "h-14 w-14",
          )} />
        )}
        <h2 className={cn("text-lg font-semibold", project.fullWidth && "text-2xl tracking-tight sm:text-3xl")}>
          <Link to={detailsUrl} className="hover:text-portfolio-accent">{project.title}</Link>
        </h2>
        <Button variant="ghost" size="icon" className="ml-auto shrink-0 self-start text-portfolio-accent hover:bg-transparent hover:text-foreground" asChild>
          <Link to={detailsUrl} aria-label={`View case study for ${project.title}`}>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
      <p className={cn(
        "text-sm leading-relaxed text-muted-foreground",
        project.fullWidth && "max-w-3xl text-base",
      )}>{project.shortDescription}</p>
      {project.fullWidth && Boolean(project.scaleMetrics?.length) && (
        <dl aria-label="Project impact" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {project.scaleMetrics.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse gap-1 rounded-xl border border-border bg-card/80 p-3">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="text-xl font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
        {stack.slice(0, visibleTechCount).map((tech) => <li key={tech} className="skill-badge">{tech}</li>)}
        {remainingTechCount > 0 && (
          <li className="skill-badge">
            <span aria-hidden="true">+{remainingTechCount}</span>
            <span className="sr-only">{remainingTechCount} more technologies</span>
          </li>
        )}
      </ul>
    </article>
  );
}

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const availableCategories = categories.filter(({ id }) => id !== "freelance" || __SHOW_INDEPENDENT_WORK__);
  const category = availableCategories.find(({ id }) => id === searchParams.get("category"))?.id ?? "professional";
  const visibleProjects = projects.filter((project) => projectCategory(project) === category);

  return (
    <section className="portfolio-enter mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Projects</h1>
      <div className="mb-8 mt-6 flex flex-wrap gap-2" aria-label="Project categories" role="group">
        {availableCategories.map(({ id, label }) => (
          <Button
            key={id}
            size="sm"
            variant={category === id ? "default" : "outline"}
            aria-pressed={category === id}
            onClick={() => setSearchParams(id === "professional" ? {} : { category: id }, { preventScrollReset: true })}
          >
            {label}
          </Button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}
