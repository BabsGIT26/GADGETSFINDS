import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/app/homepage/components/Footer";
import RelatedGuides from "@/components/common/RelatedGuides";
import GuideFaq, { ProductListJsonLd } from "@/components/common/GuideFaq";
import { LivePrice, PriceDisclaimer, ProductPhoto } from "@/components/common/AmazonMedia";
import { getAmazonItem, type AmazonItem } from "@/lib/amazon/catalog";
import { illustrationPath } from "@/lib/illustrations";
import { CONTAINER, DISCLOSURE, EYEBROW, H2, P, PAGE } from "@/lib/layout";
import { pageMetadata } from "@/lib/seo";
import { CATEGORIES, DEALS, MORE_SAVINGS, amazonUrl, type Deal, type DealCategory } from "./deals";
import { DealCard, DealFilter } from "./filter";
import { MoreDeals } from "./MoreDeals";

export const revalidate = 3600;

const PATH = "/cyber-monday-deals";
const SEO_TITLE = "The Best Cyber Monday Tech Deals, Starting at 40% Off";
const TITLE = "The Best Cyber Monday Tech Deals, Starting at 40% Off";
const DESCRIPTION =
  "The best Cyber Monday tech deals, starting at 40% off: headphones, TVs, tablets, smart home and vacuums. Filter by category, then check today's Amazon price.";
const MIN_OFF = 40;

const ART: Record<DealCategory, "gadget" | "deals" | "smart-home" | "vacuum" | "tablet" | "laptop"> = {
  Audio: "gadget",
  "TV & streaming": "deals",
  "Smart home": "smart-home",
  Kitchen: "gadget",
  Vacuums: "vacuum",
  Tools: "gadget",
  "Phone accessories": "gadget",
  Computers: "laptop",
  Tablets: "tablet",
};

const OG_IMAGE = "https://www.gadgets-finds.com/og-cyber-monday-products.jpg";

export const metadata: Metadata = pageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "deals", ogImage: OG_IMAGE });

function priceValue(price: string | null): number {
  if (!price) return 0;
  const n = Number(price.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function hasDiscount(item: AmazonItem): boolean {
  return (item.savingsPercent != null && item.savingsPercent > 0) || Boolean(item.savingsAmount);
}

async function DealBody({ deal, eyebrow }: { deal: Deal; eyebrow: string }) {
  return (
    <>
      <ProductPhoto asin={deal.asin} fallback={illustrationPath(ART[deal.category])} alt={deal.name} variant="deal" />
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{eyebrow}</p>
        <h2 className="mt-1 h-10 sm:h-12 text-sm sm:text-base font-bold leading-5 sm:leading-6 text-foreground">
          <span className="block truncate">{deal.name}</span>
          <span className="block truncate font-medium">{deal.detail}</span>
        </h2>
        <p className="mt-2 h-8 sm:h-10 text-xs sm:text-sm leading-4 sm:leading-5 text-muted-foreground line-clamp-2">{deal.note}</p>
        <LivePrice asin={deal.asin} compact className="mt-3" />
        <a
          href={amazonUrl(deal.asin)}
          rel="nofollow sponsored noopener noreferrer"
          aria-label={`Check price of ${deal.name} on Amazon`}
          className="mt-3 inline-flex items-center justify-center px-3 py-2 rounded-full bg-amber-400 text-zinc-950 text-xs sm:text-sm font-extrabold hover:bg-amber-300"
        >
          Check on Amazon
        </a>
      </div>
    </>
  );
}

export default async function Page() {
  const live: { deal: Deal; price: number }[] = [];
  for (const deal of DEALS) {
    const item = await getAmazonItem(deal.asin);
    if (item?.savingsPercent != null && item.savingsPercent >= MIN_OFF && item.price) {
      live.push({ deal, price: priceValue(item.price) });
    }
  }
  live.sort((a, b) => b.price - a.price);
  const deals = live.map((entry) => entry.deal);
  const categories = CATEGORIES.filter((category) => deals.some((deal) => deal.category === category));

  const more: Deal[] = [];
  for (const deal of MORE_SAVINGS) {
    const item = await getAmazonItem(deal.asin);
    if (item?.price && hasDiscount(item)) more.push(deal);
  }

  return (
    <>
      <Header />
      <main className={PAGE}>
        <article>
          <div className={CONTAINER}>
            <p className={DISCLOSURE}>
              <span className="text-red-600 font-semibold">Disclosure:</span> Gadgets Finds is an Amazon Associate. We may earn
              from qualifying purchases if you buy through links on this page, at no extra cost to you.
            </p>
            <p className={EYEBROW}>Cyber Monday</p>
            <h1 className="mb-4 text-[clamp(1.25rem,0.125rem+5.55vw,1.875rem)] font-bold leading-tight text-foreground md:text-5xl">{TITLE}</h1>
            <ProductListJsonLd name="The Best Cyber Monday Tech Deals, Starting at 40% Off" url={PATH} products={deals.map((deal) => deal.name)} />
            {deals.length === 0 ? (
              <p className={P}>None of the tracked listings are at 40% off on Amazon right now. The page checks again within an hour.</p>
            ) : (
              <DealFilter categories={categories}>
                {deals.map((deal) => (
                  <DealCard key={deal.asin} category={deal.category}>
                    <DealBody deal={deal} eyebrow={deal.category} />
                  </DealCard>
                ))}
              </DealFilter>
            )}
            {more.length > 0 ? (
              <section className="mt-12" aria-labelledby="more-tech-savings">
                <h2 id="more-tech-savings" className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  More Tech Savings
                </h2>
                <p className={P}>
                  These are notable price drops below the 40% line, so they are not in the grid above.
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {more.map((deal) => (
                    <div key={deal.asin} className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
                      <DealBody deal={deal} eyebrow="Featured" />
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
            <MoreDeals />
            <PriceDisclaimer className="mt-3" />
            <h2 className={H2}>How the 40% line works</h2>
            <p className={P}>
              A product stays in the grid above only when Amazon's own discount is 40% or higher. If the listing price or the sale price moves, the product drops off or comes back on the next refresh. The card shows the current price, the old listing price, and the percent.
            </p>
            <p className={P}>
              Headphones, streaming sticks and smart displays are the bulk of the list. Kitchen tools, robot vacuums, tablets, chargers and computer parts are here when they clear the same 40% line. A bundle is one Amazon listing, so the percent is for the pair, not each piece. Notable drops that fall short of 40% can appear further down the page, in More Tech Savings.
            </p>
            <GuideFaq
              title="Cyber Monday 40% off questions"
              items={[
                { q: "Why did a product disappear?", a: "Amazon's discount fell under 40%, or the listing stopped sending a discount. The page reads that number about once an hour." },
                { q: "Are these the only 40% off products on Amazon?", a: "No. This is a curated set of tech, home and kitchen electronics, not every item in Amazon's sale." },
                { q: "Does the percent include a coupon I have to click?", a: "No. The percent is the discount Amazon attaches to the listing itself. A coupon you have to clip is separate." },
              ]}
            />
            <RelatedGuides current={PATH} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
