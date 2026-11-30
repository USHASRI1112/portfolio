import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

type Section = { id: string; title: string; content: ReactNode };

export default function ProjectSections({ header, sections }: { header: ReactNode; sections: Section[] }) {
  const { hash } = useLocation();
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const anchorId = useRef<string | undefined>(undefined);
  const sectionListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionList = sectionListRef.current;
    if (!sectionList || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-revealed", "");
        observer.unobserve(target);
      }
    });

    sectionList.querySelectorAll("section[data-scroll-reveal]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    anchorId.current = hash.slice(1);
    const headings = sections.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    let frame: number | undefined;

    function updateActiveSection() {
      frame = undefined;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const anchor = headings.find(({ id }) => id === anchorId.current);
      if (anchor) {
        const margin = parseFloat(window.getComputedStyle(anchor).scrollMarginTop) || 0;
        const requestedTop = window.scrollY + anchor.getBoundingClientRect().top - margin;
        const anchorTop = Math.min(maxScroll, Math.max(0, requestedTop));

        if (Math.abs(window.scrollY - anchorTop) <= 2) {
          setActiveId(anchor.id);
          return;
        }
        anchorId.current = undefined;
      }

      const last = headings[headings.length - 1];
      const atBottom = window.scrollY > 0 && window.scrollY >= maxScroll - 2;
      const current = atBottom ? last : [...headings].reverse().find(
        (section) => section.getBoundingClientRect().top <= 112,
      );
      setActiveId((current ?? headings[0])?.id);
    }

    function scheduleUpdate() {
      if (frame === undefined) frame = window.requestAnimationFrame(updateActiveSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [sections, hash]);

  return (
    <article className="space-y-10">
      {header}
      <div className="grid gap-8 lg:grid-cols-[10rem_minmax(0,1fr)]">
        <nav aria-label="In this case study" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <Link
                  to={`#${id}`}
                  aria-current={id === activeId ? "location" : undefined}
                  className="block rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-portfolio-accent lg:border-transparent lg:text-sm"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div ref={sectionListRef} className="min-w-0 space-y-8">
          {sections.map(({ id, title, content }) => (
            <section
              key={id}
              id={id}
              data-scroll-reveal
              aria-labelledby={`${id}-title`}
              className={`scroll-mt-24 space-y-3 rounded-xl border-l-2 px-4 py-2 transition-colors motion-reduce:transition-none ${
                id === activeId ? "border-portfolio-accent" : "border-border"
              }`}
            >
              <h2
                id={`${id}-title`}
                className={`text-lg font-semibold ${id === activeId ? "text-portfolio-accent" : "text-foreground"}`}
              >
                {title}
              </h2>
              {content}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
