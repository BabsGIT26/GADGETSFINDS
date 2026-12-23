/**
 * Visible author line for buying guides and product articles.
 * Names the site's editorial team and links to the About page.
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
        <span className="sm:hidden">By <a href="/about-us#author" className="underline">Gadgets Finds Editorial Team</a> · {updated}</span>
        <span className="hidden sm:inline">
          By <a href="/about-us#author" className="underline">Gadgets Finds Editorial Team</a> · Updated {updated}
          {sourceNote ? ` · ${sourceNote}` : null}
        </span>
      </p>
    </div>
  );
}
