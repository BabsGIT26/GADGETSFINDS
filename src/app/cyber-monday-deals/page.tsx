import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/app/homepage/components/Footer";
import RelatedGuides from "@/components/common/RelatedGuides";
import Byline from "@/components/common/Byline";
import GuideFaq, { ProductListJsonLd } from "@/components/common/GuideFaq";
import { LivePrice, PriceDisclaimer, ProductPhoto } from "@/components/common/AmazonMedia";
import { illustrationPath } from "@/lib/illustrations";
import { CONTAINER, DISCLOSURE, EYEBROW, H2, P, PAGE } from "@/lib/layout";
import { pageMetadata } from "@/lib/seo";
import { amazonUrl } from "./deals";

export const revalidate = 3600;

const PATH = "/cyber-monday-deals";
const SEO_TITLE = "Tech Gift Guide 2026: 12 Picks and Who Each Suits";
const TITLE = "Tech Gift Guide 2026: 12 Picks and Who Each One Suits";
const DESCRIPTION =
  "Twelve tech gifts for 2026, each with who it suits, who should skip it, and the guide that compares it with alternatives. Live prices come from the listing.";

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
    asin: "B0F7Z4QZTT",
    name: "Fire TV Stick 4K Plus",
    category: "TV & streaming",
    art: "deals",
    why: "The simplest upgrade for a 4K TV whose built-in apps have become slow or stopped getting updates. Wi-Fi 6 helps where the router is in another room.",
    skip: "Skip it if the TV is 1080p (a cheaper HD stick does the same job) or already runs a streaming platform the person likes.",
  },
  {
    asin: "B09B8V1LZ3",
    name: "Echo Dot (5th gen)",
    category: "Smart home",
    art: "smart-home",
    why: "A low-risk first smart speaker for timers, weather, alarms and background music in a bedroom or kitchen.",
    skip: "Skip it for someone who wants room-filling music, or who would rather not have a voice assistant listening for a wake word.",
  },
  {
    asin: "B0DC8ZMR1P",
    name: "Echo Show 8",
    category: "Smart home",
    art: "smart-home",
    why: "A screen makes Alexa more useful in a kitchen: recipes, video calls and a look at a doorbell or camera feed without picking up a phone.",
    skip: "Skip it if the person will not use voice control; a tablet does the screen jobs better.",
  },
  {
    asin: "B0DXM9Y8J1",
    name: "Ring Indoor Cam",
    category: "Smart home",
    art: "smart-home",
    why: "A plug-in camera for checking on a pet or an entryway. It is small and easy to set up for someone new to smart home gear.",
    skip: "Saving and reviewing recorded video generally needs a Ring plan; check the current terms. Skip it if the person does not want a subscription.",
    guide: { href: "/smart-home-security-systems-article", label: "Smart home security systems compared" },
  },
  {
    asin: "B0DHLTCYWH",
    name: "Blink Outdoor 4",
    category: "Smart home",
    art: "smart-home",
    why: "Wire-free, so it suits renters and anyone who cannot run power to the spot they want to watch.",
    skip: "Skip it if you want continuous recording; battery cameras record clips when they detect motion.",
    guide: { href: "/smart-home-security-systems-article", label: "Smart home security systems compared" },
  },
  {
    asin: "B0DZHR44J9",
    name: "Bose QuietComfort headphones",
    category: "Audio",
    art: "gadget",
    why: "Over-ear noise cancelling for a commuter or frequent flyer, where comfort over hours matters as much as sound.",
    skip: "Skip them for the gym or for someone who finds over-ear headphones too warm; earbuds suit that better.",
    guide: { href: "/best-noise-cancelling-headphones-2026", label: "Best noise-cancelling headphones" },
  },
  {
    asin: "B0FQFB8FMG",
    name: "Apple AirPods Pro 3",
    category: "Audio",
    art: "gadget",
    why: "For an iPhone owner, they pair and switch between Apple devices with the least fuss of any earbuds.",
    skip: "Skip them for an Android user; several features depend on Apple devices.",
    guide: { href: "/best-noise-cancelling-headphones-2026", label: "Best noise-cancelling headphones" },
  },
  {
    asin: "B0BTYCRJSS",
    name: "Soundcore P20i",
    category: "Audio",
    art: "gadget",
    why: "Inexpensive earbuds with a charging case, a sensible stocking filler or a spare pair for the gym bag.",
    skip: "Skip them if noise cancelling matters; they are basic earbuds.",
    guide: { href: "/best-wireless-headphones-under-100", label: "Best wireless headphones under $100" },
  },
  {
    asin: "B0GXF7ZQPY",
    name: "Roborock Qrevo 2 Pro",
    category: "Vacuums",
    art: "vacuum",
    why: "Vacuums and mops, and its dock empties the bin, washes and dries the mops. It suits a home with pets and hard floors where daily cleaning is the chore to remove.",
    skip: "Skip it for a small flat with one or two rooms; a cheaper robot without a mop station is enough.",
    guide: { href: "/best-mid-range-robot-vacuums-2026", label: "Best mid-range robot vacuums" },
  },
  {
    asin: "B0GD1XTMFN",
    name: "eufy C10",
    category: "Vacuums",
    art: "vacuum",
    why: "A self-emptying dock without mopping, for someone who wants to stop emptying a bin every day but does not need wet cleaning.",
    skip: "Skip it if mopping is the main job.",
    guide: { href: "/best-budget-robot-vacuums-under-300", label: "Best robot vacuums under $300" },
  },
  {
    asin: "B0FLB1NJPY",
    name: "Amazon Kids Tablet 8",
    category: "Tablets",
    art: "tablet",
    why: "Built for young children, with a protective bumper and a parent-controlled kids' service included for a period. A sturdier choice than handing over an adult tablet.",
    skip: "Skip it for older children who need full Google Play apps for school.",
    guide: { href: "/best-cheap-tablets-under-150", label: "Best cheap tablets under $150" },
  },
  {
    asin: "B091BGMKYS",
    name: "UGREEN Nexode 65W",
    category: "Phone accessories",
    art: "gadget",
    why: "One small charger with three ports can replace separate phone and laptop chargers in a travel bag.",
    skip: "Skip it if the laptop needs more than 65W; check the laptop's charger rating first.",
    guide: { href: "/mini-gan-charger-65w", label: "UGREEN Nexode 65W guide" },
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
              <span className="text-red-600 font-semibold">Disclosure:</span> As an Amazon Associate, Gadgets Finds earns from qualifying purchases if you buy through links on this page, at no extra cost to you.
            </p>
            <p className={EYEBROW}>Gift guide</p>
            <h1 className="mb-4 text-[clamp(1.25rem,0.125rem+5.55vw,1.875rem)] font-bold leading-tight text-foreground md:text-5xl">{TITLE}</h1>
            <Byline updated="December 8, 2026" sourceNote="Specs from maker pages and retailer listings" />
            <ProductListJsonLd name={TITLE} url={PATH} products={PICKS.map((pick) => pick.name)} />
            <p className={P}>
              Twelve gifts, chosen to cover the people most of us buy for: someone with a TV, someone starting with a smart
              home, a commuter, a family with pets, a young child and a traveller. Each pick says who it suits and who should
              skip it, and links to the guide that compares it with alternatives. Prices are read live from the listing; a
              saving appears only when the listing itself shows one.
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
                    <p className="mt-2 text-sm sm:text-base text-foreground/80 leading-relaxed"><strong className="text-foreground">Who it suits:</strong> {pick.why}</p>
                    <p className="mt-2 text-sm sm:text-base text-foreground/80 leading-relaxed"><strong className="text-foreground">Who should skip it:</strong> {pick.skip}</p>
                    {pick.guide ? (
                      <p className="mt-2 text-sm">
                        <a href={pick.guide.href} className="underline decoration-amber-500/80 underline-offset-4">{pick.guide.label}</a>
                      </p>
                    ) : null}
                    <LivePrice asin={pick.asin} compact className="mt-3" />
                    <a
                      href={amazonUrl(pick.asin)}
                      rel="sponsored nofollow noopener"
                      aria-label={`Check today's price of ${pick.name}`}
                      className="mt-3 inline-flex items-center justify-center px-4 py-2 rounded-full bg-amber-400 text-zinc-950 text-sm font-extrabold hover:bg-amber-300"
                    >
                      Check today&apos;s price
                    </a>
                  </div>
                </section>
              ))}
            </div>
            <PriceDisclaimer className="mt-3" />
            <h2 className={H2}>How to judge a holiday tech deal</h2>
            <p className={P}>
              A percent off only means something against the right starting price. Many listings show a list price that the
              product rarely sells at, so a large percentage can still leave a normal price. Open the listing, compare the
              current price with what similar models cost, and decide whether you would buy it at this price if there were no
              sale at all.
            </p>
            <p className={P}>
              Match the product to the person. Over-ear noise-cancelling headphones suit commuters and open offices, while
              earbuds suit people who walk or exercise. A streaming stick is a cheap gift for a TV that already works, and a
              smart display only makes sense for someone who will use voice control. Robot vacuums with a self-emptying dock
              suit homes with pets or little time, while a basic dockless model is enough for a small flat with hard floors.
            </p>
            <p className={P}>
              Check the details that change by version: storage size, colour, whether the listing is new or renewed, and who
              sells it. Two listings with the same name can be different models, and returns, warranty and shipping depend on
              the seller. If you are buying a gift, confirm the return window before you pay.
            </p>
            <h2 className={H2}>Why only twelve</h2>
            <p className={P}>
              Earlier versions of this page listed dozens of products with one line each. A long grid is easy to scroll and hard
              to decide from, so we cut it to the picks we can explain properly. Each one links to a fuller guide where we
              compare it with alternatives.
            </p>
            <GuideFaq
              title="Tech gift guide questions"
              items={[
                { q: "Is every product on this page on sale?", a: "No. These are gift picks. A card shows a saving only when the live listing includes one, with the time we checked." },
                { q: "How were these twelve chosen?", a: "To cover common gift situations, using maker specs and the guides linked under each pick. We did not lab-test them; see How we research." },
                { q: "Does a percent off include a coupon I have to click?", a: "No. The percent is the discount attached to the listing itself. A coupon you have to clip is separate." },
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
