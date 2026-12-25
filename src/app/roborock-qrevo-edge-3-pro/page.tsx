import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/roborock-qrevo-edge-3-pro";
const ASIN = "B0H1WCKGPX";
const URL = ali(ASIN);
const SEO_TITLE = "Roborock Qrevo Edge 3 Pro: Who Needs It";
const DESCRIPTION =
  "Roborock Qrevo Edge 3 Pro: which homes actually need its threshold climbing and slim retractable LiDAR, how it compares with the Saros Z70, and what to check first.";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "vacuum" })), robots: { index: false, follow: true } };
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border my-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-card">
            {head.map((h) => (
              <th key={h} scope="col" className="text-left font-semibold text-foreground p-3 align-top">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-border last:border-0">
              {r.map((c, i) => (
                <td key={i} className={i === 0 ? "p-3 align-top font-semibold text-foreground" : "p-3 align-top text-foreground/80"}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Robot vacuums"
      title="Roborock Qrevo Edge 3 Pro: Which Homes Actually Need It"
      description={DESCRIPTION}
      updated="December 2026"
      topics={["home"]}
      topCta={false}
      labels={{ why: "What it fixes", skip: "Who should look elsewhere", bestFor: "Fits" }}
      answer="Most people shopping for a flagship robot vacuum don't have a suction problem. They have a doorway problem. The Qrevo Edge 3 Pro is built around that: a chassis that lifts over raised thresholds and a low profile that slips under furniture. If your floors are flat and your sofa sits on tall legs, I'd save the money and buy a cheaper docked Roborock."
      image={{ src: illustrationPath("vacuum"), alt: "Illustration of a robot vacuum on its dock" }}
      cta={{ href: URL, asin: ASIN, note: "Make sure the listing says Qrevo Edge 3 Pro and not an older Qrevo model." }}
      bestFor="Homes with raised door tracks, stepped room dividers or low sofas"
      glance={[
        ["Suction", "36,000 Pa (Roborock's rating, asterisked on its page)"],
        ["Climbing", "1.77 in single threshold, 3.46 in double-level (Roborock)"],
        ["Robot size", "352 x 350 x 79.8 mm, 4.96 kg"],
        ["Dock", "402 x 494 x 450 mm, warm-water refill, dirt-sensing re-wash"],
        ["Not published", "Battery capacity, runtime, bin and tank sizes (on Roborock's US page)"],
      ]}
      why={[
        "Roborock's own page says the AdaptiLift chassis climbs 1.77 inches on a single step and 3.46 inches on a two-level one. That second number is the interesting one. A lot of older houses have a door track, then a tile border, then a rug edge, all within a few inches. Plenty of robots stall on that sequence.",
        "The other half is height. With the LiDAR turret retracted the robot is 79.8 mm tall, so it fits under furniture that blocks robots with a fixed puck on top.",
      ]}
      skip={[
        "If everything in your home is on one flat level and the sofa has a hand-width of clearance, nothing in the headline features applies to you. I'd also pass if you want a battery number before buying. Roborock's US page doesn't list one, and I'd rather not pay flagship money without it.",
      ]}
      sections={[
        {
          heading: "Grab a tape measure first",
          body: [
            "Three measurements decide whether this robot makes sense, and none of them take more than five minutes.",
          ],
          bullets: [
            "Your tallest threshold. Under about 2 cm, nearly every docked robot copes. Between 2 and 4.5 cm you start to want a climbing chassis. Past that, up to the 8.8 cm two-level figure Roborock quotes, this is one of the few machines designed for it.",
            "The gap under your sofa and bed. Anything over 8 cm and the retractable turret is irrelevant to you.",
            "How many rooms have rugs. Roborock lists three liftable designs on this model and says carpet care has to be switched on in the app, so expect a little setup rather than a plug-and-forget experience.",
            "Score zero out of three and the answer is simple: read the mid-range guide linked below instead.",
          ],
        },
        {
          heading: "Where it sits next to the Saros Z70",
          body: [
            "These two get cross-shopped because they're both Roborock flagships, but they're solving different problems. The Z70 spends its budget on a folding arm that moves socks. The Edge 3 Pro spends it on getting over things and under things. For my money the second is the more useful trick in a normal house.",
            <Table
              key="vs"
              head={["", "Qrevo Edge 3 Pro", "Saros Z70"]}
              rows={[
                ["Suction rating", "36,000 Pa", "22,000 Pa"],
                ["Threshold climbing", "3.46 in double-level, 1.77 in single (Roborock)", "About 4 cm per Roborock; Rtings measured 3.8 cm"],
                ["Body height", "79.8 mm", "About 8 cm (3.1 in)"],
                ["Arm", "None", "OmniGrip, up to about 300 g"],
                ["I'd pick it for", "Thresholds, rugs, low furniture", "People who really want the arm"],
              ]}
            />,
            <>
              The arm side of that story gets its own write-up in the{" "}
              <a href="/roborock-saros-z70-article" className={link}>Saros Z70 article</a>. If the price gap bothers you, the{" "}
              <a href="/best-mid-range-robot-vacuums-2026" className={link}>mid-range robot vacuums guide</a>{" "}
              covers docked models that cost a lot less.
            </>,
          ],
        },
        {
          heading: "About that 36,000 Pa",
          body: [
            "Roborock puts an asterisk on it. Peak suction in pascals is measured by the maker, and it says very little about how a robot does on a rug, where brush design and mode settings matter more. The Saros Z70 is rated at 22,000 Pa, and Rtings still called its hard-floor pickup outstanding. So treat the bigger number as headroom, not as proof this robot cleans a third better.",
            "The mop is more concrete. Roborock lists warm-water mopping, an edge-reaching FlexiArm mop, and a dock that watches how dirty the pads are and re-washes them. That's the part I'd look forward to if I hated handling dirty mop cloths.",
          ],
        },
        {
          heading: "Before you order",
          bullets: [
            "Confirm the product name on the listing, and that it ships new from Roborock's official store or an authorized seller.",
            "The dock is about 40 by 49 cm and 45 cm tall. Find the wall space and an outlet first.",
            "Look up the cost of dust bags and mop cloths. Roborock doesn't tell you here, and it adds up over a few years.",
            "It's a fresh model. Wait for a few months of owner posts on r/roborock if you can, particularly about app bugs and docking.",
          ],
        },
      ]}
      faqTitle="Quick answers"
      faq={[
        { q: "What's the tallest threshold it can handle?", a: "Roborock says 3.46 inches (about 88 mm) for a double-level step and 1.77 inches (45 mm) for a single one. Both figures carry a footnote on its page, so expect lower real-world results on slippery or uneven edges." },
        { q: "Do I need this over a cheaper Roborock?", a: "Only if your home has the problems it was designed for. On flat floors a mid-range docked model does the same daily job for much less." },
        { q: "Does it have a robotic arm?", a: "No. That's the Saros Z70. This model puts the money into climbing, low height and warm-water mopping." },
        { q: "How long does the battery last?", a: "I can't tell you. Roborock's US product page doesn't publish battery capacity or runtime, so I won't guess a number." },
      ]}
      products={["Roborock Qrevo Edge 3 Pro"]}
      dealBox={{ productName: "Roborock Qrevo Edge 3 Pro", href: URL }}
    />
  );
}
