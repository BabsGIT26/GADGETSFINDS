import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/macbook-neo-13-article";
const ASIN = "B0GR6BVYS5";
const URL = ali(ASIN);
const SEO_TITLE = "MacBook Neo 13: Who Should Buy It";
const TITLE = "MacBook Neo 13-inch: A18 Pro, 8GB Memory and Who Should Buy It";
const DESCRIPTION =
  "MacBook Neo 13-inch with the A18 Pro, 8GB memory, and a 256GB SSD: display, ports, battery, and when a MacBook Air is the better buy. Check today's price.";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: 'laptop',
    asin: ASIN,
  })), robots: { index: false, follow: true } };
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
      eyebrow="Laptops"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topCta={false}
      labels={{ bestFor: "Made for", why: "What's inside", skip: "Pass on it if" }}
      topics={["computing"]}
      answer="The MacBook Neo is Apple's cheap laptop, and it knows it. An A18 Pro chip from the iPhone family, 8GB of memory and a 256GB drive make a good machine for essays, slides and streaming, and a frustrating one for anything bigger. I like it for a student on a budget. I wouldn't hand one to someone who edits video or lives in forty browser tabs."
      image={{ src: illustrationPath("laptop"), alt: "Apple MacBook Neo 13-inch", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="Students and light users who can live with 8GB and cloud storage"
      glance={[
        ["Chip", "A18 Pro, 6-core CPU (2 performance, 4 efficiency), 5-core GPU"],
        ["Memory", "8GB unified, no other option"],
        ["Storage", "256GB here; 512GB adds Touch ID"],
        ["Screen", "13.0-inch IPS, 2408 x 1506, 219 ppi, 500 nits, sRGB"],
        ["Battery", "36.5 Wh; Apple says 16 hours of video, 11 of web"],
        ["Ports", "USB 3 (10Gb/s), USB 2 (480Mb/s), headphone jack"],
        ["Weight", "2.7 lb, 0.50 in thick"],
      ]}
      why={[
        "Apple's spec sheet lists a 1080p camera, Wi-Fi 6E, Bluetooth 6, dual speakers and a 20W adapter, and says the body is recycled aluminum. Colors are Silver, Blush, Citrus and Indigo.",
        "Rtings, which bought a 512GB unit to test, says the keyboard has no backlight and calls the screen low on contrast. They also found the Neo is fanless and can throttle on long, complex jobs. Those are real points to weigh, and they aren't in Apple's marketing.",
      ]}
      skip={[
        "You edit video, run virtual machines or keep a big browser session open all day. 8GB can't be increased.",
        "You need more than one external monitor. The Neo supports one display.",
        "You type in the dark. No backlit keys, per Rtings.",
      ]}
      sections={[
        {
          heading: "Is 8GB enough?",
          body: [
            "For most of what this laptop is aimed at, yes. Documents, slides, a browser, Zoom, Spotify: fine. Rtings' verdict is that it handles productivity and even light photo and video work, but struggles with heavy multitasking.",
            "I think the honest rule is this. If you can't picture your work today needing more than a browser and an office suite, 8GB is okay. If you're even a little unsure, you're the person who ends up wishing for 16GB, and there's no way to add it.",
          ],
        },
        {
          heading: "What the A18 Pro means in practice",
          body: [
            "It's an iPhone-family chip: two performance cores, four efficiency cores, a 5-core GPU and a 16-core Neural Engine, with 60GB/s of memory bandwidth. Compare that with the M5's 153GB/s in the Air. The Neo isn't slow. It's just built for lighter work, and when you push it, the memory and the lack of a fan are what you'll hit first.",
          ],
        },
        {
          heading: "The two USB-C ports are not twins",
          body: [
            "One is USB 3 at up to 10Gb/s, and it also does DisplayPort. The other is USB 2 at 480Mb/s and only really suits a keyboard dongle or a charger. Apple says it drives one external display at up to 4K and 60Hz.",
          ],
          bullets: [
            "Monitor or fast drive: use the USB 3 port.",
            "Charging: either one works.",
            "Need three things connected at once? Budget for a small hub.",
          ],
        },
        {
          heading: "256GB or 512GB",
          body: [
            "Same chip and same 8GB either way. The difference is storage and Touch ID.",
            <Table
              key="tiers"
              head={["", "256GB Neo", "512GB Neo"]}
              rows={[
                ["Memory", "8GB", "8GB"],
                ["Touch ID", "No", "Yes"],
                ["Works best when", "Your files sit in iCloud, Google Drive or a school account", "You keep photos, music or offline video on the machine"],
              ]}
            />,
            "Rtings notes Touch ID only comes on the 512GB, so the cheapest Neo uses a password every time. I'd weigh that more than the extra storage if the laptop is shared or you're signing in constantly.",
          ],
        },
        {
          heading: "Neo or something else",
          body: [
            <>
              If 16GB, a backlit keyboard and Thunderbolt matter, head to the{" "}
              <a href="/macbook-neo-vs-air-m5" className={link}>Neo vs Air comparison</a>{" "}
              or the{" "}
              <a href="/best-macbooks-2026" className={link}>MacBook Air in our MacBook guide</a>.
              Rtings calls the Air the better pick for anything heavier, mentioning its better display, bigger trackpad, backlit keyboard and longer battery.
            </>,
            "The Neo is still the cheaper way in. Just be honest about whether you're shopping on price alone or on what you'll need in four years.",
          ],
        },
        {
          heading: "Listing checks",
          bullets: [
            "256GB and 8GB, sold new.",
            "Neither memory nor storage can be added later.",
          ],
        },
      ]}
      faqTitle="Neo, quickly"
      faq={[
        { q: "Is it good for school?", a: "Yes, for writing, slides, research and video calls. Apple rates the battery at up to 16 hours of video. Rtings measured nearly 12 hours of video playback, which is still a full school day." },
        { q: "Why no Touch ID on this one?", a: "Apple only fits it on the 512GB model. The 256GB version relies on a password." },
        { q: "Can I upgrade it later?", a: "No. Memory and the SSD are fixed." },
        { q: "Does it have a fan?", a: "No. That keeps it silent, but sustained heavy work can make it slow down." },
      ]}
      products={["Apple 2026 MacBook Neo 13-inch, A18 Pro, 8GB, 256GB"]}
      dealBox={{ productName: "MacBook Neo 13-inch", href: URL }}
    />
  );
}
