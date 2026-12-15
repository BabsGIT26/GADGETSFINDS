import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-mesh-wifi-systems-2026";
const SEO_TITLE = "Best Mesh Wi-Fi Systems (2026)";
const TITLE = "Best Mesh Wi-Fi Systems in 2026: eero and Deco Compared";
const DESCRIPTION =
  "The best mesh Wi-Fi systems in 2026: Amazon eero 6+ for most homes, TP-Link Deco BE23 for affordable Wi-Fi 7, and eero Pro 7 for multi-gig plans. Check today's price.";
const IMG = illustrationPath("smart-home");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "smart-home" });
}

const products: RoundupProduct[] = [
  {
    id: "eero-6-plus",
    name: "Amazon eero 6+ (3-pack)",
    label: "Best overall",
    url: amz("B08ZK2BHP2"),
    why: "The no-fuss gigabit mesh, until your internet plan outgrows it.",
    specs: [
      ["Wi-Fi", "Wi-Fi 6, dual-band, 160 MHz"],
      ["Coverage (eero, 3-pack)", "Up to 4,500 sq ft"],
      ["Internet plans (eero)", "Up to 1 Gbps"],
      ["Ports", "Router has two 1 GbE ports"],
    ],
    body: [
      "Most homes don't have a Wi-Fi problem that needs a Wi-Fi 7 fix. They have a router at one end of the house and a dead zone at the other. For that, eero 6+ is the one I'd start with. Per eero's own page it's built for plans up to 1 Gbps, a router plus two extenders cover up to 4,500 square feet, and the company lists 250 or more supported devices. That's well above the 75+ older copy quoted for this kit, so treat the number as a ceiling rather than a promise.",
      "A detail that's easy to miss: eero says its 6+ extenders have no Ethernet ports and can't connect to a modem, while the router has two 1 GbE ports. So look at what your particular 3-pack contains before you plan any wired backhaul. The app does setup in a few minutes, and these units can join an existing eero network if you're expanding one.",
      "When I looked on Nov 30, 2026, the listing I link was sold by Amazon.com.",
    ],
    skip: "you pay for a multi-gig plan or want 2.5 GbE ports. Deco BE23 or eero Pro 7 is the better fit.",
    image: IMG,
  },
  {
    id: "deco-be23",
    name: "TP-Link Deco BE23 (3-pack)",
    label: "Best Wi-Fi 7 value",
    url: amz("B0DQP4DNNJ"),
    why: "Wi-Fi 7 and 2.5 GbE ports without paying flagship money.",
    specs: [
      ["Wi-Fi", "Wi-Fi 7, dual-band BE3600"],
      ["Coverage (TP-Link, 3-pack)", "Up to 6,500 sq ft"],
      ["Ports", "Two 2.5 GbE ports per unit"],
      ["Extras", "MLO, AI roaming, HomeShield basic"],
    ],
    body: [
      "This is the cheap door into Wi-Fi 7. TP-Link's page lists each node as BE3600: 2882 Mbps on 5 GHz plus 688 Mbps on 2.4 GHz, two 2.5 GbE ports, Multi-Link Operation and 6,500 square feet for the 3-pack. It's dual-band, so there's no 6 GHz radio. That's the thing that separates it from a tri-band kit like eero Pro 7.",
      "Tom's Guide named it the best budget mesh system in its November 24, 2026 roundup. In their close-range test it hit 1.449 Gbps, which is a lot for the money, and their reviewer liked that any unit can act as the main router. Their number is a single-room test, though, and real homes have walls.",
      "My own concern is the app side. HomeShield has a free basic tier and a paid tier, and the setup will nudge you toward the paid one. You can ignore it. If your plan is faster than a gigabit and you want a wired backhaul on 2.5 GbE, this is the kit I'd open first.",
    ],
    buy: "People with a 1 to 2 Gbps plan or a few Wi-Fi 7 devices who want to spend less than eero Pro 7 costs.",
    skip: "you want the simplest app and nothing else to think about, or you need a 6 GHz band and 5 GbE. The eero options are easier, and the Pro 7 is faster.",
    image: IMG,
  },
  {
    id: "eero-pro-7",
    name: "Amazon eero Pro 7 (3-pack)",
    label: "Best for multi-gig plans",
    url: amz("B0C6R9P664"),
    why: "Tri-band Wi-Fi 7 with 5 GbE, built for fast fiber plans.",
    specs: [
      ["Wi-Fi", "Wi-Fi 7, tri-band"],
      ["Coverage (eero, 3-pack)", "Up to 6,000 sq ft"],
      ["Internet plans (eero)", "Up to 5 Gbps"],
      ["Ports", "Two 5 GbE auto-sensing ports per unit"],
    ],
    body: [
      "The Pro 7 is for a narrow case: you pay for a multi-gig plan, and you own Wi-Fi 7 phones or laptops that can use it. eero says each unit covers 2,000 square feet and supports 200 or more devices, with wireless speeds up to 3.9 Gbps and a three-year warranty. Each one also acts as a Thread, Zigbee and Matter hub for Alexa.",
      "Tom's Guide gave it its simplicity award and measured the units at 7.1 x 5.8 x 2.6 inches, so they're easy to place on a shelf. Their praise is mostly about setup and automatic updates, not raw speed. That fits what I'd expect from eero.",
      "On the listing: the one I link is the hardware 3-pack. Some other listings bundle an auto-renewing eero Plus subscription. The routers work without it, so read the title before you pay.",
    ],
    skip: "your plan is 1 Gbps or less and you don't own Wi-Fi 7 devices yet. The eero 6+ or the Deco will do the same job for less.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Home Wi-Fi"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="The Amazon eero 6+ 3-pack is the best mesh Wi-Fi system for most homes in 2026: easy setup and gigabit-class Wi-Fi 6. If you want affordable Wi-Fi 7 and 2.5 GbE ports, take the TP-Link Deco BE23. Only buy the eero Pro 7 if your internet plan is already multi-gig."
      intro={[
        "A mesh system is just several units that share one network, so the far bedroom, the basement and the backyard office all get a decent signal. It won't speed up your plan. It also isn't a travel product, and consumer 6G routers don't exist yet in 2026. What follows are three Wi-Fi 6 and Wi-Fi 7 kits that work on the internet you already pay for.",
      ]}
      hero={{ src: IMG, alt: "Mesh Wi-Fi systems for the home" }}
      tableTitle="Mesh Wi-Fi systems compared"
      tableColumns={["Wi-Fi", "Ports"]}
      products={products}
      labels={{
        quick: "Short answer",
        why: "How it stacks up",
        buy: "Who it's really for",
        skip: "Where it falls short",
        verdict: "Where I land",
        method: "Sources",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          Specs here come from eero's and TP-Link's own product pages, and the one performance figure I quote is from Tom's Guide's mesh roundup. Everything else is spec-sheet material. How I work: {" "}
          <a href="/how-we-research" className={link}>how we research</a>.
        </p>
      }
      extra={[
        {
          id: "wifi-6-vs-wifi-7",
          heading: "Wi-Fi 6 or Wi-Fi 7?",
          body: [
            "A typical gigabit cable or fiber plan, 4K streaming and a normal pile of phones and laptops are all fine on Wi-Fi 6. Wi-Fi 7 starts to pay off when your plan is faster than 1 Gbps, when you want 2.5 or 5 GbE wall ports, or when your own devices support Multi-Link Operation. A new mesh can't make a slow plan faster than what your ISP delivers.",
            "Coverage numbers on the box are the maker's estimates. In practice, walls and floors matter more than the square footage figure, and so does where you put the first unit. Keep the main node near the modem and space the others so each one can still hear the last.",
          ],
        },
        {
          id: "related-guides",
          heading: "If you need internet away from home",
          body: [
            <>
              Wi-Fi that travels, like an RV, a cabin or backup when home internet goes down, is a different job. My{" "}
              <Link href="/starlink-mini-kit" className={link}>
                Starlink Mini kit
              </Link>{" "}
              guide covers a portable satellite terminal with a built-in router. It isn't a whole-home mesh. For where future cellular networks stand, there's the{" "}
              <Link href="/tech-trends-2026/6g-networks-begin-global-rollout" className={link}>
                6G networks explainer
              </Link>
              , and phones that support Wi-Fi 7 are in the{" "}
              <Link href="/best-phones-2026" className={link}>
                2026 phone guide
              </Link>
              .
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Choosing by your plan and your house",
        intro: "Don't shop by logo. Start with what you pay your ISP and how big the house is.",
        points: [
          { title: "Your internet speed", body: "Around 1 Gbps or less: a gigabit Wi-Fi 6 mesh like eero 6+ is enough. Faster than that: look at 2.5 or 5 GbE ports and Wi-Fi 7." },
          { title: "Cables between nodes", body: "If you can run Ethernet between units, do it. The mesh gets steadier. The Deco BE23 and eero Pro 7 have faster wired ports than the eero 6+." },
          { title: "App", body: "eero is the simpler of the two. TP-Link's Deco app offers more settings and often a lower price for Wi-Fi 7." },
          { title: "Subscriptions", body: "Basic mesh shouldn't require one. I'd skip listings that sign you up for eero Plus or HomeShield Pro unless you want those extras." },
        ],
      }}
      verdict={[
        "Get the eero 6+ unless something in this article talked you out of it. It's the calm, boring choice, and boring is what you want from a router.",
        "Step up to the Deco BE23 when you want Wi-Fi 7 and 2.5 GbE ports on a budget. Spend on the eero Pro 7 only if a multi-gig plan is already coming into the house.",
      ]}
      faqTitle="Mesh Wi-Fi, answered"
      faq={[
        { q: "Mesh or one good router?", a: "Mesh wins in big homes, multi-story homes and anywhere with dead rooms. Nodes hand devices over more cleanly than a router with a cheap extender. A small apartment is usually fine with one router." },
        { q: "Do I need Wi-Fi 7 in 2026?", a: "Mostly no. It matters if your plan is faster than about 1 Gbps or you already own Wi-Fi 7 devices you want to run at full speed." },
        { q: "eero or Deco?", a: "eero for the easiest setup, Deco for Wi-Fi 7 value. Check live prices on the exact 3-packs above, since the gap changes." },
        { q: "Does mesh work with Starlink or 5G home internet?", a: "Often, as long as you can put the mesh in router or access-point mode behind the terminal or modem. The Starlink Mini is a travel terminal and not a replacement for a mesh." },
      ]}
      topics={["home", "computing"]}
      dealBox={{ productName: "Mesh Wi-Fi Systems", href: `https://www.amazon.com/s?k=mesh+wifi+system&tag=${TAG}` }}
    />
  );
}
