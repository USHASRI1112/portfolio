// Shown only in `npm run dev`: drafts never reach the live site.
export default function DraftBadge({ draft }: { draft?: boolean }) {
  if (!draft) return null;
  return (
    <span
      title="Hidden on the live site until you set &quot;draft&quot;: false in lab.json"
      className="rounded-md border border-dashed border-amber-500/60 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-amber-600 uppercase dark:text-amber-400"
    >
      Draft
    </span>
  );
}
