import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/app/homepage/components/Footer";
import RelatedGuides from "@/components/common/RelatedGuides";
import Byline from "@/components/common/Byline";
import GuideFaq, { ProductListJsonLd } from "@/components/common/GuideFaq";
import { ProductPhoto } from "@/components/common/AmazonMedia";
import { illustrationPath } from "@/lib/illustrations";
import { CONTAINER, DISCLOSURE, EYEBROW, H2, P, PAGE } from "@/lib/layout";
import { pageMetadata } from "@/lib/seo";
import { ALIEXPRESS_BUTTON, ALIEXPRESS_DISCLOSURE, ali } from "@/lib/aliexpress";

export const revalidate = 3600;

const PATH = "/tech-gift-guide";
const SEO_TITLE = "Tech Gift Guide 2026: 12 Picks and Who Each Suits";
const TITLE = "Tech Gift Guide 2026: 12 Picks and Who Each One Suits";
const DESCRIPTION =
  "Twelve tech gifts for 2026, each with who it suits, who should skip it, and the guide that compares it with alternatives. The store link opens the seller's listing.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "deals",
  cardTitle: "Tech Gift Guide 2026",
});

type Pick = {
  asin: string;
  name: string;
  category: string;
  art: "gadget" | "deals" | "smart-home" | "vacuum" | "tablet" | "laptop";
  why: string;
  skip: string;
  guide?: { href: string; label: string };
};

