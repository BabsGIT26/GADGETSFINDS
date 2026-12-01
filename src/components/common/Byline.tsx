/**
 * Visible author line for buying guides and product articles.
 * Uses the editorial team as an organization, not a named person.
 */
const LINK = "underline underline-offset-4 decoration-amber-500/80 hover:text-foreground";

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
      <p className="mt-1 leading-relaxed">
        We research manufacturer specifications and independent reviews. We do not hands-on test every product.{" "}
        <a href="/how-we-research" className={LINK}>
          How we research
        </a>
        {" · "}
        <a href="/about-us" className={LINK}>
          About us
        </a>
      </p>
    </div>
  );
}
