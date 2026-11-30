import { useEffect, useState } from "react";

export default function NavigationProgress({ sectionProgress, trackScroll }: {
  sectionProgress: number;
  trackScroll: boolean;
}) {
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    if (!trackScroll) return;

    function updateProgress() {
      const page = document.scrollingElement ?? document.documentElement;
      const scrollableHeight = page.scrollHeight - page.clientHeight;
      const ratio = scrollableHeight > 0 ? page.scrollTop / scrollableHeight : 1;
      setReadingProgress(Math.round(Math.min(1, Math.max(0, ratio)) * 100));
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      observer.disconnect();
    };
  }, [trackScroll]);

  const progress = trackScroll ? readingProgress : sectionProgress;

  return (
    <div
      role={trackScroll ? "progressbar" : undefined}
      aria-label={trackScroll ? "Project reading progress" : undefined}
      aria-valuenow={trackScroll ? progress : undefined}
      aria-hidden={trackScroll ? undefined : true}
      className="absolute inset-x-0 top-0 h-1 overflow-hidden bg-blue-500/15"
    >
      <div
        className="h-full origin-left rounded-r-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600 motion-safe:transition-transform motion-safe:ease-out"
        style={{ transform: `scaleX(${progress / 100})`, transitionDuration: trackScroll ? "200ms" : "400ms" }}
      />
    </div>
  );
}
