import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/whoop-5-mg-screenless";
const URL = "https://www.amazon.com/dp/B0DY2SWV16?tag=gadgetsfindswebsite-20";
const SEO_TITLE = "WHOOP 5.0/MG: Who Should Buy a Screenless Tracker";
const DESCRIPTION =
  "WHOOP 5.0/MG with a 12-month membership: who a screenless tracker suits, the difference between the 5.0 and MG bundles, and when a GPS watch is the better buy.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "watch" });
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
      updated="December 8, 2026"
      topics={["mobile"]}
      answer="WHOOP suits people who care about sleep and recovery trends and do not want another screen on their wrist. You are buying a membership as much as a band: this listing includes 12 months, and you need to keep paying to keep using the app after that. If you want maps, pace on your wrist or notifications, buy a GPS watch instead."
      image={{ src: illustrationPath("watch"), alt: "Illustration of a fitness band" }}
      cta={{ href: URL, note: "Includes a 12-month WHOOP membership. Check which bundle the listing ships." }}
      bestFor="Sleep and recovery tracking without a screen"
      glance={[
        ["Screen", "None; data is in the WHOOP app"],
        ["Battery", "14+ days (WHOOP)"],
        ["Water resistance", "IP68, up to 10 m"],
        ["Membership", "12 months included; renewal required after"],
        ["Charging", "Battery pack slides on, so you can charge while wearing it"],
      ]}
      why={[
        "A tracker you never take off gives cleaner sleep and recovery trends than a watch you charge overnight. WHOOP's design is built around that: two weeks of battery, a charger that clips onto the band, and no screen to light up in bed. The app turns heart rate, heart rate variability and skin temperature into daily Sleep, Recovery and Strain scores.",
      ]}
      skip={[
        "Skip it if you do not want an ongoing subscription; the band is not useful without one. Skip it if you run or ride outdoors and want pace, distance or maps on your wrist without carrying a phone; WHOOP has no screen and no standalone GPS.",
      ]}
      sections={[
        {
          heading: "WHOOP 5.0 or WHOOP MG?",
          body: [
            "Listings titled WHOOP 5.0/MG can ship either device, tied to a membership tier. The difference, according to WHOOP, is the heart-health features.",
            <Table
              key="tiers"
              head={["", "WHOOP 5.0 (Peak)", "WHOOP MG (Life)"]}
              rows={[
                ["Core tracking", "Sleep, Recovery, Strain, steps, stress, women's health", "Everything in Peak"],
                ["Heart features", "Optical heart rate and vitals", "Adds on-demand ECG, AFib screening and blood pressure insights"],
                ["Battery and water", "14+ days, IP68", "14+ days, IP68"],
                ["Pick it if", "You want sleep and training data", "Heart-health features matter to you"],
              ]}
            />,
            "Check which device and tier the listing ships before you pay. Health features such as ECG can depend on your country.",
          ],
        },
        {
          heading: "WHOOP or a GPS watch?",
          body: [
            <Table
              key="vs"
              head={["", "WHOOP", "Typical GPS sports watch"]}
              rows={[
                ["Screen", "None", "Yes, with live stats and notifications"],
                ["GPS", "Uses your phone", "Built in"],
                ["Battery", "14+ days", "Varies widely by model and use"],
                ["Cost model", "Ongoing membership", "Usually a one-time purchase"],
                ["Best at", "Sleep and recovery trends", "Workouts, navigation, daily notifications"],
              ]}
            />,
            <>
              Compare watches in our{" "}
              <a href="/best-smartwatches-under-350" className={link}>smartwatches under $350 guide</a>.
            </>,
          ],
        },
        {
          heading: "What the spec sheet does not tell you",
          body: [
            "The scores are only as useful as your habits. WHOOP works best for people who will open the app every morning and adjust sleep or training based on it. If you are unlikely to do that, a cheaper tracker or a watch you already own may give you most of the value.",
            "A wrist band can also be less accurate during exercises that flex the wrist or move the band, such as weightlifting. Many users wear it higher on the forearm or on the upper arm with a separate band for training.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing includes the 12-month membership and which tier.",
            "Check the band size and style in the listing.",
            "Read the renewal terms on WHOOP's site before the first year ends.",
            "The app runs on iOS and Android.",
          ],
        },
        {
          heading: "How to get useful data from it",
          bullets: [
            "Wear it all day and all night for the first few weeks. The scores compare you with your own baseline, so they mean little until the app has enough data.",
            "Log what you want to learn about, such as late meals, alcohol or evening screens, and look at how your sleep and recovery scores move over a month, not a single night.",
            "Use the strain score to plan training, not to chase a number. A low recovery score is a prompt to take an easier day, not a verdict.",
            "Recharge with the battery pack while you wear it so you do not lose a night of sleep data.",
          ],
        },
        {
          heading: "Who gets the most from it",
          body: [
            "People who train several times a week and want to balance hard days and rest days, shift workers trying to understand their sleep, and anyone who already wears a mechanical watch and does not want a second screen. If none of those sound like you, a smartwatch you already own probably covers your needs.",
          ],
        },
      ]}
      faqTitle="WHOOP 5.0/MG questions"
      faq={[
        { q: "Do I need a WHOOP subscription?", a: "Yes. This listing includes 12 months. After that, you need to renew to keep using the app." },
        { q: "Does WHOOP have a screen?", a: "No. All data shows in the WHOOP app on your phone." },
        { q: "How long does the battery last?", a: "WHOOP rates it at 14+ days, and the battery pack can charge it while you wear it." },
        { q: "What is the difference between WHOOP 5.0 and MG?", a: "MG adds heart-health features such as on-demand ECG and blood pressure insights, tied to the Life membership." },
      ]}
      products={["WHOOP 5.0/MG with 12-month membership"]}
      dealBox={{ productName: "WHOOP 5.0/MG", href: URL }}
    />
  );
}
