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
    why: "A full mop-washing dock and strong hard-floor cleaning, at the heart of this price range.",
    specs: [
      ["Navigation", "LiDAR, Reactive structured-light avoidance"],
      ["Suction (Roborock)", "18,500Pa"],
      ["Mop", "Two spinning pads that lift on carpet"],
      ["Dock", "Self-empty, refill, 167°F mop wash and dry"],
    ],
    body: [
      "This is the mid-range robot most people should open first. The Qrevo S Pro is a 2026 dock combo: Roborock rates it at 18,500Pa, maps with LiDAR, and spins two mop pads that lift so they are not dragged across carpet. The station empties dust into a sealed 2.7-liter bag (Roborock says about seven to nine weeks per bag), refills the water, and hot-washes and dries the mops at 167°F. Do not confuse it with the older Qrevo S, a lower-suction model.",
      "When we checked Amazon's Robotic Vacuums best-seller list on November 30, 2026, the Qrevo S Pro was in the number-one slot. That is demand, not a lab score. Independent tests from Vacuum Wars found strong mopping — their stain and overall mop scores were well above the average of the robots in that review — but weak pet-hair pickup (43% in their carpet test) and more long-hair wrap than average. If you have shedding pets and carpet, consider the eufy C28 or compare this model carefully against the Qrevo 2 Pro.",
    ],
    skip: "you mainly need a robot for pet hair on carpet, or you want to stay under $300. See the eufy C28, or our budget guide led by the Roborock Q7 L5.",
    image: IMG,
  },
  {
    id: "qrevo-2-pro",
    name: "Roborock Qrevo 2 Pro",
    label: "Best edge mopping",
    url: amz("B0GXF7ZQPY"),
    why: "The step up from the S Pro: a side mop arm and higher rated suction, still in mid-range.",
    specs: [
      ["Navigation", "LiDAR, Reactive obstacle avoidance"],
      ["Suction (Roborock)", "20,000Pa"],
      ["Mop", "Spinning pads plus FlexiArm edge mop"],
      ["Dock", "Self-empty, refill, 149°F mop wash and dry"],
    ],
    body: [
      "The Qrevo 2 Pro is the S Pro's more expensive sibling. Roborock quotes 20,000Pa, a dual anti-tangle brush, and FlexiArm — a side mop that the listing says reaches to about 1.85 mm of the wall. The dock still empties dust, refills water, washes the pads (Roborock lists 149°F on this model), and dries them. The pads lift, and the mop can come off for a carpet-only run.",
      "The station is large: about 19.5 by 17.7 by 15.8 inches, so measure the corner first. This link is the black listing sold as the 2026 Qrevo 2 Pro; white is the same robot in a separate listing. For a closer look at the sale listings, see our Qrevo 2 Pro Black Friday page. The robot uses 2.4 GHz Wi-Fi only.",
    ],
    skip: "the S Pro already does what you need, or you wanted a roller mop instead of spinning pads. The Curv 2 Flow, on our robot vacuum deals page, is the roller option.",
    image: IMG,
  },
  {
    id: "eufy-c28",
    name: "eufy C28",
    label: "Best for pet hair",
    url: amz("B0FWK41WF2"),
    why: "A roller mop and a self-cleaning dock, sold specifically for homes with pet hair.",
    specs: [
      ["Navigation", "LiDAR, no camera"],
      ["Suction (eufy)", "15,000Pa"],
      ["Mop", "HydroJet roller mop, lifts 10.8 mm on short carpet"],
      ["Dock", "Self-empty 3L bag, mop wash and 50°C dry, refill"],
    ],
    body: [
      "The C28 is eufy's mid-range answer to the Roborock dock combos, and the listing positions it as an upgrade from the X10 Pro. eufy rates suction at 15,000Pa and uses a HydroJet roller mop that the dock washes and dries with 50°C air. The station also empties dust into a 3-liter bag (eufy says up to 75 days), collects wastewater, and refills the robot. The mop lifts 10.8 mm on short carpets. Navigation is LiDAR without a camera.",
      "eufy markets a zero-tangle brush and publishes its own hair-tangle test notes on the listing. We have not run that test, and we do not treat a manufacturer claim as a lab result. Still, if the Qrevo S Pro's independent pet-hair scores worry you, this is the mid-range dock robot to compare first. This link is the black 2026 C28 listing; a white version is sold separately. When we checked the same Amazon best-seller list on November 30, 2026, the C28 was also in the top group.",
    ],
    skip: "you prefer Roborock's app and spinning pads, or you only wanted a cheaper self-empty vacuum without mopping. The eufy C10 in our under-$300 guide is the simpler dock.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Robot vacuums"
      title={TITLE}
      updated="November 30, 2026"
      description={DESCRIPTION}
      answer="The best mid-range robot vacuum for most homes in 2026 is the Roborock Qrevo S Pro: a LiDAR mopping robot with a dock that empties the bin and hot-washes the pads. Choose the Qrevo 2 Pro if you want the side mop arm, and the eufy C28 if pet hair on carpet is the main job."
      intro={[
        "Mid-range here means docked robots that usually sell between $300 and $600: they empty their own bins and wash their mops, which the machines in our under-$300 guide generally do not. U.S. interest in “robot vacuum” rose sharply into late November 2026, and Amazon's best-seller list at the end of the month was led by models in this band, not only by budget robots. Prices move, so use the live figures on each listing.",
      ]}
      hero={{ src: IMG, alt: "Mid-range robot vacuums with self-cleaning docks" }}
      tableTitle="Mid-range robot vacuums compared"
      tableColumns={["Navigation", "Dock"]}
      products={products}
      extra={[
        {
          id: "budget-vs-flagship",
          heading: "Cheaper and more expensive options",
          body: [
            <>
              If you want to stay under $300, start with our{" "}
              <Link href="/best-budget-robot-vacuums-under-300" className={link}>
                cheap robot vacuums under $300
              </Link>{" "}
              guide. The Roborock Q7 L5 maps and mops with a simple pad; the eufy C10 adds a self-empty dock but does not mop. Those robots do not hot-wash mop pads in a full station.
            </>,
            <>
              If you are comparing Roborock and iRobot head-to-head, see{" "}
              <Link href="/roborock-vs-roomba-2026" className={link}>
                Roborock vs Roomba in 2026
              </Link>
              , which uses the Qrevo S Pro as the Roborock example. For a closer look at the Qrevo 2 Pro listings, open the{" "}
              <Link href="/black-friday-robot-vacuums/roborock-qrevo-2-pro-black" className={link}>
                Qrevo 2 Pro (black)
              </Link>{" "}
              page. Flagship models such as the{" "}
              <Link href="/roborock-qrevo-edge-3-pro" className={link}>
                Roborock Qrevo Edge 3 Pro
              </Link>{" "}
              and{" "}
              <Link href="/roborock-saros-z70-article" className={link}>
                Saros Z70
              </Link>{" "}
              sit above this guide. Current sale prices across several docks are on our{" "}
              <Link href="/black-friday-robot-vacuums" className={link}>
                robot vacuum deals
              </Link>{" "}
              page.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "How to choose a mid-range robot vacuum",
        intro: "The dock is the reason to spend more than $300. Decide which chores you want it to take off your hands.",
        points: [
          { title: "Mop style", body: "Spinning pads (both Roborocks) scrub dried spots on hard floors and lift on carpet. A roller mop (the C28) stays wet against the floor and is the usual pick when you want that style of mopping." },
          { title: "Pet hair", body: "A self-empty dock matters because bins fill fast. Read independent pickup tests when you can: high advertised suction does not always mean strong hair pickup. The C28 is the listing sold hardest for pet hair in this group." },
          { title: "Dock size", body: "Full wash-and-dry stations are tall and deep. Measure the corner before you fall in love with the features. You still empty dirty water and replace dust bags." },
          { title: "Wi-Fi", body: "These robots typically need 2.4 GHz Wi-Fi for setup. A 5 GHz-only network will not pair. A home mesh system can help if the dock sits far from the router." },
        ],
      }}
      verdict={[
        "Buy the Roborock Qrevo S Pro unless you have a reason not to. Step up to the Qrevo 2 Pro for the edge mop, and choose the eufy C28 if pet hair and a roller mop matter more than Roborock's spinning pads.",
      ]}
      faqTitle="Mid-range robot vacuum questions"
      faq={[
        { q: "What is the best mid-range robot vacuum in 2026?", a: "The Roborock Qrevo S Pro for most homes. It has LiDAR, spinning mops that lift, and a dock that empties the bin and hot-washes the pads. Choose the Qrevo 2 Pro for a side mop arm, or the eufy C28 if pet hair is the main job." },
        { q: "What is the difference between a mid-range and a cheap robot vacuum?", a: "Under $300 you usually get LiDAR and maybe a simple mop pad or a self-empty dock, not both with mop washing. Mid-range docks empty the bin, wash and dry the mops, and refill water." },
        { q: "Is the Roborock Qrevo S Pro good for pet hair?", a: "It has a self-empty dock and an anti-tangle brush, but Vacuum Wars measured only 43% pet-hair pickup on carpet and more long-hair wrap than average. Homes with shedding pets and carpet should compare it with the eufy C28." },
        { q: "Is the Qrevo 2 Pro worth more than the Qrevo S Pro?", a: "Yes if you want the FlexiArm edge mop and the higher rated suction. If the live prices are close, the 2 Pro is the more complete mopping robot. If the S Pro is much cheaper, it already covers the core dock job." },
        { q: "Do I need a $1,000 flagship robot vacuum?", a: "Not for most homes. The S Pro, 2 Pro, and C28 already vacuum, mop, empty, and wash pads. Flagships add features such as more advanced obstacle avoidance or extendable arms; they are a better fit only if you know you need those extras." },
      ]}
      topics={["home", "deals"]}
      dealBox={{ productName: "Mid-Range Robot Vacuums", href: `https://www.amazon.com/s?k=robot+vacuum+and+mop+self+empty&tag=${TAG}` }}
    />
  );
}