const PICKS: Pick[] = [
  {
    asin: "AE-EDIFIER-WH950NB",
    name: "Edifier WH950NB headphones",
    category: "Audio",
    art: "gadget",
    why: "Over-ear noise cancelling for a commuter or flyer. Trusted Reviews calls it an impressive all-rounder with a smooth sound, effective noise cancelling and excellent call quality, and Edifier rates the battery at 55 hours, or 34 with noise cancelling on.",
    skip: "It has no AAC, so an iPhone user only gets SBC. Anyone who wants earbuds for running should look elsewhere.",
    guide: { href: "/best-noise-cancelling-headphones-2026", label: "Best noise-cancelling headphones" },
  },
  {
    asin: "AE-EDIFIER-W830NB",
    name: "Edifier W830NB headphones",
    category: "Audio",
    art: "gadget",
    why: "The battery pick. Edifier claims 94 hours with noise cancelling off and 54 with it on, and it supports AAC and LDAC, so it suits iPhone and Android users alike.",
    skip: "Trusted Reviews finds the tuning lean and bright, and there is no carry case in the box.",
    guide: { href: "/best-noise-cancelling-headphones-2026", label: "Best noise-cancelling headphones" },
  },
  {
    asin: "AE-QCY-H3",
    name: "QCY H3 headphones",
    category: "Audio",
    art: "gadget",
    why: "A budget over-ear pair with noise cancelling. ZDNET found the sound rich and balanced for the money, and QCY rates playback at over 60 hours with noise cancelling off.",
    skip: "I have not seen an independent test of its noise cancelling, so don't buy it expecting flagship quiet.",
    guide: { href: "/best-wireless-headphones-under-100", label: "Best wireless headphones under $100" },
  },
  {
    asin: "AE-SOUNDPEATS-AIR5-PRO",
    name: "SoundPEATS Air5 Pro earbuds",
    category: "Audio",
    art: "gadget",
    why: "Compact noise-cancelling earbuds. Tom's Guide praises an expansive sound and lists 7.5 hours from the buds and 37 with the case, plus LDAC and aptX on compatible Android phones.",
    skip: "There is no wear detection, and multipoint has to be switched on in the app.",
    guide: { href: "/best-wireless-headphones-under-100", label: "Best wireless headphones under $100" },
  },
  {
    asin: "AE-REDMI-PAD-2",
    name: "Redmi Pad 2",
    category: "Tablets",
    art: "tablet",
    why: "An 11-inch Android tablet with a 90Hz screen and a 9,000mAh battery. Tech Advisor's battery test ran about 10 hours, and there is a microSD slot.",
    skip: "Charging is slow at 18W, and the base model has only 4GB of RAM.",
    guide: { href: "/best-cheap-tablets-under-150", label: "Best budget Android tablets" },
  },
  {
    asin: "AE-BIGME-B6",
    name: "Bigme B6 e-reader",
    category: "Reading",
    art: "tablet",
    why: "A pocket-size 6-inch reader that runs Android with Google Play, so the Kindle app and other reading apps can be installed. TechRadar found text sharp.",
    skip: "Battery life is far shorter than a Kindle's. TechRadar got roughly five to ten hours depending on what it displayed.",
    guide: { href: "/best-e-readers-2026", label: "Best e-readers" },
  },
  {
    asin: "AE-AMAZFIT-TREX-3",
    name: "Amazfit T-Rex 3",
    category: "Wearables",
    art: "gadget",
    why: "A rugged outdoor watch with dual-band GPS and maps. Amazfit rates the battery at 27 days, and Wareable found GPS tracks close to a much pricier Garmin.",
    skip: "Charging takes about 3 hours, and it is not the watch for someone who wants lots of apps.",
    guide: { href: "/best-smartwatches-under-350", label: "Best smartwatches" },
  },
  {
    asin: "AE-REALME-POWERBANK-20000",
    name: "realme TechLife 45W 20,000mAh power bank",
    category: "Travel",
    art: "gadget",
    why: "A travel power bank with a built-in USB-C cable, 45W output and three outputs, according to FoneArena's launch report. It also has a display for the remaining battery.",
    skip: "At 359g it is a bag item, not a pocket item.",
    guide: { href: "/best-portable-chargers-for-travel", label: "Best portable chargers for travel" },
  },
  {
    asin: "AE-BASEUS-45W-GAN",
    name: "Baseus 45W GaN charger",
    category: "Phone accessories",
    art: "gadget",
    why: "A small 45W USB-C charger for a phone, tablet or thin laptop, sold by Baseus's own store.",
    skip: "Check the number of ports and the plug type on the listing.",
    guide: { href: "/best-mini-gadgets-under-30", label: "Best mini gadgets" },
  },
  {
    asin: "AE-UGREEN-UNO-6IN1-HUB",
    name: "UGREEN Uno 6-in-1 USB-C hub",
    category: "Laptop accessories",
    art: "gadget",
    why: "Adds 4K HDMI, fast USB ports and pass-through charging to a laptop. 9to5Toys lists two 10 Gbps USB-C ports and two 10 Gbps USB-A ports.",
    skip: "It has a robot-style LED face that not everyone will like, and it has no Ethernet.",
    guide: { href: "/best-mini-gadgets-under-30", label: "Best mini gadgets" },
  },
  {
    asin: "AE-UGREEN-BT-TRACKER-IOS",
    name: "UGREEN Smart Finder tracker",
    category: "Tracking",
    art: "gadget",
    why: "A small tracker for keys or a bag that works with Apple Find My. It uses a replaceable CR2032 battery rated for about two years.",
    skip: "It is for Apple devices only, and it has no ultra-wideband for directional finding.",
    guide: { href: "/apple-airtag", label: "AirTag alternative guide" },
  },
  {
    asin: "AE-KEYCHRON-M6",
    name: "Keychron M6 wireless mouse",
    category: "Computing",
    art: "gadget",
    why: "A light right-handed mouse with a 26,000 DPI sensor and three ways to connect. PCWorld calls it hard to beat for value.",
    skip: "It is shaped for right-handers, and the polling rate tops out at 1,000Hz.",
    guide: { href: "/best-budget-gaming-mouse-and-keyboard", label: "Best budget mouse and keyboard" },
  },
];

