import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AiCaseStudy from "@/components/lab/AiCaseStudy";
import ChallengeCaseStudy from "@/components/lab/ChallengeCaseStudy";
import { getLabEntry } from "@/data/portfolio";
import NotFound from "./NotFound";

export default function LabDetail() {
  const { id } = useParams();
  const entry = getLabEntry(id);
  if (!entry) return <NotFound />;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <Link to="/lab" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft size={16} /> ProblemLab
      </Link>
      {"number" in entry ? <ChallengeCaseStudy challenge={entry} /> : <AiCaseStudy experiment={entry} />}
    </div>
  );
}
