import { ArrowDown, ArrowRight } from "lucide-react";
import type { ArchitectureLayer } from "@/types/portfolio";
import { Chip } from "./ui";

export default function LayerDiagram({ layers, horizontal = false }: {
  layers: ArchitectureLayer[];
  horizontal?: boolean;
}) {
  const Arrow = horizontal ? ArrowRight : ArrowDown;

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-muted p-4 sm:p-6">
      <div className={`mx-auto flex items-stretch ${horizontal ? "min-w-max" : "max-w-xl flex-col"}`}>
        {layers.map((layer, i) => (
          <div key={layer.label} className={`flex ${horizontal ? "flex-1 items-stretch" : "flex-col items-center"}`}>
            <div className={`rounded-xl border border-border bg-card p-4 shadow-sm ${horizontal ? "w-48 flex-1" : "w-full"}`}>
              <p className="font-mono text-[11px] tracking-wider text-portfolio-accent uppercase">{layer.label}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {layer.items.map((it) => (
                  <Chip key={it}>{it}</Chip>
                ))}
              </div>
            </div>
            {i < layers.length - 1 && (
              <Arrow size={18} className={`shrink-0 text-muted-foreground ${horizontal ? "mx-2 self-center" : "my-2"}`} aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
