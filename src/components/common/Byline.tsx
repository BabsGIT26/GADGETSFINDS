/**
 * Short author line so the Amazon button stays on screen.
 */
export default function Byline({
  updated,
  sourceNote = "Specs from maker pages and retailer listings",
}: {
  updated: string;
  sourceNote?: string | false;
}) {
  return (
    <p className="mb-1 text-[11px] leading-none text-muted-foreground sm:text-sm">
      <span className="sm:hidden">Gadgets Finds · {updated}</span>
      <span className="hidden sm:inline">
        Gadgets Finds · Updated {updated}
        {sourceNote ? ` · ${sourceNote}` : null}
      </span>
    </p>
  );
}