export default async function Page() {
  return (
    <>
      <Header />
      <main className={PAGE}>
        <article>
          <div className={CONTAINER}>
            <p className={DISCLOSURE}>
              <span className="text-red-600 font-semibold">Disclosure:</span> {ALIEXPRESS_DISCLOSURE}
            </p>
            <p className={EYEBROW}>Gift guide</p>
            <h1 className="mb-4 text-[clamp(1.25rem,0.125rem+5.55vw,1.875rem)] font-bold leading-tight text-foreground md:text-5xl">{TITLE}</h1>
            <Byline updated="December 2026" sourceNote="Specs from maker pages and reviews" />
            <ProductListJsonLd name={TITLE} url={PATH} products={PICKS.map((pick) => pick.name)} />
            <p className={P}>
              Twelve gifts, because a list of fifty doesn't help anyone choose. They're arranged around the people I'd actually
              be shopping for: a commuter, someone who reads, a person who travels with a laptop,
              someone who loses their keys, and someone who lives out of a travel bag. Everything here comes from maker specs and the listings, not
              from handling the products. The price and the seller are on the listing, so check them before you pay.
            </p>
            <div className="mt-6 space-y-6">
              {PICKS.map((pick, index) => (
                <section key={pick.asin} id={`pick-${pick.asin}`} className="rounded-xl border border-border bg-card overflow-hidden md:flex">
                  <div className="md:w-56 md:shrink-0">
                    <ProductPhoto asin={pick.asin} fallback={illustrationPath(pick.art)} alt={pick.name} variant="deal" />
                  </div>
                  <div className="p-4 sm:p-5 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{index + 1}. {pick.category}</p>
                    <h2 className="mt-1 text-lg sm:text-xl font-bold text-foreground">{pick.name}</h2>
                    <p className="mt-2 text-sm sm:text-base text-foreground/80 leading-relaxed">{pick.why}</p>
                    <p className="mt-2 text-sm sm:text-base text-foreground/80 leading-relaxed"><span className="font-semibold text-foreground">Pass if:</span> {pick.skip}</p>
                    {pick.guide ? (
                      <p className="mt-2 text-sm">
                        <a href={pick.guide.href} className="underline decoration-amber-500/80 underline-offset-4">{pick.guide.label}</a>
                      </p>
                    ) : null}
                    {ali(pick.asin) ? (
                      <a
                        href={ali(pick.asin)}
                        target="_blank"
                        rel="sponsored nofollow noopener"
                        aria-label={`Check the price of ${pick.name} on AliExpress`}
                        className="mt-3 inline-flex items-center justify-center px-4 py-2 rounded-full bg-amber-400 text-zinc-950 text-sm font-extrabold hover:bg-amber-300"
                      >
                        {ALIEXPRESS_BUTTON}
                      </a>
                    ) : null}
                  </div>
                </section>
              ))}
            </div>
            <h2 className={H2}>Reading a holiday deal without getting fooled</h2>
            <p className={P}>
              A big percentage off means nothing if the starting price was never real. Plenty of listings show a list price the
              product barely sells at. I ask one question: would I buy this at today's price if there were no sale tag at all?
              If yes, fine. If the answer depends on the discount, wait.
            </p>
            <p className={P}>
              Matching the gift to the person matters more than the deal. Over-ear headphones suit a commuter, earbuds suit
              someone who walks or lifts. A tracker is a poor present for someone who doesn't lose things. An e-reader suits a regular
              reader, and a USB-C hub suits a laptop owner who runs out of ports.
            </p>
            <p className={P}>
              Before you pay, check the version, the colour, whether it's new or renewed, and who the seller is. Two listings
              with the same name can be different models. If it's a gift, confirm the return window too.
            </p>
            <h2 className={H2}>Why the list is short</h2>
            <p className={P}>
              Earlier versions of this page were a long grid with one line per product. They were easy to scroll and no help for
              deciding. Twelve picks I can explain properly seemed better, and each one links to a fuller guide where one exists.
            </p>
            <GuideFaq
              title="Gift guide FAQ"
              items={[
                { q: "Is everything here discounted?", a: "No. These are gift ideas, not a deals list. Any saving is on the seller's listing, so check it there." },
                { q: "How did you choose them?", a: "I tried to cover common gift situations, then read the maker specs and the listings. I haven't lab-tested any of them. The How we research page explains the process." },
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
