import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-budget-robot-vacuums-under-300";
const SEO_TITLE = "Best Cheap Robot Vacuums Under $300 (2026)";
const TITLE = "Best Robot Vacuums Under $300 in 2026: Budget Picks";
const DESCRIPTION =
  "The best cheap robot vacuums under $300 in 2026: Roborock Q7 L5 with LiDAR, eufy C10 with a self-empty dock, and the Lefant M210 Pro. Check today's price.";
const IMG = illustrationPath("vacuum");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "vacuum" });
}

const products: RoundupProduct[] = [
  {
    id: "roborock-q7-l5",
    name: "Roborock Q7 L5",
    label: "Best overall",
    url: amz("B0F3337BV7"),
    why: "LiDAR mapping, strong suction and a mop for well under $300.",
    specs: [
      ["Navigation", "LiDAR, saves multiple floor maps"],
      ["Suction (Roborock)", "8,000Pa"],
      ["Mop", "Yes, 270ml water tank, removable pad"],
      ["Dock", "Charging only, no self-empty"],
    ],
    body: [
      "This is the robot most people under $300 should buy. LiDAR means it maps the home, cleans in straight rows instead of bouncing around, and lets you set no-go zones and room schedules in the Roborock app. Roborock rates it at 8,000Pa, and both brushes are designed to resist hair wrap.",
      "The mop is a simple drag pad with three water levels. It wipes up dust and light marks on hard floors; it does not scrub dried spills like the spinning mops on pricier stations. The listing is sold by Roborock and shipped by Amazon.",
    ],
    skip: "you do not want to empty a bin every day or two. There is no self-empty dock, so look at the eufy C10.",
    image: IMG,
  },
  {
    id: "eufy-c10",
    name: "eufy C10 with self-empty station",
    label: "Best self-empty",
    url: amz("B0GD1XTMFN"),
    why: "A self-emptying dock and LiDAR mapping, still under $300.",
    specs: [
      ["Navigation", "Laser (LiDAR) mapping"],
      ["Suction (eufy)", "4,000Pa"],
      ["Dock", "Self-empty, 3L bag, about 60 days per bag"],
      ["Height", "2.85 in"],
    ],
    body: [
      "Pick the C10 if pet hair or a busy household fills a robot bin fast. The robot empties itself into a 3-liter bag in the station, and eufy says one bag lasts about 60 days. LiDAR mapping, schedules and room cleaning work from the eufy app.",
      "At 2.85 inches tall it fits under more beds and sofas than most docked robots, and an extending side brush reaches into corners. It vacuums only: there is no mop.",
    ],
    skip: "you want the floor mopped too, or you would rather not buy replacement dust bags. The Roborock Q7 L5 mops and costs less.",
    image: IMG,
  },
  {
    id: "lefant-m210-pro",
    name: "Lefant M210 Pro",
    label: "Best under $100",
    url: amz("B0CYL7273B"),
    why: "The cheapest robot here worth buying, and the slimmest.",
    specs: [
      ["Navigation", "Infrared sensors, no map"],
      ["Runtime (Lefant)", "Up to 120 minutes"],
      ["Size", "11 in wide, 2.99 in tall"],
      ["Dock", "Charging only"],
    ],
    body: [
      "A small, quiet robot for a studio, a bedroom or a small apartment with hard floors. It has no roller brush, just a wide suction opening, so hair does not wrap around anything. You get six cleaning modes, three suction levels, schedules in the Lefant app and Alexa or Google Assistant control.",
      "Without LiDAR it cannot draw a map or clean room by room, and it covers a big home less evenly than the Roborock. For daily upkeep in a small space, that matters less than the price.",
    ],
    skip: "you have several rooms or thick carpet. A mapping robot like the Q7 L5 covers a larger home far better for a little more money.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Robot vacuums"
      title={TITLE}
      updated="November 2026"
      description={DESCRIPTION}
      answer="The best robot vacuum under $300 for most homes is the Roborock Q7 L5: LiDAR mapping, 8,000Pa of suction and a mop. Choose the eufy C10 if you want a dock that empties the bin for you, and the Lefant M210 Pro if your space is small and your budget is under $100."
      intro={[
        "Under $300 you are choosing between three things: a map, a mop and a self-empty dock. Very few robots in this price range do all three well, so the picks below each lead with the one that matters most. Every pick is a new listing on Amazon; we do not include renewed units here.",
      ]}
      hero={{ src: IMG, alt: "Budget robot vacuums under $300" }}
      tableTitle="Budget robot vacuums compared"
      tableColumns={["Navigation", "Dock"]}
      products={products}
      extra={[
        {
          id: "older-models",
          heading: "What about the eufy G30 and Roomba 600?",
          body: [
            "Older guides still recommend the eufy RoboVac G30 and the iRobot Roomba 600 series. Neither has LiDAR, and we could not find a current new listing for the G30 on Amazon. The Roomba 600 series is mostly sold renewed now. For the same money, the Roborock Q7 L5 maps the home and mops.",
          ],
        },
        {
          id: "mid-range",
          heading: "If you can spend more than $300",
          body: [
            <>
              Mid-range docked robots that empty their bins and wash their mops live in our{" "}
              <Link href="/best-mid-range-robot-vacuums-2026" className={link}>
                mid-range robot vacuums guide
              </Link>
              , led by the Roborock Qrevo S Pro. For bigger sale discounts on those docks, see our{" "}
              <Link href="/black-friday-robot-vacuums" className={link}>
                robot vacuum deals
              </Link>
              .
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "How to choose a cheap robot vacuum",
        intro: "Decide which chore you want to stop doing, then match it to the feature.",
        points: [
          { title: "Navigation", body: "LiDAR robots map the home, clean in rows and let you block off rooms. Robots without it wander and miss spots; they are fine for one or two small rooms." },
          { title: "Self-empty dock", body: "Worth it with pets or a busy home. Without one you empty a small bin every day or two. Docks need replacement bags." },
          { title: "Mopping", body: "Budget robots drag a damp pad. It keeps dust down on hard floors but will not scrub dried spills. Spinning mops cost more." },
          { title: "Height", body: "Measure under your sofa and bed. Robots under about 3 inches tall reach the dust that collects there." },
          { title: "Wi-Fi", body: "All three picks need 2.4GHz Wi-Fi for the app. Most routers broadcast it, but check if yours is set to 5GHz only." },
        ],
      }}
      verdict={[
        "Buy the Roborock Q7 L5 unless you have a reason not to. Spend more on the eufy C10 only for the self-empty dock, and save with the Lefant M210 Pro if you live in a small space. If you want a dock that washes mops as well as emptying the bin, see our mid-range robot vacuums guide. For sale prices on those docks, see our robot vacuum deals page.",
      ]}
      faqTitle="Budget robot vacuum questions"
      faq={[
        { q: "What is the best cheap robot vacuum?", a: "The Roborock Q7 L5 for most homes under $300. It has LiDAR mapping, 8,000Pa of suction and a mop pad. If you want a self-empty dock in this budget, look at the eufy C10." },
        { q: "What is the best robot vacuum under $300?", a: "The Roborock Q7 L5 for most homes. It has LiDAR mapping, 8,000Pa of suction and a mop." },
        { q: "Is a cheap robot vacuum worth it?", a: "Yes, for daily upkeep. A budget robot keeps dust and hair under control between deep cleans. It will not replace an upright vacuum on stairs or thick rugs." },
        { q: "Do I need LiDAR on a robot vacuum?", a: "For more than one or two rooms, yes. LiDAR lets the robot map the home, clean efficiently and skip areas you block off." },
        { q: "Which budget robot vacuum is best for pet hair?", a: "The eufy C10, because the self-empty dock handles a bin that fills fast. The Roborock Q7 L5 also has anti-tangle brushes if you do not need a dock." },
        { q: "Can a robot vacuum under $300 mop?", a: "Some can. The Roborock Q7 L5 vacuums and mops at the same time with a damp pad, which is fine for light cleaning on hard floors." },
      ]}
      topics={["home", "deals"]}
      dealBox={{ productName: "Robot Vacuums Under $300", href: `https://www.amazon.com/s?k=robot+vacuum+under+300&tag=${TAG}` }}
    />
  );
}
