import type { ReactNode } from "react";
import Header from "@/components/common/Header";
import Footer from "@/app/homepage/components/Footer";
import RelatedGuides, { type Topic } from "@/components/common/RelatedGuides";
import GuideFaq, { type FaqItem } from "@/components/common/GuideFaq";
import ArticleJsonLd from "@/components/common/ArticleJsonLd";
import Byline from "@/components/common/Byline";
import TopPicks from "@/components/common/TopPicks";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import { HeroImage } from "@/components/common/Media";
import { LivePrice, PriceDisclaimer, ProductPhoto, amazonItemFor } from "@/components/common/AmazonMedia";
import { CARD, CONTAINER, CTA, DISCLOSURE, EYEBROW, H1, H2, H3, P, PAGE, UL } from "@/lib/layout";

export type RoundupProduct = {
  /** Section anchor, used by the 301s from the old single-product pages. */
  id: string;
  name: string;
  /** "Best for" label, used in Quick picks, the table and the review. */
  label: string;
  /** Full Amazon URL with the page's tag. Leave out when no verified listing exists. */
  url?: string;
  /** ASIN of the exact product, used only for its Amazon photo when there is no buy link. */
  photoAsin?: string;
  /** One line for the Quick picks box. */
  why: string;
  specs: [string, string][];
  /** "Why it is on this list" paragraphs. */
  body: ReactNode[];
  /** "Who should skip it". */
  skip?: string;
  /** Product image or illustration (4:3). */
  image?: string;
  /** Short stock or listing note shown above the button. */
  note?: string;
  /** Short, factual advantages shown under the write-up. */
  pros?: string[];
  /** Short, factual drawbacks shown under the write-up. */
  cons?: string[];
  /** One or two sentences on who this product is for. */
  buy?: string;
};

export type BuyingPoint = { title: string; body: string };

function goHref(url: string) {
  return url;
}

