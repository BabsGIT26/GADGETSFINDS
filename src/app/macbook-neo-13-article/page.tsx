import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/macbook-neo-13-article";
const URL = "https://link.amazon/B05zjvyJZ";
const ASIN = "B0GR6BVYS5";
const SEO_TITLE = "MacBook Neo 13: Who Should Buy It";
const TITLE = "MacBook Neo 13-inch: A18 Pro, 8GB Memory and Who Should Buy It";
const DESCRIPTION =
  "MacBook Neo 13-inch with the A18 Pro, 8GB memory, and a 256GB SSD: display, ports, battery, and when a MacBook Air is the better buy. Check today's price.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: 'laptop',
    asin: ASIN,
  });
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
      updated="December 8, 2026"
      showSourceNote={false}
      topics={["computing"]}
      answer="The MacBook Neo 13-inch is Apple's small laptop with an A18 Pro chip, 8GB of unified memory, and a 256GB SSD. Buy it for school, writing, browsing, and streaming."
      image={{ src: illustrationPath("laptop"), alt: "Apple MacBook Neo 13-inch", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="School, writing, browsing, and streaming, if 8GB and 256GB are enough"
      glance={[
        ["Chip", "A18 Pro, 6-core CPU, 5-core GPU"],
        ["Memory", "8GB unified, not upgradeable"],
        ["Storage", "256GB SSD"],
        ["Display", "13-inch Liquid Retina, 2408 by 1506"],
        ["Battery", "Up to 16 hours of video, 11 hours of web"],
        ["Ports", "USB 3 and USB 2, both USB-C, plus a headphone jack"],
      ]}
      why={[
        "Apple built this as the small, cheaper Mac. The A18 Pro has a 6-core CPU (2 performance cores and 4 efficiency cores), a 5-core GPU, a 16-core Neural Engine, and a media engine that decodes AV1. The 13-inch Liquid Retina panel is 2408 by 1506, 219 pixels per inch, and 500 nits, in the sRGB range. A 1080p FaceTime camera, Wi-Fi 6E, and Bluetooth 6 are included.",
        "The body is recycled aluminum, about 2.7 pounds and 0.50 inch thick. Apple rates the 36.5-watt-hour battery at up to 16 hours of video streaming or 11 hours of wireless web, and the box includes a 20W USB-C adapter.",
      ]}
      sections={[
        {
          heading: "What the A18 Pro is for",
          body: [
            "The chip is the same family Apple uses for Apple Intelligence on the iPhone. On this laptop it is enough for documents, a browser with many tabs, video calls, and streaming. It is not a substitute for an M-series MacBook Pro. The memory bandwidth Apple lists is 60GB/s, and every Neo ships with 8GB. There is no 16GB option.",
          ],
        },
        {
          heading: "Ports and the display",
          body: [
            "There are two USB-C ports, and they are not equal. One is USB 3, up to 10Gb/s, and it also does charging and DisplayPort. The other is USB 2, up to 480Mb/s, and it charges. A 3.5mm headphone jack is on the side. The Neo can drive one external display at up to 4K and 60Hz while the built-in screen stays on.",
            "The Liquid Retina panel is bright enough for a desk and a classroom. It is not a mini-LED or OLED screen, so contrast and HDR are not the reason to buy it.",
          ],
        },
        {
          heading: "Who the 256GB Neo is for",
          body: [
            "Buy it for a student or anyone whose files live in iCloud, Google Drive, or a school account. Writing, slides, spreadsheets, and video calls are the job. Silver, Blush, Citrus, and Indigo are the same computer. Pick the color. Do not expect the color to change the chip or the memory.",
            <>
              If you want 16GB of memory, Touch ID, and a brighter everyday Mac, start with the{" "}
              <a href="/macbook-neo-vs-air-m5" className={link}>Neo vs Air comparison</a> or the{" "}
              <a href="/best-macbooks-2026" className={link}>MacBook Air on our MacBook guide</a>.
            </>,
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says 256GB and 8GB, sold new, not Renewed.",
            "The 256GB model does not have Touch ID. The 512GB Neo does.",
            "Memory and storage cannot be added later.",
            "The box includes a 20W USB-C power adapter.",
          ],
        },
        {
          heading: "256GB or 512GB Neo?",
          body: [
            "Both models use the same A18 Pro chip and the same 8GB of memory. The upgrade buys storage and Touch ID, nothing else.",
            <Table
              key="tiers"
              head={["", "256GB Neo", "512GB Neo"]}
              rows={[
                ["Chip and memory", "A18 Pro, 8GB", "A18 Pro, 8GB"],
                ["Storage", "256GB", "512GB"],
                ["Touch ID", "No", "Yes"],
                ["Pick it if", "Files live in the cloud or a school account", "You keep photos, music or offline video on the laptop"],
              ]}
            />,
          ],
        },
        {
          heading: "Is 8GB of memory enough?",
          body: [
            "For a browser, documents, slides, video calls and streaming, 8GB on a Mac is workable, and it is what this laptop is designed for. It becomes the limit when you keep dozens of tabs open next to a video call, edit high-resolution video, or run large creative apps. Memory cannot be added later, so if any of those describe your next few years, the Neo is the wrong Mac.",
          ],
        },
        {
          heading: "Plan your ports",
          bullets: [
            "Use the USB 3 port for an external display or a fast drive; it is the only one that supports a monitor.",
            "Keep the USB 2 port for a mouse, a keyboard dongle or charging.",
            "If you need more than two devices at once, add a small USB-C hub.",
          ],
        },
        {
          heading: "Who should look at a different Mac",
          bullets: [
            "Students in video, design or music production: the 8GB limit will show up quickly in large projects. Look at a MacBook Air or Pro in our MacBook guide.",
            "Anyone who wants to keep the laptop for many years and expects to do more than documents and browsing: more memory is the safer long-term choice.",
            "People who need two external monitors: the Neo drives one.",
            "If none of those apply, the Neo covers school, writing, browsing, streaming and video calls, and its battery life is the main thing you gain over older, cheaper laptops.",
          ],
        },
      ]}
      faqTitle="MacBook Neo 13-inch questions"
      faq={[
        { q: "Is the MacBook Neo good for school?", a: "Yes, if 8GB of memory and 256GB of storage cover your files. The battery rating is up to 16 hours of video or 11 hours of web use, and the laptop weighs about 2.7 pounds." },
        { q: "Does the 256GB MacBook Neo have Touch ID?", a: "No. Apple reserves Touch ID for the 512GB Neo. The 256GB model uses a password for login and Apple Pay." },
        { q: "Can you upgrade the memory or the SSD?", a: "No. 8GB of unified memory and the 256GB SSD are soldered. Buy the size you need." },
        { q: "How many ports does it have?", a: "Two USB-C ports and a headphone jack. One USB-C port is USB 3 and can drive a display. The other is USB 2. It supports one external display up to 4K at 60Hz." },
      ]}
      products={["Apple 2026 MacBook Neo 13-inch, A18 Pro, 8GB, 256GB"]}
      dealBox={{ productName: "MacBook Neo 13-inch", href: URL }}
    />
  );
}
