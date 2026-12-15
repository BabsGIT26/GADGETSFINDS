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
    why: "Real LiDAR mapping and a mop pad at a budget price.",
    specs: [
      ["Navigation", "LiDAR, saves multiple floor maps"],
      ["Suction (Roborock)", "8,000Pa"],
      ["Mop", "Yes, damp pad, 3 water levels"],
      ["Dock", "Charging only, no self-empty"],
    ],
    body: [
      "If you're going to spend under $300, this is the one I'd choose first. The deciding feature is the LiDAR. Roborock's page calls it PreciSense LiDAR navigation, and in practice that means a map, straight cleaning rows, room schedules and no-go zones in the app. Cheaper robots without it bump around and miss strips of floor.",
      "Roborock rates the suction at 8,000Pa and says both brushes are anti-tangle, with the side brush at 0% hair tangling in its own testing. Treat that as a marketing claim. The part I find more interesting is the combined dustbin and water tank: you empty and refill in one trip, which is convenient and also means the two jobs share a small module.",
      "The mop is a drag pad. It wipes dust and light marks. It won't scrub dried-on spills the way a spinning mop on a pricier station does. The robot weighs 7.28 pounds and stands 3.89 inches tall, so check your furniture clearance. The listing I link is sold by Roborock and shipped by Amazon.",
    ],
    skip: "emptying a bin every day or two will annoy you. There's no self-empty dock, so look at the eufy C10.",
    image: IMG,
  },
  {
    id: "eufy-c10",
    name: "eufy C10 with self-empty station",
    label: "Best self-empty",
    url: amz("B0GD1XTMFN"),
    why: "A dock that empties the robot, at a price that doesn't break $300.",
    specs: [
      ["Navigation", "Point laser and multi-infrared"],
      ["Suction (eufy)", "4,000Pa"],
      ["Dock", "Self-empty, 3L bag, about 60 days per bag"],
      ["Height", "2.85 in"],
    ],
    body: [
      "Pet hair is what pushes people to this one. The robot empties itself into a 3-liter bag in the station, and eufy says a bag lasts about 60 days. It's 2.85 inches tall, low enough for many beds and sofas, and it has an extending side brush for corners.",
      "I'd be careful about the word \"laser\". eufy's own page lists point laser and multi-infrared navigation, which is how it spots obstacles, and I wouldn't assume it behaves like the Roborock's spinning LiDAR for mapping. Check the app features on the listing if room-by-room cleaning matters to you.",
      "It vacuums and doesn't mop. And you'll be buying dust bags eventually, which is the usual price of a self-empty dock.",
    ],
    skip: "you want mopping too, or you'd rather not keep buying bags. The Q7 L5 mops and typically costs less.",
    image: IMG,
  },
  {
    id: "lefant-m210-pro",
    name: "Lefant M210 Pro",
    label: "Best under $100",
    url: amz("B0CYL7273B"),
    why: "Cheapest robot on the page, and the slimmest at 2.99 inches.",
    specs: [
      ["Navigation", "Infrared sensors, no map"],
      ["Runtime (Lefant)", "Up to 120 minutes"],
      ["Size", "11 in wide, 2.99 in tall"],
      ["Dock", "Charging only"],
    ],
    body: [
      "A small robot for a studio or a bedroom with hard floors. Lefant dropped the roller brush and uses a wide suction opening, so hair goes into the bin instead of wrapping around a brush. There are six cleaning modes, three suction levels, a schedule in the app and Alexa or Google Assistant control. It connects on 2.4GHz Wi-Fi only.",
      "No map, no room-by-room cleaning, no mop. It covers a big home unevenly. For daily upkeep of one small space, that trade is fine and the price is why you'd buy it.",
    ],
    cons: [
      "Thick carpet is a weak spot for a brushless suction port",
      "Lefant doesn't publish suction in Pa",
    ],
    skip: "you've got several rooms or thick rugs. A mapping robot like the Q7 L5 does a far better job for a modest step up.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Robot vacuums"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most homes the best robot vacuum under $300 is the Roborock Q7 L5: LiDAR mapping, 8,000Pa suction and a mop pad. The eufy C10 is the one to buy if you want a dock that empties the bin, and the Lefant M210 Pro suits a small space on a budget under $100."
      intro={[
        "At this price you pick two of three: a map, a mop, a self-empty dock. Nothing here gets all three. So each pick leads with the thing it does best, and I've tried to be blunt about what you give up. All three are new listings, not renewed units.",
      ]}
      hero={{ src: IMG, alt: "Budget robot vacuums under $300" }}
      tableTitle="Three budget robot vacuums, side by side"
      tableColumns={["Navigation", "Dock"]}
      products={products}
      labels={{
        quick: "Short answer",
        why: "What to know",
        skip: "Why I'd skip it",
        verdict: "What I'd do",
        method: "Notes on my sources",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          These come from the makers' product pages (Roborock, eufy and Lefant) and what owners write, compared with one another. No lab or floor tests from me. See{" "}
          <a href="/how-we-research" className={link}>how we research</a> for more.
        </p>
      }
      extra={[
        {
          id: "older-models",
          heading: "Whatever happened to the eufy G30 and Roomba 600?",
          body: [
            "Older guides still recommend the eufy RoboVac G30 and the iRobot Roomba 600 series. Neither has LiDAR. When I looked, I couldn't find a current new listing for the G30 on Amazon, and the Roomba 600 series was mostly renewed units. For similar money, the Q7 L5 maps and mops.",
          ],
        },
        {
          id: "mid-range",
          heading: "Past $300",
          body: [
            <>
              Docks that empty the bin and wash the mop pads are in the{" "}
              <Link href="/best-mid-range-robot-vacuums-2026" className={link}>
                mid-range robot vacuums guide
              </Link>
              , which starts with the Roborock Qrevo S Pro.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Which chore do you want gone?",
        intro: "Decide that first, then match the feature.",
        points: [
          { title: "Navigation", body: "A LiDAR robot maps the home and lets you block off rooms. Without it, the robot wanders. That's fine for one or two small rooms and a poor idea for a whole house." },
          { title: "Self-empty dock", body: "Good with pets or a busy household. Otherwise you'll empty a small bin every day or two. Docks need replacement bags." },
          { title: "Mopping", body: "At this price it's a damp drag pad. It keeps dust down on hard floors and won't lift dried spills." },
          { title: "Height", body: "Measure the gap under your sofa and bed before buying. The Q7 L5 is 3.89 inches, the C10 is 2.85 and the Lefant is 2.99." },
          { title: "Wi-Fi", body: "Several budget robots only join 2.4GHz networks. If your router is set to 5GHz only, you'll need to change that for setup." },
        ],
      }}
      verdict={[
        "Buy the Roborock Q7 L5. It's the smartest purchase here for most homes.",
        "Pay the little extra for the eufy C10 if emptying a bin is the thing you hate, and take the Lefant if you live in a small place and want a cheap daily sweeper. Want a dock that also washes the mop? That's the mid-range guide, and it costs more.",
      ]}
      faqTitle="Before you buy a cheap robot vacuum"
      faq={[
        { q: "Is a cheap robot vacuum worth it?", a: "For daily upkeep, yes. It keeps hair and dust in check between proper cleans. It won't replace a normal vacuum on stairs or deep rugs." },
        { q: "Do I need LiDAR?", a: "For more than a room or two, I'd say yes. It lets the robot map the home and skip areas you block off." },
        { q: "Which one is best for pet hair?", a: "The eufy C10, since the self-empty dock copes with a bin that fills fast. The Q7 L5 is the alternative if you prefer anti-tangle brushes and mopping." },
        { q: "Can a robot under $300 mop?", a: "The Roborock Q7 L5 can, with a damp pad. That's enough for light work on hard floors, nothing more." },
      ]}
      topics={["home", "deals"]}
      dealBox={{ productName: "Robot Vacuums Under $300", href: `https://www.amazon.com/s?k=robot+vacuum+under+300&tag=${TAG}` }}
    />
  );
}
