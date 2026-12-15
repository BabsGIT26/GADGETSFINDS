import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/roborock-vs-roomba-2026";
const SEO_TITLE = "Roborock vs Roomba (2026): Which Is Better?";
const TITLE = "Roborock vs Roomba in 2026: Which Robot Vacuum Is Better?";
const DESCRIPTION =
  "Roborock vs Roomba in 2026: Qrevo S Pro vs Combo 10 Max compared on suction, LiDAR vs camera navigation, mopping, docks and price. See which one to buy.";
const IMG = illustrationPath("vacuum");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "vacuum" });
}

const products: RoundupProduct[] = [
  {
    id: "roborock-qrevo-s-pro",
    name: "Roborock Qrevo S Pro",
    label: "Best overall",
    url: amz("B0GGRSMXKN"),
    why: "Better mopping, LiDAR maps and a dock that washes two spinning pads.",
    specs: [
      ["Suction (Roborock)", "18,500Pa"],
      ["Navigation", "PreciSense LiDAR plus Reactive Tech obstacle avoidance"],
      ["Mopping", "Two spinning mops that lift on carpet"],
      ["Dock", "Self-empty, refill, 167°F mop wash, warm-air dry"],
    ],
    body: [
      "This is Roborock's current recipe in one box. The sealed dust bag in the dock holds about 2.7 liters (roughly seven to nine weeks of use, according to Roborock), the tank refills itself, and the pads get hot-washed and dried. The robot scans the room with a spinning laser, which is why a dark hallway doesn't break the map.",
      "Mopping is where it earns its place. Vacuum Wars, which bought its own unit, reported pads that lift 10 mm over carpet and a stain score of 149 against an average of 108. The weakness is hair. The same review has it collecting only 43% of pet hair and tangling on 62% of seven-inch hairs.",
      "Don't confuse it with the older Qrevo S, which has lower suction. The link here is the black S Pro and white is a separate listing. When I looked on November 22, 2026, it was in stock and sold by Amazon.",
    ],
    skip: "you want the simplest app possible. Roborock's has more settings than iRobot's, and it needs 2.4GHz Wi-Fi.",
    image: IMG,
  },
  {
    id: "roomba-combo-10-max",
    name: "iRobot Roomba Combo 10 Max",
    label: "Best Roomba",
    url: amz("B0FQKPJMSL"),
    why: "The better hair picker-upper, with a camera and a mop pad that tucks away.",
    specs: [
      ["Suction", "Not published by iRobot"],
      ["Navigation", "PrecisionVision camera, not LiDAR"],
      ["Mopping", "One retracting SmartScrub pad"],
      ["Dock", "AutoWash: empties, refills, washes and dries the pad"],
    ],
    body: [
      "iRobot's first dock that washes its own mop pad is model X085020. Dual rubber brushes, a camera that spots cords and pet bowls, and a single pad that scrubs back and forth and then folds up on top of the robot so it never touches carpet.",
      "Here's the odd part. Vacuum Wars' headline is that the Combo 10 Max is \"a letdown for iRobot fans\", yet the same review calls its pet-hair pickup outstanding. Their preliminary pet-hair test gave it a perfect score, one of only two, against a 66% average across 17 robots. Deep carpet cleaning landed sixth of over 100 robots tested. So on hair and carpet, this Roomba beats the Roborock above by a wide margin on their numbers.",
      "Where it loses points is the dock and the software. They found the dock left excess water in the pad, and navigation and app functions lagged competitors. Camera navigation also tends to struggle in dim rooms, which is why iRobot's refusal to adopt LiDAR still comes up in reviews. The robot stands 3.4 inches tall according to a spec database.",
    ],
    skip: "your home is dim in the evenings or you want the most dependable map. The Roborock is the safer pick there.",
    image: IMG,
  },
  {
    id: "roborock-q7-l5",
    name: "Roborock Q7 L5",
    label: "Best budget Roborock",
    url: amz("B0F3337BV7"),
    why: "LiDAR mapping and a mop pad without paying for a dock.",
    specs: [
      ["Suction (Roborock)", "8,000Pa"],
      ["Navigation", "LiDAR"],
      ["Mopping", "Drag pad, 3 water levels"],
      ["Dock", "Charging only"],
    ],
    body: [
      "If neither dock robot fits the budget, the Q7 L5 keeps the part of Roborock that matters most, the map, along with no-go zones and room schedules. What it drops is the station. You empty the bin and rinse the pad yourself.",
    ],
    skip: "you want a hands-off robot. No self-empty, no mop washing.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Comparison"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most homes Roborock is the better choice in 2026. The Qrevo S Pro has LiDAR, higher rated suction, two lifting mops and a mop-washing dock. The Roomba Combo 10 Max is the one to pick if pet hair and deep carpet cleaning matter more, since Vacuum Wars' numbers favor it there."
      intro={[
        "I'm comparing one robot from each brand: the Roborock Qrevo S Pro and the iRobot Roomba Combo 10 Max. Each links to its original new listing, never a renewed unit. The surprise, for me, was that the winner depends on your floors. Mopping and maps favor Roborock. Hair favors the Roomba. Prices move, so check both live.",
        "One piece of background too: iRobot went through a Chapter 11 process and, on January 23, 2026, announced that Shenzhen-based Picea Robotics had acquired it. iRobot says the company is here to stay and that support continues. I'd still count that as a factor if you plan to keep a robot for years.",
      ]}
      hero={{ src: IMG, alt: "Roborock vs Roomba robot vacuums" }}
      tableTitle="Roborock vs Roomba: specs compared"
      tableColumns={["Navigation", "Mopping", "Dock"]}
      products={products}
      labels={{
        quick: "Who wins",
        why: "How it compares",
        skip: "Pass on it if",
        verdict: "My call",
        method: "Where the comparisons come from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          The performance numbers are Vacuum Wars' from their own studio tests, and the specs are from Roborock's and iRobot's product pages. I haven't run either robot myself. The method page is{" "}
          <a href="/how-we-research" className={link}>how we research</a>, if you want the detail.
        </p>
      }
      extra={[
        {
          id: "cleaning",
          heading: "Suction, pet hair and carpet",
          body: [
            "Roborock quotes 18,500Pa for the S Pro. iRobot doesn't publish a pascal figure for the Combo 10 Max, so there's no like-for-like on the box. That's where independent tests matter. Vacuum Wars measured the Roborock's pet-hair pickup at 43% and the Roomba's at a perfect score in its early test. For a home with shedding pets, that's a big gap, and it's the opposite of what the spec sheets suggest.",
          ],
        },
        {
          id: "navigation",
          heading: "Navigation: laser or camera?",
          body: [
            "Roborock measures the room with a laser, so lighting doesn't matter and it can keep several maps with rooms and no-go zones. The Roomba reads the room with a camera and LED. It's better at naming things on the floor, but reviewers report trouble in low light. Vacuum Wars rated its obstacle avoidance above average, while the S Pro avoided just five of 24 obstacles in their test. Both claims can be true. Roborock maps better, Roomba dodges stuff better.",
          ],
        },
        {
          id: "mopping",
          heading: "Mopping and docks",
          body: [
            "The S Pro spins two pads and lifts them over carpet, and its dock hot-washes and dries them. The Combo 10 Max has one pad that scrubs back and forth and folds up. On paper both clean and dry the pad. In Vacuum Wars' testing, the Roomba's dock left excess water in the pad and was less efficient, while the Roborock's mopping scores were strong. Neither one will replace a hand mop on a busy kitchen floor.",
          ],
        },
        {
          id: "app-parts",
          heading: "Apps and the long run",
          body: [
            "Roborock's app gives you more room-by-room control at the cost of more menus. Vacuum Wars found the Roomba's app functionality behind competitors, even though iRobot is known for simplicity. If the app matters to you, read recent app-store reviews for both before you decide.",
          ],
        },
        {
          id: "more-guides",
          heading: "Other budgets",
          body: [
            <>
              The Qrevo S Pro also leads my{" "}
              <Link href="/best-mid-range-robot-vacuums-2026" className={link}>
                mid-range robot vacuums guide
              </Link>
              , alongside the Qrevo 2 Pro and the eufy C28. Spending less? The{" "}
              <Link href="/best-budget-robot-vacuums-under-300" className={link}>
                cheap robot vacuums under $300
              </Link>{" "}
              guide is next.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Roborock or Roomba: a quick way to choose",
        points: [
          { title: "Pick Roborock if", body: "your floors are mostly hard, you care about mopping, and you want a map that works in any lighting." },
          { title: "Pick Roomba if", body: "you have shedding pets or deep carpet, and you accept a weaker app and dock." },
          { title: "Check the listing", body: "Make sure it's the model in this article. A renewed unit, the older Qrevo S, or a Roomba without the AutoWash dock isn't the same robot." },
          { title: "Under $300", body: "Neither dock robot fits. The Q7 L5 in this article and the budget guide are where to look." },
        ],
      }}
      verdict={[
        "I'd buy the Roborock Qrevo S Pro for a home that's mostly hard floors. The mopping and the map are the reasons.",
        "If your house is carpet and a dog, my answer flips and I'd look hard at the Roomba Combo 10 Max, because Vacuum Wars' hair and carpet numbers are too good to ignore. Just buy it knowing the app and dock are the weak parts.",
      ]}
      faqTitle="Roborock or Roomba?"
      faq={[
        { q: "Which is better for pet hair?", a: "On Vacuum Wars' tests, the Roomba Combo 10 Max. It scored perfectly on their early pet-hair test, while the Qrevo S Pro collected 43%." },
        { q: "Which mops better?", a: "The Roborock Qrevo S Pro, according to Vacuum Wars. The Roomba's dock left extra water in the pad." },
        { q: "Is LiDAR better than a camera?", a: "For maps, yes. LiDAR works in the dark. Cameras are better at recognizing specific objects, and reviewers say they struggle in dim rooms." },
        { q: "Is iRobot still around?", a: "Yes. It emerged from Chapter 11 in January 2026 after Picea Robotics acquired it, and the company says support continues." },
      ]}
      topics={["home"]}
      dealBox={{ productName: "Roborock and Roomba Robot Vacuums", href: `https://www.amazon.com/s?k=roborock+roomba&tag=${TAG}` }}
    />
  );
}