export default async function Roundup({
  path,
  eyebrow,
  title,
  updated,
  answer,
  intro = [],
  hero,
  tableTitle,
  tableColumns,
  products,
  extra,
  buyingGuide,
  verdict,
  faq,
  faqTitle,
  description,
  picksNote,
  dealBox,
  topics,
  plainLabels = false,
  titleClassName,
  compactPicks = false,
  howWePicked,
  labels = {},
}: {
  path: string;
  eyebrow: string;
  /** H1: contains the primary keyword. */
  title: string;
  updated: string;
  /** Short answer shown right under the H1; uses the primary keyword. */
  answer: string;
  intro?: ReactNode[];
  hero?: { src: string; alt: string };
  /** H2 above the comparison table, e.g. "Best cheap tablets compared". */
  tableTitle: string;
  /** Spec labels shown as table columns, in order. Must match keys in product specs. */
  tableColumns: string[];
  products: RoundupProduct[];
  extra?: { id: string; heading: string; body: ReactNode[] }[];
  buyingGuide?: { heading: string; intro?: string; points: BuyingPoint[] };
  verdict: string[];
  faq: FaqItem[];
  faqTitle?: string;
  description: string;
  picksNote?: string;
  /** Optional Amazon search box at the end, e.g. for more options. */
  dealBox?: { productName: string; href: string };
  topics?: Topic[];
  /** Small gray labels instead of yellow pills that match the Amazon button. */
  plainLabels?: boolean;
  /** Hide the "specs from maker pages" line and the lead paragraph. */
  hideDeck?: boolean;
  /** Override the shared H1 size. */
  titleClassName?: string;
  /** Slightly tighter Quick picks on small screens. */
  compactPicks?: boolean;
  /** Pass false to hide the section, or custom copy to replace the default. */
  howWePicked?: ReactNode | false;
  /** Per-page wording for the repeated sub-headings, so every guide does not read the same. */
  labels?: { why?: string; buy?: string; skip?: string; verdict?: string; method?: string; quick?: string };
}) {
  // The generic hero illustration is dropped once real product photos are on the page.
  const items = await Promise.all(products.map((product) => amazonItemFor({ url: product.url })));
  const photoItems = await Promise.all(products.map((product) => amazonItemFor({ asin: product.photoAsin, url: product.url })));
  const photoCount = photoItems.filter((item) => item?.image).length;
  const anyTablePrice = products.some((product, index) => {
    const item = items[index];
    return Boolean(product.url && item && (item.price || item.availability === "OUT_OF_STOCK"));
  });
  const picks = products
    .filter((product) => product.url)
    .slice(0, 3)
    .map((product) => ({ label: product.label, name: product.name, why: product.why, url: product.url!, photoAsin: product.photoAsin, image: product.image, anchor: product.id }));
  return (
    <>
      <Header />
      <ArticleJsonLd path={path} headline={title} description={description} products={products.map((p) => p.name)} />
      <main className={PAGE}>
      <article>
        <div className={CONTAINER}>
          <p className={DISCLOSURE}>
            <span className="text-red-600 font-semibold">Disclosure:</span> As an Amazon Associate, Gadgets Finds earns from qualifying purchases if you buy through links on this page, at no extra cost to you.
          </p>
          <p className={EYEBROW}>{eyebrow}</p>
          <h1 className={titleClassName ?? H1}>{title}</h1>
          <Byline updated={updated} />
          <TopPicks
            title={labels.quick ?? "Quick answer"}
            answer={answer}
            picks={picks}
            note={picksNote}
            plainLabels={plainLabels}
            compactMobile={compactPicks}
            buttons={false}
          />
          {intro.map((paragraph, index) => (
            <p key={index} className={P}>
              {paragraph}
            </p>
          ))}
          {hero && photoCount === 0 ? <HeroImage src={hero.src} alt={hero.alt} priority={false} /> : null}

          <h2 className={H2}>{tableTitle}</h2>
          <div className="overflow-x-auto mb-4 rounded-xl border border-border">
            <table className="w-full text-sm border-collapse min-w-[560px]">
              <thead>
                <tr className="bg-muted/50 text-left">
                  <th className="p-3 font-semibold">Product</th>
                  <th className="p-3 font-semibold">Best for</th>
                  {tableColumns.map((column) => (
                    <th key={column} className="p-3 font-semibold">
                      {column}
                    </th>
                  ))}
                  <th className="p-3 font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const specs = Object.fromEntries(product.specs);
                  return (
                    <tr key={product.id} className="border-t border-border align-top">
                      <td className="p-3 font-medium">
                        <a href={`#${product.id}`} className="underline underline-offset-4 decoration-amber-500/80">
                          {product.name}
                        </a>
                      </td>
                      <td className="p-3 text-muted-foreground">{product.label}</td>
                      {tableColumns.map((column) => (
                        <td key={column} className="p-3 text-muted-foreground">
                          {specs[column] ?? "—"}
                        </td>
                      ))}
                      <td className="p-3 text-muted-foreground">
                        {product.url ? <LivePrice url={product.url} compact /> : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {anyTablePrice ? <PriceDisclaimer className="mt-3 mb-2" /> : null}
          <p className="text-xs text-muted-foreground mb-8">
            We did not lab-test these products and do not publish star ratings or scores. Check the live price, seller and
            stock on the listing before you buy.
          </p>

          {products.map((product, index) => (
            <section key={product.id} id={product.id} className="site-scroll">
              <h2 className={H2}>
                {index + 1}. {product.name}
              </h2>
              <div className={CARD}>
                <ProductPhoto url={product.url} asin={product.photoAsin} fallback={product.image} alt={product.name} />
                <p className="mb-4">
                  <span
                    className={
                      plainLabels
                        ? "text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
                        : "inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-zinc-950"
                    }
                  >
                    Best for: {product.label.replace(/^Best (for )?/i, "")}
                  </span>
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 mb-2">
                  {product.specs.map(([key, value]) => (
                    <li key={key}>
                      <strong className="text-foreground">{key}:</strong> {value}
                    </li>
                  ))}
                </ul>
                <h3 className={H3}>{labels.why ?? "Why it is on this list"}</h3>
                {product.body.map((paragraph, index) => (
                  <p key={index} className={P}>
                    {paragraph}
                  </p>
                ))}
                {product.buy ? (
                  <>
                    <h3 className={H3}>{labels.buy ?? "Who should buy it"}</h3>
                    <p className={P}>{product.buy}</p>
                  </>
                ) : null}
                {(product.pros?.length || product.cons?.length) ? (
                  <div className="mb-4 grid gap-4 sm:grid-cols-2">
                    {product.pros?.length ? (
                      <div>
                        <h3 className={H3}>Pros</h3>
                        <ul className={`${UL} text-sm text-muted-foreground`}>
                          {product.pros.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {product.cons?.length ? (
                      <div>
                        <h3 className={H3}>Cons</h3>
                        <ul className={`${UL} text-sm text-muted-foreground`}>
                          {product.cons.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                ) : null}
                {product.skip ? (
                  <>
                    <h3 className={H3}>{labels.skip ?? "Who should skip it"}</h3>
                    <p className={P}>{/^[a-z]/.test(product.skip) ? `Skip it if ${product.skip}` : product.skip}</p>
                  </>
                ) : null}
                {product.note ? <p className="text-sm text-muted-foreground italic mb-4">{product.note}</p> : null}
                {product.url ? <LivePrice url={product.url} className="mb-3" /> : null}
                {product.url ? (
                  <a
                    href={goHref(product.url)}
                    rel="sponsored nofollow noopener"
                    aria-label={`Check today's price for ${product.name}`}
                    className={`${CTA} mt-2`}
                  >
                    Check today's price
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    No Amazon button: we could not confirm a current new listing for this one.
                  </p>
                )}
              </div>
            </section>
          ))}

          {extra?.map((block) => (
            <section key={block.id} id={block.id} className="site-scroll">
              <h2 className={H2}>{block.heading}</h2>
              {block.body.map((paragraph, index) =>
                typeof paragraph === "string" ? (
                  <p key={index} className={P}>
                    {paragraph}
                  </p>
                ) : (
                  <div key={index}>{paragraph}</div>
                ),
              )}
            </section>
          ))}

          {howWePicked !== false ? (
            <section id="how-we-picked" className="site-scroll">
              <h2 className={H2}>{labels.method ?? "How we picked"}</h2>
              {howWePicked ? (
                howWePicked
              ) : (
                <p className={P}>
                  We did not hands-on test these products. We researched manufacturer specifications and independent
                  reviews, then compared current listings. Prices and availability change, so the figures on this page
                  come from the retailer's API and include an as-of time. For the full method, read{" "}
                  <a href="/how-we-research" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
                    how we research
                  </a>
                  .
                </p>
              )}
            </section>
          ) : null}

          {buyingGuide ? (
            <section id="buying-guide" className="site-scroll">
              <h2 className={H2}>{buyingGuide.heading}</h2>
              {buyingGuide.intro ? <p className={P}>{buyingGuide.intro}</p> : null}
              {buyingGuide.points.map((point) => (
                <div key={point.title}>
                  <h3 className={H3}>{point.title}</h3>
                  <p className={P}>{point.body}</p>
                </div>
              ))}
            </section>
          ) : null}

          <section className="rounded-2xl border-2 border-amber-400 bg-amber-400/10 p-5 md:p-6 mt-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">{labels.verdict ?? "Final verdict"}</h2>
            {verdict.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className={P}>
                {paragraph}
              </p>
            ))}
          </section>

          <GuideFaq items={faq} title={faqTitle} />
          <RelatedGuides current={path} topics={topics} />
          {dealBox ? <AmazonDealBox productName={dealBox.productName} href={dealBox.href} /> : null}
        </div>
      </article>
      </main>
      <Footer />
    </>
  );
}

