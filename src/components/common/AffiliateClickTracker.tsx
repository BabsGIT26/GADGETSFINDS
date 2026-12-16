"use client";

import { useEffect } from "react";

function isAliExpressUrl(href: string) {
  return /^https:\/\/(?:[a-z0-9-]+\.)?aliexpress\.(?:com|us)\//i.test(href) || href.includes("s.click.aliexpress.com");
}

function productName(link: HTMLAnchorElement, id: string) {
  const explicit = link.getAttribute("data-product-name");
  if (explicit) return explicit.slice(0, 100);
  const text = (link.textContent || "").replace(/\s+/g, " ").trim();
  if (text && !/^(view|check)[^.]*aliexpress/i.test(text)) return text.slice(0, 100);
  return id;
}

/** One GA4 event for every outbound AliExpress product link. */
export default function AffiliateClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!isAliExpressUrl(href)) return;

      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      if (!gtag) return;

      const itemMatch = href.match(/\/item\/(\d+)|[?&]item_id=(\d+)|\/i\/(\d+)/i);
      const itemId = itemMatch?.[1] || itemMatch?.[2] || itemMatch?.[3] || "unknown";
      gtag("event", "aliexpress_click", {
        page_path: window.location.pathname,
        link_url: href,
        item_id: itemId,
        product_name: productName(link, itemId),
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
