"use client";

import { ALIEXPRESS_BUTTON, ALIEXPRESS_DISCLOSURE, isAliExpressUrl } from "@/lib/aliexpress";

type Props = {
  productName: string;
  /** AliExpress item URL from ali(). Nothing renders without one. */
  href?: string;
  compact?: boolean;
};

export default function AliExpressDealBox({ productName, href, compact }: Props) {
  if (!href || !isAliExpressUrl(href)) return null;

  if (compact) {
    return (
      <div className="my-8">
        <a
          href={href}
          target="_blank"
          rel="sponsored nofollow noopener"
          aria-label={"View " + productName + " on AliExpress. #AD."}
          className="inline-flex items-center justify-center min-w-[240px] px-8 py-4 rounded-full bg-amber-400 text-zinc-950 text-base font-extrabold hover:bg-amber-300 transition-colors"
        >
          {ALIEXPRESS_BUTTON} →
        </a>
        <p className="text-sm leading-relaxed text-black-300 mt-5">{ALIEXPRESS_DISCLOSURE}</p>
      </div>
    );
  }

  return (
    <aside className="my-12 rounded-2xl border border-amber-500/40 bg-zinc-950 text-white p-6 md:p-8 shadow-lg">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">Seller listing</p>
      <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Check {productName} on AliExpress</h2>
      <p className="text-sm text-zinc-300 mb-6 max-w-xl">
        The current price, seller and shipping details are on the AliExpress listing. We may earn a commission if you buy through this link.
      </p>
      <a
        href={href}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="inline-flex items-center justify-center w-full md:w-auto min-w-[240px] px-8 py-4 rounded-full bg-amber-400 text-zinc-950 text-base font-extrabold hover:bg-amber-300 transition-colors"
      >
        {ALIEXPRESS_BUTTON} →
      </a>
      <p className="text-[11px] leading-relaxed text-zinc-400 mt-5">{ALIEXPRESS_DISCLOSURE}</p>
    </aside>
  );
}
