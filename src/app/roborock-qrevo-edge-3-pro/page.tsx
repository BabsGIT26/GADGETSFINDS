import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/roborock-qrevo-edge-3-pro";
const URL = "https://www.amazon.com/dp/B0H1WCKGPX?tag=gadgetsfindswebsite-20";
const SEO_TITLE = "Roborock Qrevo Edge 3 Pro: Who Needs It";
const DESCRIPTION =
  "Roborock Qrevo Edge 3 Pro: which homes actually need its threshold climbing and slim retractable LiDAR, how it compares with the Saros Z70, and what to check first.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "vacuum" });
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
      updated="December 8, 2026"
      topics={["home"]}
      answer="The Qrevo Edge 3 Pro is for homes that stop ordinary robot vacuums: tall door thresholds, stepped room dividers, thick rug edges and low sofas. If your floors are flat and your furniture sits high, most of what you pay for here goes unused, and a mid-range docked Roborock will clean the same rooms."
      image={{ src: illustrationPath("vacuum"), alt: "Illustration of a robot vacuum on its dock" }}
      cta={{ href: URL, note: "Check that the listing is the Qrevo Edge 3 Pro and is sold new." }}
      bestFor="Homes with high thresholds, rugs and low furniture"
      glance={[
        ["Suction (Roborock rating)", "36,000 Pa"],
        ["Thresholds", "Up to 45 mm single, 88 mm two-step (Roborock)"],
        ["Height", "About 80 mm with the LiDAR lowered"],
        ["Mopping", "Two spinning pads that extend to edges and detach at the dock"],
        ["Dock", "Empties the bin, washes pads in hot water, dries them, refills water"],
      ]}
      why={[
        "Most robot vacuums give up at a sliding-door track or a thick rug edge. Roborock's AdaptiLift chassis lifts the body to climb a single step of about 45 mm or a two-step threshold of about 88 mm, and the LiDAR turret drops into the body so the robot can get under furniture that blocks taller robots. Those two features solve problems that a bigger suction number does not.",
      ]}
      skip={[
        "Skip it if you live in a flat apartment with no raised thresholds and furniture on tall legs. Skip it too if you do not want ongoing costs: dock bags, filters, brushes, mop pads and cleaning solution all need replacing on a flagship like this.",
      ]}
      sections={[
        {
          heading: "Does your home need it? A quick check",
          bullets: [
            "Measure your highest door threshold. Under about 2 cm, most docked robots cope; between 2 and 4.5 cm, a climbing robot helps; stepped dividers up to about 8.8 cm are what this model is built for.",
            "Measure the gap under your sofa and bed. If it is under about 10 cm, a slim robot with a retractable turret reaches dust that taller robots miss.",
            "Count your rugs. Automatic mop detachment matters most when you have rugs in several rooms, because the robot can vacuum them without wetting them.",
            "If you answered no to all three, start with our mid-range guide instead.",
          ],
        },
        {
          heading: "Qrevo Edge 3 Pro vs Roborock Saros Z70",
          body: [
            "Both are Roborock flagships. The Saros Z70 adds a folding arm that moves light items such as socks; the Edge 3 Pro puts its money into climbing and mopping. The figures below are Roborock's published ratings.",
            <Table
              key="vs"
              head={["", "Qrevo Edge 3 Pro", "Saros Z70"]}
              rows={[
                ["Suction rating", "36,000 Pa", "22,000 Pa"],
                ["Thresholds", "Up to about 88 mm two-step", "Up to about 40 mm"],
                ["Low furniture", "Retractable LiDAR, about 80 mm", "About 80 mm (3.14 in) body"],
                ["Arm", "No", "Yes, lifts items up to about 300 g"],
                ["Pick it if", "You have thresholds and rugs", "You want the arm and have flat floors"],
              ]}
            />,
            <>
              Read our{" "}
              <a href="/roborock-saros-z70-article" className={link}>Saros Z70 guide</a>{" "}
              for the arm, or the{" "}
              <a href="/best-mid-range-robot-vacuums-2026" className={link}>mid-range robot vacuums guide</a>{" "}
              for docked robots that cost less.
            </>,
          ],
        },
        {
          heading: "What the spec sheet does not tell you",
          body: [
            "Suction in pascals is a peak figure measured by the maker. How much dirt a robot picks up from carpet depends just as much on the brush, the floor and the cleaning mode, so treat 36,000 Pa as a sign of headroom, not a promise that it cleans twice as well as an 18,000 Pa robot.",
            "A very slim robot can also wedge itself under furniture with angled or low cross-bars. Plan to watch the first few runs and add no-go zones in the app where it gets stuck.",
            "The hot-water mop wash and warm-air drying reduce smell from damp pads, but they use more electricity and the dock needs a nearby outlet and floor space. Measure the spot before you order.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "The listing should name the Qrevo Edge 3 Pro, not an older Qrevo Edge.",
            "Buy from Amazon or Roborock's own store, not an unknown seller.",
            "The app works with Matter, Alexa and Google Assistant; you still need the Roborock app for setup.",
            "Check the price of replacement bags, filters and mop pads before you commit.",
          ],
        },
      ]}
      faqTitle="Roborock Qrevo Edge 3 Pro questions"
      faq={[
        { q: "How high a threshold can the Qrevo Edge 3 Pro climb?", a: "Roborock rates it for single thresholds up to about 45 mm and two-step thresholds up to about 88 mm." },
        { q: "Will it wet my rugs?", a: "The robot can leave its mop pads at the dock before vacuuming carpets, so rugs stay dry." },
        { q: "Is it worth it over a mid-range Roborock?", a: "Only if your home has the problems it solves: high thresholds, low furniture or many rugs. On flat floors a mid-range docked model is the better buy." },
        { q: "Does it work with Alexa or Google?", a: "Yes. It also supports Matter, according to Roborock." },
      ]}
      products={["Roborock Qrevo Edge 3 Pro"]}
      dealBox={{ productName: "Roborock Qrevo Edge 3 Pro", href: URL }}
    />
  );
}
