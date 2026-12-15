import type { ReactNode } from "react";
import Header from "@/components/common/Header";
import Footer from "@/app/homepage/components/Footer";
import RelatedGuides, { type Topic } from "@/components/common/RelatedGuides";
import GuideFaq, { type FaqItem } from "@/components/common/GuideFaq";
import ArticleJsonLd from "@/components/common/ArticleJsonLd";
import Byline from "@/components/common/Byline";
import AmazonDealBox from "@/components/common/AmazonDealBox";
import { LivePrice, ProductPhoto } from "@/components/common/AmazonMedia";
import { CARD, CONTAINER, CTA, DISCLOSURE, EYEBROW, H1, H2, H3, LEAD, P, PAGE, UL } from "@/lib/layout";

const go = (url: string) => url;

export type ArticleSection = {
  id?: string;
  heading: string;
  /** Paragraphs. Strings render as <p>; nodes render as given. */
  body?: ReactNode[];
  bullets?: ReactNode[];
  sub?: { heading: string; body: ReactNode[] }[];
};

/**
 * Standard single-product or single-topic article: the same containers, type
 * scale and 16:9 hero as the roundups, with Best for / Why / Skip and an FAQ.
 */
export default function ProductArticle({
  path,
  eyebrow,
  title,
  description,
  updated = "November 2026",
  showSourceNote = true,
  answer,
  image,
  cta,
  glance,
  bestFor,
  why,
  skip,
  sections,
  faq,
  faqTitle,
  products,
  dealBox,
  disclosure = true,
  topics,
  after,
  topCta = true,
  labels = {},
}: {
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  updated?: string;
  /** Hide "Specs from maker pages and Amazon listings". Other articles keep it. */
  showSourceNote?: boolean;
  answer: ReactNode;
  image: {
    src: string;
    alt: string;
    tight?: boolean;
    /** Live Amazon photo for this article, without requiring a buy button. */
    asin?: string | null;
    url?: string | null;
    caption?: string;
    /** Two or more Amazon photos, e.g. a comparison. */
    photos?: { asin?: string | null; url?: string | null; alt: string }[];
  };
  cta?: { href: string; label?: string; note?: string; asin?: string; percentOnly?: boolean; amountOff?: boolean; hidePrice?: boolean };
  glance?: [string, string][];
  bestFor?: string;
  why?: ReactNode[];
  skip?: ReactNode[];
  sections: ArticleSection[];
  faq: FaqItem[];
  faqTitle?: string;
  products: string[];
  dealBox?: { productName: string; href: string };
  disclosure?: boolean;
  topics?: Topic[];
  /** Extra block before the FAQ, e.g. comments. */
  after?: ReactNode;
  /** False drops the store button under the intro; the one after the article body stays. */
  topCta?: boolean;
  /** Per-page wording for the card sub-headings. */
  labels?: { why?: string; skip?: string; bestFor?: string };
}) {
  const ctaButton = cta ? (
    <div className="my-6">
      {cta.hidePrice ? null : (
        <LivePrice url={cta.href} asin={cta.asin} percentOnly={cta.percentOnly} amountOff={cta.amountOff} className="mb-3" />
      )}
      <a href={go(cta.href)} rel="sponsored nofollow noopener" className={CTA}>
        {cta.label ?? "Check price on Amazon"}
      </a>
      {cta.note ? <p className="text-xs text-muted-foreground mt-2">{cta.note}</p> : null}
    </div>
  ) : null;
  return (
    <>
      <Header />
      <ArticleJsonLd path={path} headline={title} description={description} products={products} asin={cta?.asin} />
      <main className={PAGE}>
      <article>
        <div className={CONTAINER}>
          {disclosure ? (
            <p className={DISCLOSURE}>
              <span className="text-red-600 font-semibold">Disclosure:</span> As an Amazon Associate, Gadgets Finds earns from qualifying purchases if you buy through links on this page, at no extra cost to you.
            </p>
          ) : null}
          <p className={EYEBROW}>{eyebrow}</p>
          <h1 className={H1}>{title}</h1>
          <Byline updated={updated} sourceNote={showSourceNote ? "Specs from maker pages and retailer listings" : false} />
          <p className={LEAD}>{answer}</p>
          {topCta ? ctaButton : null}
          {image.photos?.length ? (
            <div className={`grid gap-4 ${image.photos.length > 1 ? "sm:grid-cols-2" : ""} my-6`}>
              {image.photos.map((photo) => (
                <ProductPhoto
                  key={photo.asin ?? photo.url ?? photo.alt}
                  asin={photo.asin}
                  url={photo.url}
                  fallback={image.src}
                  alt={photo.alt}
                  variant="hero"
                  tight={image.tight}
                />
              ))}
            </div>
          ) : (
            <ProductPhoto url={image.url ?? cta?.href} asin={image.asin ?? cta?.asin} fallback={image.src} alt={image.alt} variant="hero" tight={image.tight} />
          )}
          {image.caption ? <p className="text-sm text-muted-foreground -mt-2 mb-6">{image.caption}</p> : null}

          {glance || bestFor || why || skip ? (
            <section className={`${CARD} mt-8`}>
              {bestFor ? (
                <p className="mb-4">
                  <span className="inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-zinc-950">
                    {labels.bestFor ?? "Best for"}
                  </span>{" "}
                  <span className="text-foreground font-medium">{bestFor}</span>
                </p>
              ) : null}
              {glance ? (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm mb-2">
                  {glance.map(([k, v]) => (
                    <div key={k} className="flex flex-col border-b border-border pb-2">
                      <dt className="font-semibold text-foreground">{k}</dt>
                      <dd className="text-muted-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {why ? (
                <>
                  <h3 className={H3}>{labels.why ?? "Why it is on this list"}</h3>
                  {why.map((w, i) => (typeof w === "string" ? <p key={i} className={P}>{w}</p> : <div key={i}>{w}</div>))}
                </>
              ) : null}
              {skip ? (
                <>
                  <h3 className={H3}>{labels.skip ?? "Who should skip it"}</h3>
                  {skip.map((w, i) => (typeof w === "string" ? <p key={i} className={P}>{w}</p> : <div key={i}>{w}</div>))}
                </>
              ) : null}
            </section>
          ) : null}

          {sections.map((section) => (
            <section key={section.heading} id={section.id} className="site-scroll">
              <h2 className={H2}>{section.heading}</h2>
              {section.body?.map((b, i) => (typeof b === "string" ? <p key={i} className={P}>{b}</p> : <div key={i} className={P}>{b}</div>))}
              {section.bullets ? (
                <ul className={UL}>
                  {section.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {section.sub?.map((s) => (
                <div key={s.heading}>
                  <h3 className={H3}>{s.heading}</h3>
                  {s.body.map((b, i) => (typeof b === "string" ? <p key={i} className={P}>{b}</p> : <div key={i} className={P}>{b}</div>))}
                </div>
              ))}
            </section>
          ))}

          {ctaButton}
          {after}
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
