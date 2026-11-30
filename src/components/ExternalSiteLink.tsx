import { ArrowUpRight } from "lucide-react";

export default function ExternalSiteLink({ href, name }: { href: string; name: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open website for ${name} in a new tab`}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-portfolio-accent transition-colors hover:bg-portfolio-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}
