import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/roborock-saros-z70-article";
const ASIN = "B0DSLBZV3F";
const URL = ali(ASIN);
const SEO_TITLE = "Roborock Saros Z70: Is It Worth Buying?";
const TITLE = "Roborock Saros Z70: Is the Robot Vacuum With an Arm Worth Buying?";
const DESCRIPTION =
  "Roborock Saros Z70: the robot vacuum and mop with an OmniGrip arm, 22,000Pa suction and a 3.14-inch body. Who it suits, who should skip it. Check today's price.";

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
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      topics={["home"]}
      topCta={false}
      labels={{ why: "The good part", skip: "When I'd walk away", bestFor: "Buy it if" }}
      answer="Short version: the Saros Z70 is a very good robot vacuum with an arm stapled on, and the arm is the weakest part of the package. I'd only buy it on a real discount, because the cleaning and mopping are what you'll use every day and you can get most of that from cheaper Roborock models."
      image={{ src: illustrationPath("vacuum"), alt: "Roborock Saros Z70 robot vacuum and mop" }}
      cta={{ href: URL, asin: ASIN, note: "Listing is for the black Saros Z70. Stock and pricing change, so check the seller before you order." }}
      bestFor="you want the arm out of curiosity and can get the robot at a clear discount"
      glance={[
        ["Suction", "22,000 Pa (Roborock's rating)"],
        ["Height", "About 8 cm (3.1 in)"],
        ["Arm", "OmniGrip, lifts objects up to about 300 g"],
        ["Dust bin / dock bin", "180 ml robot, 2.5 L dock (per TechRadar's spec table)"],
        ["Thresholds", "About 4 cm per Roborock, 3.8 cm measured by Rtings"],
      ]}
      why={[
        "Set the arm aside and this is a seriously good machine. Rtings called its hard-floor pickup outstanding and its mopping great, and gave it credit for fitting under very low furniture. There's no tall LiDAR puck on top, so that low height is real.",
        "The dock does the chores. It empties the bin, washes the mop pads with hot water, dries them and tops up the tank. Most of the reasons people hate mopping robots are handled there.",
      ]}
      skip={[
        "I'd walk away if the arm is the whole reason you're looking. TechRadar's reviewer couldn't get it to tidy anything automatically, and said the arm works best when you drive it yourself from the app. It also ships with arm functions switched off until you set them up.",
      ]}
      sections={[
        {
          heading: "What the arm does and doesn't do",
          body: [
            "Roborock calls it OmniGrip. It folds into a hatch in the body and can pick up objects up to about 300 g, so socks and tissues, not shoes, cables or toys. TechRadar's review put it bluntly: automated tidying was buggy, the list of objects it recognises was short, and remote control from the app was the part that worked well. TechRadar says Roborock has more supported objects and fixes in the pipeline, but I can't promise what a future update will do.",
            "My own read: an arm that moves a sock out of the vacuum's path is a nice trick. It isn't worth hundreds of dollars on top of a robot that already cleans well. If you'll pick up the floor before every run anyway, you're paying for a feature you'll switch off.",
          ],
        },
        {
          heading: "Two things reviewers flagged",
          bullets: [
            "Rtings noted the robot retracts its side brush on carpet, which leaves edges and corners on rugs less clean than on hard floor. If most of your home is carpeted, that matters.",
            "TechRadar reported a rattle on its review unit and a noisy dock at times. One unit, so it may not be typical.",
            "On r/Roborock there are owner threads about the FlexiArm side-brush mechanism failing and being replaced. It's anecdotal, and the posters say they aren't claiming every robot does it, but it's worth reading before you buy.",
          ],
        },
        {
          heading: "Z70 or something cheaper?",
          body: [
            "For most households, the cheaper route wins. Roborock's own docked robots handle mopping and self-emptying for far less, and I'd start with those unless you specifically need the low body or the arm.",
            <>
              Two places to start: the Roborock Qrevo S Pro in our{" "}
              <a href="/roborock-vs-roomba-2026" className={link}>Roborock vs Roomba comparison</a>, or the docked models in the{" "}
              <a href="/best-mid-range-robot-vacuums-2026" className={link}>mid-range robot vacuums guide</a>. If you want a robot that clears raised thresholds instead of one with an arm, the{" "}
              <a href="/roborock-qrevo-edge-3-pro" className={link}>Qrevo Edge 3 Pro</a> is the better match. On a tight budget, see the{" "}
              <a href="/best-budget-robot-vacuums-under-300" className={link}>best robot vacuums under $300</a>.
            </>,
          ],
        },
        {
          heading: "Checklist before ordering",
          bullets: [
            "Is the discount large? At the full list price I wouldn't buy it.",
            "Do you have room for the dock? TechRadar lists it at about 38 x 47.5 x 49 cm.",
            "Will you use the app to drive the arm? If not, you're paying for something that mostly sits in a hatch.",
          ],
        },
      ]}
      faqTitle="Saros Z70 FAQ"
      faq={[
        { q: "Is it worth buying?", a: "Only at a big discount. The vacuum and mop are excellent by Rtings' and TechRadar's accounts, but the arm doesn't justify a flagship premium by itself." },
        { q: "What can the arm pick up?", a: "Light things up to roughly 300 g, like socks and tissues, according to Roborock. Not shoes, cables or anything heavy." },
        { q: "Will it wet my carpets?", a: "No. The mop pads lift about 2.2 cm when it detects carpet, per TechRadar's spec table." },
        { q: "Is it quiet?", a: "TechRadar mentioned the dock can be noisy at times and its review unit rattled. I'd check recent owner posts for your batch." },
      ]}
      products={["Roborock Saros Z70"]}
      dealBox={{ productName: "Roborock Saros Z70", href: URL }}
    />
  );
}
