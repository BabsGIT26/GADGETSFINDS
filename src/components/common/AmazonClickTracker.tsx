"use client";

import { useEffect } from "react";

const PRODUCT_NAMES: Record<string, string> = {
  B0GD1XTMFN: "eufy C10",
  B0GJ5S4V78: "ECOVACS DEEBOT T90 PRO OMNI",
  B0DWX69JVG: "Roborock Q7 M5+",
  B09H8CWFNK: "Shark AI Ultra",
  B0G5YDVR99: "ILIFE A30s",
  B0CYNVGN26: "eufy L60 (Renewed)",
  B0CYL7273B: "Lefant M210 Pro",
  B0HJBCX8VS: "Apple Watch Series 12 GPS 42mm",
  B0HJB1CGR3: "Apple Watch SE 3 GPS 40mm",
  B0HJ9RYJGL: "Apple Watch Series 12 GPS + Cellular 46mm",
  B0FRG18TLS: "Garmin Venu 4 45mm",
  B0DSC8JF59: "Garmin Instinct 3 AMOLED 45mm",
  B0DY2SWV16: "WHOOP 5.0 Peak (12-month membership)",
  B0G56N4239: "CARBINOX Edge",
};

function productName(link: HTMLAnchorElement, id: string, fallback: string) {
  const explicit = link.getAttribute("data-product-name");
  if (explicit) return explicit.slice(0, 100);
  const label = link.getAttribute("aria-label") || "";
  const fromLabel = label.match(/^View (.+) on Amazon$/i);
  if (fromLabel?.[1]) return fromLabel[1].slice(0, 100);
  if (PRODUCT_NAMES[id]) return PRODUCT_NAMES[id];
  const text = (link.textContent || "").replace(/\s+/g, " ").trim();
  if (text && !/^view on amazon$/i.test(text) && !/^check price on amazon$/i.test(text)) return text.slice(0, 100);
  return id || fallback;
}

function isAmazonUrl(href: string) {
  return href.includes("amazon.com") || href.includes("://link.amazon/") || href.includes("link.amazon/");
}

function isAliExpressUrl(href: string) {
  return /(?:^|\/\/|\.)aliexpress\./i.test(href) || href.includes("s.click.aliexpress.com");
}

export default function AmazonClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const isGo = href.includes("/api/go");
      if (!isGo && !isAmazonUrl(href) && !isAliExpressUrl(href)) return;

      let destination = href;
      if (isGo) {
        try {
          destination = new URL(href, window.location.origin).searchParams.get("url") || href;
        } catch {
          destination = href;
        }
      }

      const amazon = isAmazonUrl(destination);
      const aliexpress = isAliExpressUrl(destination);
      if (!amazon && !aliexpress) return;

      if (amazon) {
        const ping = `/api/go?ping=1&url=${encodeURIComponent(destination)}`;
        fetch(ping, { method: "GET", keepalive: true, credentials: "same-origin" }).catch(() => {});
      }

      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      if (!gtag) return;

      if (amazon) {
        const asinMatch = destination.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
        const asin = (asinMatch?.[1] || "unknown").toUpperCase();
        gtag("event", "amazon_click", {
          page_path: window.location.pathname,
          link_url: destination,
          asin,
          product_name: productName(link, asin, "amazon"),
        });
        return;
      }

      const itemMatch = destination.match(/\/item\/(\d+)|[?&]item_id=(\d+)|\/i\/(\d+)/i);
      const itemId = itemMatch?.[1] || itemMatch?.[2] || itemMatch?.[3] || "unknown";
      gtag("event", "aliexpress_click", {
        page_path: window.location.pathname,
        link_url: destination,
        item_id: itemId,
        product_name: productName(link, itemId, "aliexpress"),
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
