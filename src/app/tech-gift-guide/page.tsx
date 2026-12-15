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

const PATH = "/tech-gift-guide";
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
    why: "The cheap fix for a 4K TV whose built-in apps crawl. It has Wi-Fi 6, Dolby Vision, HDR10+ and Dolby Atmos support, and Amazon's listing now pitches cloud gaming through Xbox Game Pass as well. If the router is a room away from the TV, the Wi-Fi 6 part is the useful bit.",
    skip: "A 1080p TV gains nothing from the 4K stick, so buy a cheaper one. Anyone who is happy with their TV's own apps should get something else too.",
  },
  {
    asin: "B09B8V1LZ3",
    name: "Echo Dot (5th gen)",
    category: "Smart home",
    art: "smart-home",
    why: "My default first smart speaker: timers, weather, alarms and some background music, small enough for a nightstand. If the house already has an eero router, the listing says the Dot also stretches that network by up to 1,000 square feet.",
    skip: "It won't fill a living room with sound, and anyone who dislikes the idea of a wake-word microphone should skip it. It does have a mic-off button.",
  },
  {
    asin: "B0DC8ZMR1P",
    name: "Echo Show 8",
    category: "Smart home",
    art: "smart-home",
    why: "The kitchen version of the Dot. The 8.7-inch screen shows recipes, a calendar and camera feeds, and it has an auto-framing camera for video calls. It also acts as a smart home hub, according to the listing, so it can run lights and thermostats without another box.",
    skip: "If the person never talks to Alexa, a tablet on a stand does the screen jobs better. And it's a lot more money than the Dot for someone who just wants timers.",
  },
  {
    asin: "B0DXM9Y8J1",
    name: "Ring Indoor Cam 2K",
    category: "Smart home",
    art: "smart-home",
    why: "A plug-in camera for watching a pet or an entry hall. Specs include 2K video, 6x zoom, decent colour in low light and two-way talk. It's easy to set up for someone new to this stuff.",
    skip: "Saved video generally needs a Ring subscription, so check Ring's current terms before wrapping it. Not a good gift for someone who doesn't want a camera in the house.",
    guide: { href: "/smart-home-security-systems-article", label: "Smart home security systems compared" },
  },
  {
    asin: "B0DHLTCYWH",
    name: "Blink Outdoor 4",
    category: "Smart home",
    art: "smart-home",
    why: "Wire-free, so it works for renters or anywhere you can't run power. Blink claims up to two years from the included AA lithium batteries. Video is 1080p, with two-way talk.",
    skip: "It records clips when it sees motion, not around the clock. The Sync Module Core that ships with it has no local storage, and person detection needs an optional plan. The title also says five-camera system, so confirm what's in the box before you buy.",
    guide: { href: "/smart-home-security-systems-article", label: "Smart home security systems compared" },
  },
  {
    asin: "B0DZHR44J9",
    name: "Bose QuietComfort headphones",
    category: "Audio",
    art: "gadget",
    why: "Comfort-first over-ear noise cancelling for commuters and flyers. Bose lists up to 24 hours per charge, a 15-minute charge that adds about 2.5 hours, multipoint pairing, and a cable for when the battery dies.",
    skip: "They'll feel hot at the gym, and earbuds are better for running. This one is a limited-edition colour, so compare it with the regular colours before paying extra.",
    guide: { href: "/best-noise-cancelling-headphones-2026", label: "Best noise-cancelling headphones" },
  },
  {
    asin: "B0FQFB8FMG",
    name: "Apple AirPods Pro 3",
    category: "Audio",
    art: "gadget",
    why: "For an iPhone user these are the easy answer. Apple says noise cancelling removes up to twice as much noise as AirPods Pro 2, and the earbuds add heart rate sensing and Live Translation, which depends on Apple Intelligence.",
    skip: "Android owners lose most of what makes them special. If you only want something that sounds decent, there are far cheaper pairs, and Apple's own battery figure is up to 8 hours with noise cancelling on.",
    guide: { href: "/best-noise-cancelling-headphones-2026", label: "Best noise-cancelling headphones" },
  },
  {
    asin: "B0BTYCRJSS",
    name: "Soundcore P20i",
    category: "Audio",
    art: "gadget",
    why: "A stocking-stuffer pair for someone who loses earbuds. Anker quotes 10 hours per charge and 30 with the case. The app has 22 EQ presets and a Find My Earbuds beep for a lost bud.",
    skip: "No noise cancelling is mentioned anywhere, so a commuter will want a better pair.",
    guide: { href: "/best-wireless-headphones-under-100", label: "Best wireless headphones under $100" },
  },
  {
    asin: "B0GXF7ZQPY",
    name: "Roborock Qrevo 2 Pro",
    category: "Vacuums",
    art: "vacuum",
    why: "For a house with pets and mixed floors where cleaning is the chore everyone avoids. Roborock rates it at 20,000 Pa suction, an edge-reaching FlexiArm mop, mop lifting up to 15 mm, and a dock that empties the bin and washes and dries the mop.",
    skip: "A small flat with one or two rooms doesn't need a mop station. A cheaper robot will do. The dock also takes real floor space.",
    guide: { href: "/best-mid-range-robot-vacuums-2026", label: "Best mid-range robot vacuums" },
  },
  {
    asin: "B0GD1XTMFN",
    name: "eufy C10",
    category: "Vacuums",
    art: "vacuum",
    why: "The pick for people who just hate emptying the bin. A 3 L dust bag in the station is rated by eufy for about 60 days. It's 2.85 inches tall, uses laser navigation and has an extendable side brush for corners.",
    skip: "It vacuums but doesn't mop. The app also only supports 2.4 GHz Wi-Fi, so check the router first. Suction is rated at 4,000 Pa, which is modest.",
    guide: { href: "/best-budget-robot-vacuums-under-300", label: "Best robot vacuums under $300" },
  },
  {
    asin: "B0FLB1NJPY",
    name: "Amazon Kids Tablet 8",
    category: "Tablets",
    art: "tablet",
    why: "A better idea than handing a toddler your own tablet. In the box: a soft bumper and a year of Kids+ aimed at ages 3 to 5. It has 64 GB of storage and Amazon quotes up to 14 hours of video playback.",
    skip: "Kids+ auto-renews after the first year, so set a reminder. At that age range it's fine, but a school-age child will want a standard tablet.",
    guide: { href: "/best-cheap-tablets-under-150", label: "Best cheap tablets under $150" },
  },
  {
    asin: "B091BGMKYS",
    name: "UGREEN Nexode 65W",
    category: "Phone accessories",
    art: "gadget",
    why: "One small GaN charger with two USB-C ports and one USB-A, and a folding plug. It can replace the laptop brick and a phone charger in a travel bag. UGREEN claims a MacBook Air M3 reaches 51% in 30 minutes.",
    skip: "A laptop that wants more than 65 W will charge slowly or not at all. Check the charger that came with it. When all three ports are in use, the 65 W gets split between them.",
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
            <Byline updated="December 2026" sourceNote="Specs from maker pages and retailer listings" />
            <ProductListJsonLd name={TITLE} url={PATH} products={PICKS.map((pick) => pick.name)} />
            <p className={P}>
              Twelve gifts, because a list of fifty doesn't help anyone choose. They're arranged around the people I'd actually
              be shopping for: the person with a slow TV, a first-time smart home buyer, a commuter, a house with pets, a
              toddler, someone who lives out of a travel bag. Everything here comes from maker specs and the listings, not
              from handling the products. Prices load live, and a saving only shows up when the listing itself shows one.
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
            <h2 className={H2}>Reading a holiday deal without getting fooled</h2>
            <p className={P}>
              A big percentage off means nothing if the starting price was never real. Plenty of listings show a list price the
              product barely sells at. I ask one question: would I buy this at today's price if there were no sale tag at all?
              If yes, fine. If the answer depends on the discount, wait.
            </p>
            <p className={P}>
              Matching the gift to the person matters more than the deal. Over-ear headphones suit a commuter, earbuds suit
              someone who walks or lifts. A streaming stick is a poor present for a TV that already works. A smart display only
              pays off for a person who'll talk to it. A self-emptying robot suits a busy house with pets, and a small flat with
              hard floors is fine with something basic.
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
                { q: "Is everything here discounted?", a: "No. These are gift ideas, not a deals list. A saving shows on a card only when the live listing includes one." },
                { q: "How did you choose them?", a: "I tried to cover common gift situations, then read the maker specs and the listings. I haven't lab-tested any of them. The How we research page explains the process." },
                { q: "Does the percentage include coupons?", a: "No. It's the discount attached to the listing. Coupons you have to clip are separate." },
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
