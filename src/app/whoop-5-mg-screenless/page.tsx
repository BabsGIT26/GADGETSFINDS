import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/whoop-5-mg-screenless";
const ASIN = "B0DY2SWV16";
const URL = ali(ASIN);
const SEO_TITLE = "WHOOP 5.0/MG: Who Should Buy a Screenless Tracker";
const DESCRIPTION =
  "WHOOP 5.0/MG with a 12-month membership: who a screenless tracker suits, the difference between the 5.0 and MG bundles, and when a GPS watch is the better buy.";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "watch" })), robots: { index: false, follow: true } };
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
      eyebrow="Wearables"
      title="WHOOP 5.0/MG: Who Should Buy a Screenless Tracker With a Membership"
      description={DESCRIPTION}
      updated="December 2026"
      topics={["mobile"]}
      topCta={false}
      labels={{ why: "The case for it", skip: "Hard no if", bestFor: "Pick it for" }}
      answer="You're not really buying a band here. You're renting access to an app, and the band is the key. WHOOP stops working when the membership lapses, so ask yourself first whether you'd still want the daily recovery and sleep numbers a year from now. If you want a screen, maps, or a one-time purchase, a regular GPS watch will treat you better."
      image={{ src: illustrationPath("watch"), alt: "Illustration of a fitness band" }}
      cta={{ href: URL, asin: ASIN, note: "Check which device and membership tier this listing includes before you order." }}
      bestFor="sleep and recovery trends, with no screen on your wrist"
      glance={[
        ["Screen", "None. Everything lives in the WHOOP app"],
        ["Battery", "14+ days claimed by WHOOP"],
        ["GPS", "None built in; uses your phone's GPS"],
        ["Membership", "Required. Tier decides whether you get 5.0 or MG hardware"],
        ["Charging", "Battery pack that can charge while worn"],
      ]}
      why={[
        "The best argument for WHOOP is the screenless design. Nothing lights up at 2 a.m., nothing buzzes you into checking your phone, and the strap stays on for sleep, which is where it earns its keep. WHOOP's launch notes say the sensors sample 26 times per second and that the pod is 7% smaller than the 4.0.",
        "Wired's reviewer compared its sleep numbers with an Oura ring and found the totals within a minute or two of each other. That's one reviewer and one ring, but it's a better sign than a spec sheet.",
      ]}
      skip={[
        "Don't buy it if a subscription irritates you. If you stop paying, the hardware does nothing. Skip it too if you run or ride outside and want pace on your wrist, since it has no GPS of its own.",
      ]}
      sections={[
        {
          heading: "Membership tiers decide the hardware",
          body: [
            "WHOOP split its plans into One, Peak and Life when it launched the 5.0 and MG in May 2025. One and Peak come with the 5.0. Life comes with the MG. Peak adds things like Healthspan and the stress monitor on top of One, per Wareable's breakdown.",
            "So the MG isn't really a separate purchase. It's what you get when you choose the top tier, and what that tier adds is the heart-health stuff: an on-demand ECG that WHOOP says is FDA-cleared for AFib detection, plus Blood Pressure Insights.",
            "My advice is the same as Wareable's: most people are better off with the 5.0 and a mid tier. The MG extras are interesting, but they come with caveats. Wired points out that the blood pressure feature is a beta estimate, isn't FDA-cleared, and needs calibrating with a separate cuff. TechRadar's reviewer said ECG attempts failed about as often as they worked on their unit and that the strap clasp kept detaching.",
          ],
        },
        {
          heading: "What reviewers actually ran into",
          bullets: [
            "Battery: WHOOP claims 14+ days. Wired's reviewer had to charge twice in 21 days, which works out to a charge about every ten days.",
            "Steps: they're counted now, but Wired found them wildly off compared with a Garmin Forerunner 970 that uses GPS.",
            "Strain: the score is nonlinear and tuned for hard training. Wired logged a 17,000-step day and got a modest number. If you walk a lot and want credit for it, this can feel stingy.",
          ],
        },
        {
          heading: "WHOOP or a regular GPS watch?",
          body: [
            "The honest comparison is cost model and purpose. WHOOP is built for recovery, and the annual fee is the price of that. A GPS watch is built for the workout itself.",
            <Table
              key="vs"
              head={["", "WHOOP", "GPS sports watch"]}
              rows={[
                ["Screen", "None", "Yes"],
                ["GPS", "Phone only", "Built in"],
                ["Cost", "Recurring", "Mostly one-time"],
                ["Strongest at", "Sleep and recovery", "Workouts, navigation, notifications"],
              ]}
            />,
            <>
              Browse alternatives in the{" "}
              <a href="/best-smartwatches-under-350" className={link}>smartwatches under $350 guide</a>.
            </>,
          ],
        },
        {
          heading: "Who'll actually stick with it",
          body: [
            "People who train several days a week and want help picking the rest day, and shift workers who want to see what their sleep really looks like. I'd also add anyone who loves an analog watch and hates smartwatch screens.",
            "If you'll never open the app in the morning, none of this pays off. Be honest with yourself about that before the first renewal.",
          ],
        },
      ]}
      faqTitle="Common WHOOP questions"
      faq={[
        { q: "What happens if I stop paying?", a: "The band stops being useful. TechRadar called it an inert lump of plastic once the membership ends." },
        { q: "Does it have GPS?", a: "No. Wired notes you turn on your phone's GPS in the app for route tracking and a better VO2 max estimate." },
        { q: "Is the MG worth the extra?", a: "For most people I'd say no. The 5.0 on a mid-tier plan covers sleep, strain and recovery. The MG is for people who specifically want ECG or are tracking blood pressure trends, with the caveats above." },
        { q: "Is the blood pressure feature a medical reading?", a: "No. Per Wired it's an estimate in beta that isn't FDA-cleared and needs calibration. It doesn't replace a cuff." },
      ]}
      products={["WHOOP 5.0/MG with 12-month membership"]}
      dealBox={{ productName: "WHOOP 5.0/MG", href: URL }}
    />
  );
}
