import Link from "next/link";
import { isSaleSeason } from "@/lib/sale-season";

export type Topic = "home" | "mobile" | "computing" | "gaming" | "deals" | "audio" | "travel";

function guides(): { href: string; title: string; topics: Topic[] }[] {
  return [
  { href: "/cyber-monday-deals", title: "Holiday Tech Deals 2026", topics: ["deals", "computing", "gaming", "home"] },
  { href: "/best-budget-robot-vacuums-under-300", title: "Best robot vacuums under $300", topics: ["home", "deals"] },
  { href: "/best-mid-range-robot-vacuums-2026", title: "Best mid-range robot vacuums", topics: ["home", "deals"] },
  { href: "/roborock-vs-roomba-2026", title: "Roborock vs Roomba: which to buy", topics: ["home"] },
  { href: "/black-friday-robot-vacuums", title: isSaleSeason() ? "Black Friday robot vacuum deals" : "Robot vacuum deals worth buying", topics: ["home", "deals"] },
  { href: "/best-cheap-tablets-under-150", title: "Best cheap tablets under $150", topics: ["mobile", "deals"] },
  { href: "/best-laptops-under-500", title: "Best laptops under $500", topics: ["computing", "deals"] },
  { href: "/best-wireless-headphones-under-100", title: "Best wireless headphones under $100", topics: ["audio", "deals"] },
  { href: "/best-budget-gaming-mouse-and-keyboard", title: "Best budget gaming mouse and keyboard", topics: ["gaming", "deals"] },
  { href: "/best-phones-2026", title: "Best phones of 2026", topics: ["mobile"] },
  { href: "/iphone-18-pro-max", title: "iPhone 18 Pro Max 512GB guide", topics: ["mobile"] },
  { href: "/best-foldable-phones-2026", title: "Best foldable phones of 2026", topics: ["mobile"] },
  { href: "/best-smartwatches-under-350", title: "Best smartwatches under $350", topics: ["mobile", "audio"] },
  { href: "/black-friday-smartwatches", title: isSaleSeason() ? "Black Friday smartwatch deals" : "Smartwatch deals worth buying", topics: ["mobile", "deals"] },
  { href: "/best-portable-chargers-for-travel", title: "Best portable chargers for travel", topics: ["mobile", "travel"] },
  { href: "/best-mini-gadgets-under-30", title: "Best tech gadgets under $30", topics: ["travel", "deals", "computing"] },
  { href: "/best-noise-cancelling-headphones-2026", title: "Best noise-cancelling headphones", topics: ["audio", "travel"] },
  { href: "/best-podcast-microphones-2026", title: "Best podcast microphones", topics: ["audio"] },
  { href: "/macbook-neo-13-article", title: "MacBook Neo 13-inch guide", topics: ["computing"] },
  { href: "/macbook-neo-vs-air-m5", title: "MacBook Neo vs Air M5", topics: ["computing"] },
  { href: "/macbook-pro-16-proled-m5-max", title: "MacBook Pro 16 M5 Max (PROLED XDR)", topics: ["computing"] },
  { href: "/macbook-air-13-m5-midnight", title: "MacBook Air 13 Midnight", topics: ["computing"] },
  { href: "/macbook-pro-16-m5-pro", title: "MacBook Pro 16 M5 Pro", topics: ["computing"] },
  { href: "/macbook-pro-16-proled-xdr-m5-pro", title: "MacBook Pro 16 M5 Pro (PROLED XDR)", topics: ["computing"] },
  { href: "/surface-laptop-13", title: "Surface Laptop 13.8", topics: ["computing"] },
  { href: "/sensibo-sky", title: "Sensibo Sky AC controller", topics: ["home"] },
  { href: "/flashforge-creator-5", title: "Flashforge Creator 5 3D printer", topics: ["computing", "home"] },
  { href: "/samsung-odyssey-g93sc", title: "Samsung Odyssey G93SC 49-inch monitor", topics: ["computing", "gaming"] },
  { href: "/msi-aegis-r2", title: "MSI Aegis R2 gaming desktop", topics: ["computing", "gaming"] },
  { href: "/hisense-75-u6-pro", title: "Hisense 75-inch U6 Pro Mini-LED TV", topics: ["gaming", "home"] },
  { href: "/samsung-galaxy-s26-ultra", title: "Samsung Galaxy S26 Ultra review", topics: ["mobile"] },
  { href: "/best-macbooks-2026", title: "Best MacBooks of 2026", topics: ["computing"] },
  { href: "/best-laptops-developers-2026", title: "Best laptops for programming", topics: ["computing"] },
  { href: "/best-graphics-cards-2026", title: "Best graphics cards of 2026", topics: ["computing", "gaming"] },
  { href: "/samsung-9100-pro-2tb-article", title: "Samsung 9100 PRO 2TB SSD", topics: ["computing", "gaming"] },
  { href: "/samsung-990-pro-vs-9100-pro", title: "Samsung 990 PRO vs 9100 PRO", topics: ["computing", "gaming"] },
  { href: "/samsung-990-pro-4tb-article", title: "Samsung 990 PRO 4TB SSD", topics: ["computing", "gaming"] },
  { href: "/black-friday-gaming-pc", title: isSaleSeason() ? "Black Friday gaming PC parts" : "Gaming PC parts worth buying", topics: ["computing", "gaming", "deals"] },
  { href: "/best-gaming-consoles-2026", title: "Best gaming consoles of 2026", topics: ["gaming"] },
  { href: "/best-ps5-accessories-2026", title: "Best PS5 accessories", topics: ["gaming", "audio"] },
  { href: "/best-mesh-wifi-systems-2026", title: "Best mesh Wi-Fi systems", topics: ["home", "computing"] },
  { href: "/starlink-mini-kit", title: "Starlink Mini kit", topics: ["home", "travel"] },
  { href: "/best-amazon-deals-this-week", title: "Best Amazon tech deals this week", topics: ["deals"] },
  ];
}

/** Up to six related guides: same topic first, then the rest in list order. */
export default function RelatedGuides({ current, limit = 6, topics }: { current: string; limit?: number; topics?: Topic[] }) {
  const list = guides();
  const found = list.find((guide) => guide.href === current);
  const self = found ?? (topics ? { href: current, title: "", topics } : undefined);
  const others = list.filter((guide) => guide.href !== current);
  const shared = (guide: (typeof list)[number]) =>
    self ? guide.topics.filter((topic) => self.topics.includes(topic)).length : 0;
  const ranked = [...others].sort((a, b) => shared(b) - shared(a)).slice(0, limit);
  return (
    <nav className="mt-12 mb-4" aria-label="Related guides">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Related buying guides</h2>
      <ul className="grid gap-2 sm:grid-cols-2 text-muted-foreground">
        {ranked.map((guide) => (
          <li key={guide.href}>
            <Link href={guide.href} className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
              {guide.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
