import { Check, X } from "lucide-react";
import type { TimelineDiagram as Diagram } from "@/types/portfolio";

const toneStyles = {
  bad: { border: "border-red-400/40", text: "text-red-500 dark:text-red-400", icon: X },
  good: { border: "border-portfolio-accent/40", text: "text-portfolio-accent", icon: Check },
  neutral: { border: "border-border", text: "text-muted-foreground", icon: Check },
};

// Side-by-side "what happens over time" panels, e.g. a race condition before/after a fix.
export default function TimelineDiagram({ diagram }: { diagram: Diagram }) {
  const cols = { gridTemplateColumns: `repeat(${diagram.lanes.length}, minmax(0, 1fr))` };
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {diagram.panels.map((panel) => {
        const tone = toneStyles[panel.tone] ?? toneStyles.neutral;
        const Icon = tone.icon;
        return (
          <figure key={panel.title} className={`rounded-xl border ${tone.border} bg-muted p-4`}>
            <figcaption className="mb-3 text-sm font-semibold text-foreground">{panel.title}</figcaption>
            <div className="grid gap-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase" style={cols}>
              {diagram.lanes.map((lane) => (
                <span key={lane}>{lane}</span>
              ))}
            </div>
            <ol className="mt-2 space-y-2">
              {panel.rows.map((row, i) => (
                <li key={i} className="grid gap-2" style={cols}>
                  {diagram.lanes.map((lane, j) =>
                    row[j] ? (
                      <span
                        key={lane}
                        className="rounded-lg border border-border bg-card px-2.5 py-2 text-xs leading-snug text-foreground"
                      >
                        {row[j]}
                      </span>
                    ) : (
                      <span key={lane} />
                    ),
                  )}
                </li>
              ))}
            </ol>
            {panel.outcome && (
              <p className={`mt-3 flex items-center gap-1.5 text-sm font-medium ${tone.text}`}>
                <Icon size={15} /> {panel.outcome}
              </p>
            )}
          </figure>
        );
      })}
    </div>
  );
}
