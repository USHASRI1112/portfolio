import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";
import { getProject, projectCategory } from "@/data/portfolio";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  const category = projectCategory(project);
  const projectsUrl = category === "professional" ? "/projects" : `/projects?category=${category}`;

  return (
    <div key={project.id} className="project-enter mx-auto max-w-6xl px-6 py-12">
      <Link to={projectsUrl} className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft size={16} /> Back to projects
      </Link>
      <ProjectCaseStudy project={project} />
    </div>
  );
}
