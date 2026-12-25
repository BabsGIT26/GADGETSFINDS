import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/starlink-mini-kit";
const ASIN = "B0DH3PLZ6N";
const URL = ali(ASIN);
const SEO_TITLE = "STARLINK Mini Kit: Who It Suits and How to Power It";
const DESCRIPTION =
  "STARLINK Mini Kit: who it suits, how long it runs on a power station, what the service plan means, and when a Standard Starlink or home mesh Wi-Fi is the better buy.";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "gadget" })), robots: { index: false, follow: true } };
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
      updated="December 2026"
      topics={["home", "travel"]}
      topCta={false}
      labels={{ why: "Why the Mini, not the big dish", skip: "Not for you if", bestFor: "Made for" }}
      answer="The Mini is a travel dish. That's the whole pitch. It's small enough for a backpack, it has the Wi-Fi router built in, and it sips power compared with the bigger Starlink kits. If your internet needs are at a fixed address, I'd look at the Standard kit or a wired line first. And remember the kit doesn't come with service: you pay Starlink separately for a plan."
      image={{ src: illustrationPath("gadget"), alt: "Illustration of a compact satellite dish" }}
      cta={{ href: URL, asin: ASIN, note: "Hardware only. Starlink service is bought from Starlink." }}
      bestFor="vans, boats, cabins and trips where nothing else gets a signal"
      glance={[
        ["Size and weight", "298.5 x 259 x 38.5 mm, 1.10 kg (1.16 kg with kickstand)"],
        ["Power", "25 to 40 W average, 12 to 48 V DC input"],
        ["Wi-Fi", "Wi-Fi 5, dual-band, up to 128 devices, about 112 m² coverage"],
        ["Field of view", "110 degrees"],
        ["Weather", "IP67 with the DC cable and plug fitted, -30 to 50 C"],
      ]}
      why={[
        "I'd call this a Starlink for people who move. Everything is in one flat panel, so there's no separate router to carry and no motor to pack. Starlink's own spec sheet puts the average draw at 25 to 40 W, which is why a mid-size power station can keep it going for a working day.",
        "The Verge's Thomas Ricker, who works remotely from a Sprinter van, said the Mini used less than half the energy of his larger Standard Actuated dish and router. His speed table is worth a look too: roughly 74 Mbps average download on the Mini at home, against about 148 on the bigger dish, and about 155 with the Mini on a van roof.",
      ]}
      skip={[
        "It's the wrong buy for a house that has good fiber or cable. It's also a poor choice under thick trees. The Mini's 110 degree field of view is narrow, and The Verge's review makes the same point: trees are the enemy.",
      ]}
      sections={[
        {
          heading: "Power math, since that's what everybody asks",
          body: [
            "Take the usable watt-hours of your battery and divide by the draw. I knocked about 15% off for conversion losses. These are my estimates, not measured figures, and cold weather or snow melt can push consumption up.",
            <Table
              key="runtime"
              head={["Battery", "At 25 W", "At 40 W"]}
              rows={[
                ["256 Wh", "about 8.5 hours", "about 5.5 hours"],
                ["500 Wh", "about 17 hours", "about 10.5 hours"],
                ["1,000 Wh", "about 34 hours", "about 21 hours"],
              ]}
            />,
            "Feed it DC where you can. From a vehicle, a 12 V supply into the DC input avoids the inverter losses you'd get by going up to mains and back down. For a power bank you need 100 W USB-C PD (20 V, 5 A minimum) plus Starlink's USB-C to barrel cable, which is a separate accessory. The Verge made the same complaint about that cable.",
          ],
        },
        {
          heading: "Mini vs the Standard kit",
          body: [
            "Roughly: the Mini wins on weight, power draw and setup, and the Standard kit wins on raw speed. For one person working from a van I'd take the Mini without much thought. For a family at a rural property, I'd go Standard.",
            <Table
              key="vs"
              head={["", "Mini", "Standard kit"]}
              rows={[
                ["Router", "Built in", "Separate box"],
                ["Moves easily", "Yes, 1.1 kg", "No, meant to stay mounted"],
                ["Power", "25 to 40 W", "More; Ricker measured over double"],
                ["Orientation", "Manual, with app help", "Motorized on some versions"],
              ]}
            />,
            <>
              If what you actually need is better Wi-Fi inside a house that already has an internet line, don't buy a dish. Read the{" "}
              <a href="/best-mesh-wifi-systems-2026" className={link}>mesh Wi-Fi guide</a> instead.
            </>,
          ],
        },
        {
          heading: "Things that trip people up",
          body: [
            "The plan. Starlink offers different plans for fixed and mobile use, and the terms change, so read the current page on Starlink's site before ordering the hardware.",
            "Weatherproofing has a catch. Starlink's sheet rates it IP67 only with the DC cable and plug installed, and says it's no longer IP67 with a standard RJ45 cable. If you want Ethernet to your own router in the rain, think about that.",
            "The kickstand is for a table or the ground. Ricker noted the Mini is so light it might blow away. On a roof you want a proper mount.",
          ],
        },
        {
          heading: "Listing check",
          bullets: [
            "It should read Starlink Mini Kit and ship new.",
            "In the box per Starlink: the dish with built-in Wi-Fi, kickstand, pipe adapter and flat mount, a 15 m DC cable and a power supply.",
            "Check that Starlink service covers the region you'll actually use it in.",
          ],
        },
      ]}
      faqTitle="Questions I'd ask first"
      faq={[
        { q: "Do I have to pay for service?", a: "Yes. The kit alone gets you nowhere. You need an active Starlink plan." },
        { q: "Can I run it from my car?", a: "It takes 12 to 48 V DC, so yes, with the right cable. Starlink's spec sheet lists the input as 12 to 48 V at 60 W." },
        { q: "Does it work in the rain?", a: "The sheet lists IP67 with the DC cable and plug installed and an operating range of -30 to 50 C. Keep that cable setup in mind." },
        { q: "Is the built-in Wi-Fi enough for a house?", a: "Starlink says up to 112 m² and 128 devices. For a bigger place, I'd plug the Mini's Ethernet port into your own router or mesh system." },
      ]}
      products={["STARLINK Mini Kit"]}
      dealBox={{ productName: "STARLINK Mini Kit", href: URL }}
    />
  );
}
