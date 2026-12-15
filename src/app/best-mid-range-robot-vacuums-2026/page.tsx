import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-mid-range-robot-vacuums-2026";
const SEO_TITLE = "Best Mid-Range Robot Vacuums (2026)";
const TITLE = "Best Mid-Range Robot Vacuums in 2026 ($300 to $600)";
const DESCRIPTION =
  "The best mid-range robot vacuums in 2026: Roborock Qrevo S Pro, Qrevo 2 Pro, and eufy C28. These are the docked mopping robots above our under-$300 guide. Check today's price.";
const IMG = illustrationPath("vacuum");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "vacuum" });
}

const products: RoundupProduct[] = [
  {
    id: "qrevo-s-pro",
    name: "Roborock Qrevo S Pro",
    label: "Best overall",
    url: amz("B0GGRSMXKN"),
    why: "Great at mopping with a proper washing dock. Weaker on pet hair.",
    specs: [
      ["Navigation", "LiDAR, Reactive structured-light avoidance"],
      ["Suction (Roborock)", "18,500Pa"],
      ["Mop", "Two spinning pads that lift on carpet"],
      ["Dock", "Self-empty, refill, 167°F mop wash and dry"],
    ],
    body: [
      "Roborock's S Pro is the robot I'd look at first in this band, mostly because of its mopping. Per Roborock, it has 18,500Pa of suction, LiDAR mapping and two spinning pads that lift over carpet, and the dock empties dust into a sealed bag, refills water, and washes and dries the pads at 167°F. Don't mix it up with the older Qrevo S, which has weaker suction.",
      "The independent numbers I trust most come from Vacuum Wars, who bought one and ran their standard tests. They found strong mopping: pads that lift 10 mm over carpet, a stain score of 149 against a category average of 108, and a dried-on coffee stain score far above average. That's the reason this is on top.",
      "The same review is where my caution comes from. Its single rubber brush collected only 43% of pet hair, tangled 62% of seven-inch hair, and avoided just five of 24 obstacles. That's three real weaknesses for a house with shedding pets, thin cables or socks on the floor. Also, the dustbin only holds 330 mL.",
    ],
    cons: [
      "43% pet-hair pickup in Vacuum Wars' test",
      "Obstacle avoidance missed most of their test items",
    ],
    skip: "shedding pets and carpet are your main problem, or you want to stay under $300. Look at the eufy C28, or the budget guide led by the Roborock Q7 L5.",
    image: IMG,
  },
  {
    id: "qrevo-2-pro",
    name: "Roborock Qrevo 2 Pro",
    label: "Best edge mopping",
    url: amz("B0GXF7ZQPY"),
    why: "Adds the FlexiArm edge mop and a bigger dock to the S Pro idea.",
    specs: [
      ["Navigation", "LiDAR, Reactive obstacle avoidance"],
      ["Suction (Roborock)", "20,000Pa"],
      ["Mop", "Spinning pads plus FlexiArm edge mop"],
      ["Dock", "Self-empty, refill, mop wash and dry"],
    ],
    body: [
      "Think of this as the S Pro with its weak spots addressed on paper. Roborock's US page lists 20,000Pa, a dual zero-tangle brush system, a reversible side brush for corners, structured-light obstacle sensors, and auto mop removal so pads come off for high-pile carpet. The FlexiArm mop extends around walls and furniture legs.",
      "Size is the trade. The robot is 3.80 inches tall, and the robot and dock together measure 15.83 by 19.45 by 17.72 inches according to Roborock. Net weight of everything is 27.1 pounds. Tape that out on your floor before ordering. This link is the black 2026 listing; white is a separate listing. It joins 2.4GHz Wi-Fi only.",
      <>
        I haven't seen independent pet-hair numbers for it that I'd quote, so the improved brush system is a manufacturer claim for now. If you're comparing it with iRobot, my{" "}
        <Link href="/roborock-vs-roomba-2026" className={link}>
          Roborock vs Roomba comparison
        </Link>{" "}
        goes through docks and mopping.
      </>,
    ],
    skip: "the S Pro already covers what you need, or you prefer a roller mop to spinning pads. The eufy C28 below is the roller option.",
    image: IMG,
  },
  {
    id: "eufy-c28",
    name: "eufy C28",
    label: "Best for pet hair",
    url: amz("B0FWK41WF2"),
    why: "Roller mop, compact dock, and a brush designed to not tangle.",
    specs: [
      ["Navigation", "eufy iPath 2.0"],
      ["Suction (eufy)", "15,000Pa"],
      ["Mop", "HydroJet roller mop, lifts 10.8 mm on short carpet"],
      ["Dock", "Self-empty 3L bag, mop wash and warm-air dry, refill"],
    ],
    body: [
      "The C28 is eufy's answer to the Roborock docks. Per eufy, it has 15,000Pa, a HydroJet roller mop that's washed continuously with fresh water, a DuoSpiral brush meant to keep hair from wrapping, and a 3-liter dust bag good for up to 75 days. The clean and dirty water tanks are 2.2L each.",
      "How To Geek's reviewer liked the dock's compact footprint, called navigation and mapping decent, and managed to make a 3L bag last up to two months in a home without pets. They also point out that it lacks the extending mop arm that premium models have. That's the thing to weigh against the Qrevo 2 Pro.",
      "I'd treat eufy's tangle claims as a claim, not a result. If the S Pro's pet-hair scores bother you, the C28 is where I'd shop first. This link is the black 2026 listing, and a white version is sold separately.",
    ],
    skip: "you like Roborock's app and spinning pads, or you want a cheaper self-empty robot with no mopping. The eufy C10 in the under-$300 guide is simpler.",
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
      answer="The Roborock Qrevo S Pro is the best mid-range robot vacuum for most homes in 2026: a LiDAR mopping robot with a dock that empties the bin and hot-washes the pads. The Qrevo 2 Pro adds an edge-mopping arm, and the eufy C28 is the one to look at if pet hair on carpet is your main problem."
      intro={[
        "By mid-range I mean docked robots that sit above the budget guide and below the flagships, a band the title puts at $300 to $600. They empty their own bins and wash their own mops. That's the big difference from the cheaper machines. Prices drift a lot, so go by the live figure on each listing.",
      ]}
      hero={{ src: IMG, alt: "Mid-range robot vacuums with self-cleaning docks" }}
      tableTitle="Mid-range robot vacuums compared"
      tableColumns={["Navigation", "Dock"]}
      products={products}
      labels={{
        quick: "Quick answer",
        why: "What stands out",
        skip: "Skip it if",
        verdict: "Which to buy",
        method: "Sources I leaned on",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          I read each maker's spec page, then looked for independent test data. Vacuum Wars is where the S Pro numbers come from, and How To Geek is the source for the C28. Nothing is from my own floor. For the general approach, see{" "}
          <a href="/how-we-research" className={link}>how we research</a>.
        </p>
      }
      extra={[
        {
          id: "budget-vs-flagship",
          heading: "Cheaper and pricier",
          body: [
            <>
              Under $300? Start with the{" "}
              <Link href="/best-budget-robot-vacuums-under-300" className={link}>
                cheap robot vacuums under $300
              </Link>{" "}
              guide. The Roborock Q7 L5 maps and mops with a drag pad, and the eufy C10 adds a self-empty dock without mopping. Neither one washes its pads in a station.
            </>,
            <>
              Comparing Roborock and iRobot directly? Read{" "}
              <Link href="/roborock-vs-roomba-2026" className={link}>
                Roborock vs Roomba in 2026
              </Link>
              , which uses the Qrevo S Pro as its Roborock example. The{" "}
              <Link href="/roborock-qrevo-edge-3-pro" className={link}>
                Roborock Qrevo Edge 3 Pro
              </Link>{" "}
              and{" "}
              <Link href="/roborock-saros-z70-article" className={link}>
                Saros Z70
              </Link>{" "}
              are flagships that sit above this page.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "What a docked robot should do for you",
        intro: "The dock is the reason to spend past the budget tier, so decide which chores it should take over.",
        points: [
          { title: "Spinning pads or a roller", body: "Spinning pads, as on both Roborocks, scrub dried spots and lift on carpet. A roller mop like the C28's stays in constant contact with fresh water. Pick the style you'd trust on your floors." },
          { title: "Pet hair", body: "Self-emptying helps, but suction numbers on the box say little about hair pickup. Read independent tests where you can. The S Pro's 43% result is the best example of that gap." },
          { title: "Dock footprint", body: "Wash-and-dry stations are big. Measure the corner. You'll still empty dirty water and replace bags." },
          { title: "Wi-Fi", body: "Expect 2.4GHz-only setup. A router set to 5GHz only won't pair." },
        ],
      }}
      verdict={[
        "I'd buy the Qrevo S Pro for a home that's mostly hard floors and light shedding. It mops better than most robots at this level.",
        "Go to the Qrevo 2 Pro if edges and corners matter and you have the space for the dock. Choose the C28 if your carpet is full of pet hair. And if you're not sure you need a washing dock at all, the budget guide is the cheaper experiment.",
      ]}
      faqTitle="Mid-range robot vacuum FAQ"
      faq={[
        { q: "What does mid-range get me over a cheap robot?", a: "A dock that empties the bin, washes and dries the mops and refills water. Under $300 you mostly get one of those, not all." },
        { q: "Is the Qrevo S Pro good for pet hair?", a: "It's the weak point. Vacuum Wars measured 43% pet-hair pickup and more long-hair wrap than average. With shedding pets and carpet, compare it to the eufy C28." },
        { q: "Is the Qrevo 2 Pro worth the premium?", a: "If you want the edge mop and the higher rated suction, yes. If the live prices are close, take the 2 Pro. If the S Pro is much cheaper, it already covers the core job." },
        { q: "Do I need a flagship?", a: "Not for most homes. These three already vacuum, mop, empty and wash pads. Flagships add obstacle avoidance and arms. Buy them only if you know you need those." },
      ]}
      topics={["home", "deals"]}
      dealBox={{ productName: "Mid-Range Robot Vacuums", href: `https://www.amazon.com/s?k=robot+vacuum+and+mop+self+empty&tag=${TAG}` }}
    />
  );
}
