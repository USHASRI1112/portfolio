import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/portfolio";

export default function Certifications() {
  return (
    <section className="portfolio-enter mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Certifications</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => {
          const credentialUrl = cert.credentialUrl ?? cert.credlyUrl;
          const issuer = cert.issuerLogo?.split("_")[0];
          return (
            <article key={cert.id} className="certification-card">
              {credentialUrl && (
                <a
                  href={credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View credential for ${cert.title} (opens in a new tab)`}
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-portfolio-accent transition-colors hover:bg-portfolio-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              )}
              <div className="flex items-start gap-4">
                {issuer
                  ? <img
                      src={`${import.meta.env.BASE_URL}issuers/${issuer}.svg`}
                      alt=""
                      className={`h-8 w-8 shrink-0 object-contain ${issuer === "openai" ? "rounded-md bg-white p-1" : ""}`}
                    />
                  : <Award className="h-8 w-8 shrink-0 text-portfolio-accent" />}
                <div className="min-w-0 space-y-2">
                  <h2 className={credentialUrl ? "pr-8 font-semibold" : "font-semibold"}>{cert.title}</h2>
                  <p className="text-sm text-muted-foreground">{cert.issuer} · {cert.date}</p>
                  {cert.description && <p className="text-sm text-muted-foreground">{cert.description}</p>}
                  <ul aria-label="Skills" className="flex flex-wrap gap-2">
                    {cert.skills.map((skill) => <li key={skill} className="skill-badge">{skill}</li>)}
                  </ul>

                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
