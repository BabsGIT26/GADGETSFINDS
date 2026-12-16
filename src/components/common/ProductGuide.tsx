import Link from "next/link";
import Header from "@/components/common/Header";
import Footer from "@/app/homepage/components/Footer";
import AliExpressDealBox from "@/components/common/AliExpressDealBox";
import { ProductPhoto } from "@/components/common/AmazonMedia";
import { ALIEXPRESS_DISCLOSURE, ali } from "@/lib/aliexpress";
import { EYEBROW, H1 } from "@/lib/layout";
import GuideFaq, { ShortAnswer, type FaqItem } from "@/components/common/GuideFaq";
import Byline from "@/components/common/Byline";

export type ProductGuideData = {
  /** Catalog ID: the AliExpress link comes from ali(asin) and the saved photo from the same ID. */
  asin: string;
  fallback: string;
  category: string;
  name: string;
  intro: string;
  short: string;
  whoFor: string;
  goodFit: string[];
  skipIf: string[];
  details: string[];
  specs: [string, string][];
  specsNote: string;
  strengths: [string, string][];
  drawbacks: [string, string][];
  alternatives: { href: string; name: string; text: string }[];
  tips: string[];
  faq: FaqItem[];
  sources: { label: string; url: string }[];
  back?: { href: string; label: string };
  updated?: string;
  /** Per-page wording for the section headings, so the guides do not all share one template. */
  headings?: { whoFor?: string; goodFit?: string; skipIf?: string; specs?: string; details?: string; strengths?: string; drawbacks?: string; alternatives?: string; tips?: string };
};

const h2 = "text-2xl md:text-3xl font-bold text-foreground mt-12 mb-4";
const p = "text-foreground/80 leading-relaxed mb-4";

/** Shared layout for single-product guides. No prices are shown; the store link comes from the central AliExpress data file. */
export default function ProductGuide({ data }: { data: ProductGuideData }) {
  const back = data.back ?? { href: "/mini-gadgets", label: "Mini Gadgets" };
  const hd = data.headings ?? {};
  return (
    <>
      <Header />
      <article className="min-h-screen bg-background site-pad-top">
        <div className="container mx-auto px-4 pb-10 max-w-3xl">
          <p className="text-xs text-muted-foreground mb-2 leading-relaxed">
            <span className="text-red-600 font-semibold">Disclosure:</span> {ALIEXPRESS_DISCLOSURE}
          </p>

          <p className={EYEBROW}>{data.category}</p>
          <h1 className={H1}>{data.name}</h1>
          <Byline updated={data.updated ?? "December 2026"} />
          <p className="text-muted-foreground mb-6 leading-relaxed">{data.intro}</p>

          <div className="mb-10 flex justify-center">
            <ProductPhoto asin={data.asin} fallback={data.fallback} alt={data.name} />
          </div>

          <ShortAnswer>{data.short}</ShortAnswer>

          <h2 className={h2}>{hd.whoFor ?? "Who it is for"}</h2>
          <p className={p}>{data.whoFor}</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground mb-2">{hd.goodFit ?? "A good fit if you"}</h3>
              <ul className="list-disc pl-5 text-foreground/80 space-y-1">
                {data.goodFit.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground mb-2">{hd.skipIf ?? "Skip it if you"}</h3>
              <ul className="list-disc pl-5 text-foreground/80 space-y-1">
                {data.skipIf.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>

          <h2 className={h2}>{hd.specs ?? "Key specs"}</h2>
          <div className="overflow-x-auto rounded-xl border border-border mb-3">
            <table className="w-full text-sm">
              <tbody>
                {data.specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-border last:border-0">
                    <th scope="row" className="text-left font-semibold text-foreground p-3 align-top w-1/3">{k}</th>
                    <td className="text-foreground/80 p-3">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mb-4">{data.specsNote}</p>

          <h2 className={h2}>{hd.details ?? "What to know before you buy"}</h2>
          {data.details.map((t) => <p key={t.slice(0, 40)} className={p}>{t}</p>)}

          <h2 className={h2}>{hd.strengths ?? "Strengths"}</h2>
          <ul className="space-y-3 mb-4">
            {data.strengths.map(([t, d]) => (
              <li key={t} className="text-foreground/80 leading-relaxed"><strong className="text-foreground">{t}.</strong> {d}</li>
            ))}
          </ul>

          <h2 className={h2}>{hd.drawbacks ?? "Drawbacks"}</h2>
          <ul className="space-y-3 mb-4">
            {data.drawbacks.map(([t, d]) => (
              <li key={t} className="text-foreground/80 leading-relaxed"><strong className="text-foreground">{t}.</strong> {d}</li>
            ))}
          </ul>

          <h2 className={h2}>{hd.alternatives ?? "Alternatives on Gadgets Finds"}</h2>
          <ul className="space-y-3 mb-4">
            {data.alternatives.map((a) => (
              <li key={a.href} className="text-foreground/80 leading-relaxed">
                <Link href={a.href} className="font-semibold text-primary hover:underline">{a.name}</Link>: {a.text}
              </li>
            ))}
          </ul>

          <h2 className={h2}>{hd.tips ?? "Tips before and after you buy"}</h2>
          <ul className="list-disc pl-5 text-foreground/80 space-y-2 mb-10">
            {data.tips.map((t) => <li key={t} className="leading-relaxed">{t}</li>)}
          </ul>

          <AliExpressDealBox productName={data.name} href={ali(data.asin)} />

          <GuideFaq items={data.faq} />

          <section className="mt-10 text-sm text-muted-foreground">
            <h2 className="text-base font-semibold text-foreground mb-2">Sources</h2>
            <p className="mb-2">The note under the spec table says where each figure comes from. We have not run lab tests on this product; see <Link href="/how-we-research" className="underline">how we research</Link>.</p>
            {data.sources.length > 0 ? (
              <ul className="list-disc pl-5 space-y-1">
                {data.sources.map((s) => (
                  <li key={s.url}><a href={s.url} rel="noopener" target="_blank" className="underline">{s.label}</a></li>
                ))}
              </ul>
            ) : null}
          </section>

          <div className="flex justify-end mt-8 mb-2">
            <Link href={back.href} className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-medium text-xs rounded transition-colors">
              ← Back to {back.label}
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
