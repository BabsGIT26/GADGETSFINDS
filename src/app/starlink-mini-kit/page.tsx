import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/starlink-mini-kit";
const URL = "https://www.amazon.com/dp/B0DH3PLZ6N?tag=gadgetsfindswebsite-20";
const SEO_TITLE = "STARLINK Mini Kit: Who It Suits and How to Power It";
const DESCRIPTION =
  "STARLINK Mini Kit: who it suits, how long it runs on a power station, what the service plan means, and when a Standard Starlink or home mesh Wi-Fi is the better buy.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "gadget" });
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
      eyebrow="Internet"
      title="STARLINK Mini Kit: Who It Suits, and How to Power It Away From Home"
      description={DESCRIPTION}
      updated="December 8, 2026"
      topics={["home", "travel"]}
      answer="The Starlink Mini is the Starlink to buy if the internet has to move with you: a van, a boat, a cabin or a job site. It draws little enough power to run from a car outlet or a portable power station. It is not the best choice for a fixed home, where a Standard Starlink or a wired connection gives more room for a busy household. You also need a Starlink service plan; the hardware alone does not get you online."
      image={{ src: illustrationPath("gadget"), alt: "Illustration of a compact satellite dish" }}
      cta={{ href: URL, note: "Hardware only. A Starlink service plan is bought separately from Starlink." }}
      bestFor="RVs, vans, boats, remote work and off-grid backup"
      glance={[
        ["Size", "298.5 x 259 x 38.5 mm; about 1.1 kg"],
        ["Router", "Built in, dual-band Wi-Fi 5, up to 128 devices"],
        ["Power draw", "25-40W on average (Starlink)"],
        ["Power input", "12-48V DC, or 100W USB-C PD with Starlink's cable"],
        ["Weather rating", "IP67; -30 to 50°C"],
      ]}
      why={[
        "The Mini puts the dish and the Wi-Fi router in one flat unit about the size of a laptop. Bigger Starlink kits need a separate router and more power, which is fine on a roof and awkward in a backpack. The low power draw is the practical reason to choose it: it can run for a working day from the kind of battery many campers already carry.",
      ]}
      skip={[
        "Skip it if you want internet for one fixed home where fiber, cable or a Standard Starlink is available. Skip it too if your site has heavy tree cover: a small dish is more sensitive to obstructions, and no setting fixes a blocked view of the sky.",
      ]}
      sections={[
        {
          heading: "How long will it run on a battery?",
          body: [
            "Starlink rates the Mini at 25 to 40 watts on average. That makes battery planning simple arithmetic: divide the battery's usable watt-hours by the draw. The table below is our own estimate, with 15% taken off for conversion losses. Real numbers depend on weather, heating in cold conditions and how many devices are connected.",
            <Table
              key="runtime"
              head={["Battery capacity", "At 25W", "At 40W"]}
              rows={[
                ["256 Wh", "about 8.5 hours", "about 5.5 hours"],
                ["500 Wh", "about 17 hours", "about 10.5 hours"],
                ["1,000 Wh", "about 34 hours", "about 21 hours"],
              ]}
            />,
            "If you run it from a vehicle, use the DC input (12 to 48 volts) rather than an inverter: converting 12V to mains and back wastes power. Starlink also sells a USB-C cable for 100W USB-C PD power banks and chargers.",
          ],
        },
        {
          heading: "Starlink Mini or Standard Starlink?",
          body: [
            <Table
              key="vs"
              head={["", "Starlink Mini", "Standard Starlink kit"]}
              rows={[
                ["Router", "Built into the dish", "Separate router box"],
                ["Portability", "Backpack-sized, about 1.1 kg", "Larger dish, meant for a fixed mount"],
                ["Power", "Low, runs on 12V DC", "Higher, usually mains power"],
                ["Best for", "Travel, boats, backup", "A household that stays put"],
              ]}
            />,
            <>
              If you already have broadband and only need better Wi-Fi coverage at home, a satellite dish is the wrong tool. See our{" "}
              <a href="/best-mesh-wifi-systems-2026" className={link}>mesh Wi-Fi guide</a>.
            </>,
          ],
        },
        {
          heading: "What the spec sheet does not tell you",
          body: [
            "The plan matters as much as the hardware. Starlink sells different service plans for fixed and mobile use, and what you can do on the move depends on the plan you choose. Read the current plan terms on Starlink's site before you buy the kit.",
            "The Mini has a 110-degree field of view and a small surface, so trees, roofs and canyon walls cause more dropouts than on a bigger dish. Use the Starlink app's obstruction check before you settle on a spot.",
            "Wi-Fi 5 is fine for a few laptops and phones. For a large house with many people streaming, connect the Mini to a separate router or mesh system through its Ethernet port.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "The listing should say Starlink Mini Kit, sold new.",
            "Confirm Starlink service is available where you will use it, and which plan you need.",
            "Check what is in the box: kickstand, DC cable and power supply. The USB-C power cable may be sold separately.",
            "Plan a mount: the kickstand is for the ground or a table, not for a moving vehicle.",
          ],
        },
      ]}
      faqTitle="STARLINK Mini Kit questions"
      faq={[
        { q: "Does the Starlink Mini need a subscription?", a: "Yes. You need an active Starlink service plan. The kit alone does not connect to the internet." },
        { q: "Can the Starlink Mini run from a car?", a: "Yes. It accepts 12 to 48V DC, so it can run from a vehicle's 12V supply with the right cable, or from a portable power station." },
        { q: "How much power does it use?", a: "Starlink rates it at 25 to 40 watts on average." },
        { q: "Is it waterproof?", a: "It is rated IP67 with the cable and plug fitted, and for temperatures from -30 to 50°C." },
      ]}
      products={["STARLINK Mini Kit"]}
      dealBox={{ productName: "STARLINK Mini Kit", href: URL }}
    />
  );
}
