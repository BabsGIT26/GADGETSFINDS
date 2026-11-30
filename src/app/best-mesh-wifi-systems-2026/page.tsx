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
    why: "The simplest gigabit mesh for most homes, and the one shoppers are actually buying.",
    specs: [
      ["Wi-Fi", "Wi-Fi 6, dual-band, 160 MHz"],
      ["Coverage (eero, 3-pack)", "Up to 4,500 sq ft, 75+ devices"],
      ["Internet plans (eero)", "Up to 1 Gbps"],
      ["Ports", "Two 1 GbE ports per unit"],
    ],
    body: [
      "For most households this is the mesh to start with. eero 6+ is a dual-band Wi-Fi 6 system that eero says supports gigabit internet plans, covers up to 4,500 square feet in this 3-pack, and handles 75 or more devices. The eero app walks you through setup, and the units work with earlier eero hardware if you are expanding a network you already have. Each unit also includes a Zigbee smart-home hub.",
      "When we checked Amazon's Home Wi-Fi & Networking best-seller list on November 30, 2026, eero systems filled most of the top slots, and this 3-pack was among the leading kits. That is sales rank, not a lab test, but it is a useful sign of what people are buying for holiday home upgrades. The listing we link is sold by Amazon.com.",
    ],
    skip: "you already pay for a multi-gig internet plan, or you want Wi-Fi 7 and 2.5 GbE ports. Look at the Deco BE23 or eero Pro 7 instead.",
    image: IMG,
  },
  {
    id: "deco-be23",
    name: "TP-Link Deco BE23 (3-pack)",
    label: "Best Wi-Fi 7 value",
    url: amz("B0DQP4DNNJ"),
    why: "A three-pack of Wi-Fi 7 mesh with 2.5 GbE ports, without a flagship price.",
    specs: [
      ["Wi-Fi", "Wi-Fi 7, dual-band BE3600"],
      ["Coverage (TP-Link, 3-pack)", "Up to 6,500 sq ft"],
      ["Ports", "Two 2.5 GbE ports per unit"],
      ["Extras", "MLO, AI roaming, HomeShield basic"],
    ],
    body: [
      "The Deco BE23 is the affordable way to move a home to Wi-Fi 7. Each unit is a dual-band BE3600 node with two 2.5 GbE ports that can be used for a faster wall connection or a wired backhaul. TP-Link quotes coverage up to 6,500 square feet for the 3-pack and lists Multi-Link Operation, 160 MHz channels on the 5 GHz band, and a basic HomeShield plan (a paid Pro plan is extra).",
      "Tom's Guide named the Deco BE23 its best budget mesh system in its November 24, 2026 roundup, pointing to strong speed for the price and a compact design. It is still dual-band: there is no 6 GHz radio, so it will not use that third band the way a tri-band Wi-Fi 7 system such as eero Pro 7 can. If your internet plan is already above a gigabit, or you want wired backhaul on 2.5 GbE without spending flagship money, this is the kit to open first.",
    ],
    skip: "you want the simplest app and an Amazon-managed network, or you need a 6 GHz band and 5 GbE ports. The eero 6+ is easier; the eero Pro 7 is the faster tri-band option.",
    image: IMG,
  },
  {
    id: "eero-pro-7",
    name: "Amazon eero Pro 7 (3-pack)",
    label: "Best for multi-gig plans",
    url: amz("B0C6R9P664"),
    why: "Tri-band Wi-Fi 7 with 5 GbE ports, for homes that already have a fast internet plan.",
    specs: [
      ["Wi-Fi", "Wi-Fi 7, tri-band"],
      ["Coverage (eero, 3-pack)", "Up to 6,000 sq ft"],
      ["Internet plans (eero)", "Up to 5 Gbps"],
      ["Ports", "Two 5 GbE auto-sensing ports per unit"],
    ],
    body: [
      "eero Pro 7 is the kit to buy when the home already has a multi-gig plan and Wi-Fi 7 phones, laptops, or a fast NAS. eero says the tri-band 3-pack supports plans up to 5 Gbps and covers up to 6,000 square feet. Each unit has two auto-sensing 5 GbE ports, and eero backs these Wi-Fi 7 routers with a three-year warranty.",
      "The listing linked here is the hardware 3-pack, sold by Amazon.com. Other Amazon listings bundle an auto-renewing eero Plus subscription; the routers work without that plan, so check the title before you check out. eero Plus is optional paid software (security and related extras), not a requirement for basic mesh Wi-Fi.",
    ],
    skip: "your internet plan is 1 Gbps or slower and you do not have Wi-Fi 7 devices yet. The eero 6+ or Deco BE23 will usually be enough, and cheaper.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Home Wi-Fi"
      title={TITLE}
      updated="November 30, 2026"
      description={DESCRIPTION}
      answer="The best mesh Wi-Fi system for most homes in 2026 is the Amazon eero 6+ 3-pack: easy setup, gigabit-class Wi-Fi 6, and the kit people are actually buying. Choose the TP-Link Deco BE23 if you want affordable Wi-Fi 7 and 2.5 GbE ports, and the eero Pro 7 if you already pay for a multi-gig internet plan."
      intro={[
        "A mesh system uses two or more units so the signal does not die in a far bedroom, a basement, or a backyard office. That is a different job from a portable satellite terminal, and it is also not a 6G product: consumer 6G home routers are not for sale in 2026. These picks are current Wi-Fi 6 and Wi-Fi 7 kits you can set up on the connection you already have.",
      ]}
      hero={{ src: IMG, alt: "Mesh Wi-Fi systems for the home" }}
      tableTitle="Mesh Wi-Fi systems compared"
      tableColumns={["Wi-Fi", "Ports"]}
      products={products}
      extra={[
        {
          id: "wifi-6-vs-wifi-7",
          heading: "Do you need Wi-Fi 7, or is Wi-Fi 6 enough?",
          body: [
            "Wi-Fi 6 is enough for a typical gigabit cable or fiber plan, 4K streaming, and a normal mix of phones and laptops. Wi-Fi 7 starts to matter when your plan is faster than 1 Gbps, you want 2.5 or 5 GbE wall ports, or you already own Wi-Fi 7 clients that can use Multi-Link Operation. A new mesh will not make a slow internet plan faster than the speed you pay your ISP for.",
            "Coverage numbers on the box are manufacturer estimates. Walls, floors, and the place you put the first unit matter more than the headline square footage. Put the primary node near the modem, then spread the others so each one still hears the last.",
          ],
        },
        {
          id: "related-guides",
          heading: "Home internet vs travel internet",
          body: [
            <>
              If you need Wi-Fi that travels — an RV, a cabin, or backup when the home connection fails — see our{" "}
              <Link href="/starlink-mini-kit" className={link}>
                Starlink Mini kit
              </Link>{" "}
              guide. That is a portable satellite terminal with a built-in Wi-Fi router, not a whole-home mesh. For the status of future cellular networks, see our{" "}
              <Link href="/tech-trends-2026/6g-networks-begin-global-rollout" className={link}>
                6G networks explainer
              </Link>
              , which also points back here for today’s home Wi-Fi. Current phones that support Wi-Fi 7 are in our{" "}
              <Link href="/best-phones-2026" className={link}>
                2026 phone guide
              </Link>
              .
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "How to choose a mesh Wi-Fi system",
        intro: "Match the kit to your internet plan and the size of the home, not to the newest logo on the box.",
        points: [
          { title: "Internet plan first", body: "If you pay for about 1 Gbps or less, a gigabit Wi-Fi 6 mesh such as eero 6+ is usually enough. Multi-gig plans benefit from 2.5 or 5 GbE ports and Wi-Fi 7." },
          { title: "Wired backhaul", body: "If you can run Ethernet between nodes, the mesh is more stable. The Deco BE23 and eero Pro 7 have faster wired ports than the eero 6+." },
          { title: "App and ecosystem", body: "eero is the simpler Amazon-managed option and works with earlier eero units. TP-Link Deco is more configurable and often cheaper for Wi-Fi 7." },
          { title: "Subscriptions", body: "Basic mesh Wi-Fi should work without a paid add-on. Skip listings that auto-enroll you in eero Plus or TP-Link HomeShield Pro unless you want that software." },
        ],
      }}
      verdict={[
        "Buy the Amazon eero 6+ 3-pack unless you have a reason not to. Move up to the TP-Link Deco BE23 for affordable Wi-Fi 7 and 2.5 GbE ports, and to the eero Pro 7 only if you already have a multi-gig plan and Wi-Fi 7 devices.",
      ]}
      faqTitle="Mesh Wi-Fi questions"
      faq={[
        { q: "What is the best mesh Wi-Fi system in 2026?", a: "The Amazon eero 6+ 3-pack for most homes. It is a simple gigabit Wi-Fi 6 mesh and a consistent Amazon best seller. Choose the TP-Link Deco BE23 if you want Wi-Fi 7 and 2.5 GbE ports for less than a flagship kit, or the eero Pro 7 if your internet plan is already multi-gig." },
        { q: "Is a mesh Wi-Fi system better than a single router?", a: "In a large home, a multi-story house, or a place with dead rooms, yes. Several nodes hand devices off more cleanly than one router plus a cheap extender. A small apartment can still be fine with a single good router." },
        { q: "Do I need Wi-Fi 7 in 2026?", a: "Only if your internet plan is faster than about 1 Gbps or you already have Wi-Fi 7 devices you want to use at full speed. For a typical gigabit plan, Wi-Fi 6 is enough." },
        { q: "Is eero or TP-Link Deco better?", a: "eero is easier to set up and manage, especially if you already use Amazon devices. Deco is often the better value when you want Wi-Fi 7 and faster Ethernet ports. Compare the live prices on the exact 3-packs above." },
        { q: "Will a mesh system work with Starlink or 5G home internet?", a: "Often yes, if you can put the mesh in router or access-point mode behind the modem or terminal. The Starlink Mini is a travel terminal, not a replacement for a whole-home mesh." },
      ]}
      topics={["home", "computing"]}
      dealBox={{ productName: "Mesh Wi-Fi Systems", href: `https://www.amazon.com/s?k=mesh+wifi+system&tag=${TAG}` }}
    />
  );
}
