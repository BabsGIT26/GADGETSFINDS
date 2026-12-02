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
        By <span className="font-medium text-foreground">Gadgets Finds Editorial Team</span>
        {" · "}Last updated {updated}
        {sourceNote ? ` · ${sourceNote}` : null}
      </p>
    </div>
  );
}
