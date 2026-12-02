/**
 * Visible author line for buying guides and product articles.
 * Uses the editorial team as an organization, not a named person.
 */
export default function Byline({
  updated,
  sourceNote = "Specs from maker pages and retailer listings",
}: {
  updated: string;
  sourceNote?: string | false;
}) {
  return (
    <div className="text-sm text-muted-foreground mb-4">
      <p>
        <span className="sm:hidden">Gadgets Finds · {updated}</span>
        <span className="hidden sm:inline">
          By Gadgets Finds · Updated {updated}
          {sourceNote ? ` · ${sourceNote}` : null}
        </span>
      </p>
    </div>
  );
}
