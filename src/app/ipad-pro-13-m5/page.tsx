import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/ipad-pro-13-m5";
const ASIN = "B0FWD1MS82";
const URL = ali(ASIN);
const SEO_TITLE = "iPad Pro 13-inch (M5, 256GB): Who Should Buy It";
const DESCRIPTION =
  "Who the 256GB 13-inch iPad Pro with M5 suits, what the base storage tier leaves out, and the accessories most buyers add. Check today's price on AliExpress.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "tablet" });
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
      eyebrow="Tablets"
      title="iPad Pro 13-inch (M5, 256GB): Who Should Buy It, and What the Base Model Leaves Out"
      description={DESCRIPTION}
      updated="December 2026"
      topCta={false}
      labels={{ bestFor: "Fits", why: "What you're paying for", skip: "Wrong tablet if" }}
      topics={["mobile", "computing"]}
      answer="Get this one if the screen is the whole reason you want an iPad Pro: drawing, retouching photos, reading big PDFs with a pencil in your hand. Just be clear about what 256GB means here. It's the 9-core, 12GB version of the M5, and the 10-core chip with 16GB doesn't show up until you reach 1TB. If you mostly stream and browse, I'd save the money and buy a regular iPad."
      image={{ src: illustrationPath("tablet"), alt: "Illustration of a 13-inch tablet" }}
      cta={{ href: URL, asin: ASIN, note: "13-inch, M5, 256GB, Wi-Fi, Space Black. Check that the listing is new, not renewed." }}
      bestFor="Illustrators, photo editors and heavy note-takers who want the biggest iPad panel"
      glance={[
        ["Screen", "13-inch tandem OLED, 2752 x 2064 at 264 ppi, 10 to 120Hz"],
        ["Chip at 256GB", "M5, 9-core CPU (3 performance, 6 efficiency), 10-core GPU, 12GB memory"],
        ["Size", "5.1 mm thick, 579 g for the Wi-Fi model"],
        ["Battery", "38.99 Wh; Apple rates it at up to 10 hours of web or video"],
        ["Port", "One Thunderbolt / USB 4 (up to 40Gb/s)"],
        ["In the box", "Tablet, 1 m USB-C cable, 20W adapter"],
      ]}
      why={[
        "It's the display. A 13-inch tandem OLED panel that Apple rates at 1000 nits full-screen for SDR and 2,000,000:1 contrast, in a slab only 5.1 mm thick. Nothing else Apple sells draws or reads as well.",
        "The M5 is almost beside the point. I doubt Procreate, Lightroom or Notability come close to using it, so I wouldn't pay extra for chip speed. Pay for the glass.",
      ]}
      skip={[
        "You mostly watch video, browse and answer email. That's an expensive way to do it, and a cheaper iPad handles all of it.",
        "You shoot and cut long 4K video on the tablet itself. 256GB goes quickly, and you can't add storage later.",
      ]}
      sections={[
        {
          heading: "The 256GB model is a slightly different tablet",
          body: [
            "Apple's spec sheet splits the M5 iPad Pro by storage, and most reviews skip over it. The 256GB and 512GB models have a 9-core CPU (3 super cores, 6 efficiency) and 12GB of unified memory. The 1TB and 2TB models get a 10-core CPU (4 super cores), 16GB and the nano-texture glass option.",
            "For sketching, notes and photo work, that gap won't show up day to day. Where it bites is memory-hungry projects. Drawing apps tend to limit layer counts by canvas size and RAM, and a multi-camera video edit will want every gigabyte it can get.",
            "The nano-texture point matters more than people expect. If you draw near a bright window or under office lighting, matte glass is the upgrade I'd care about, and you can't get it on this tier. Glossy glass plus a screen protector is the compromise.",
          ],
        },
        {
          id: "storage",
          heading: "Storage is the real limit",
          body: [
            "Offline downloads, a photo library and a handful of big creative apps fill 256GB faster than you'd guess. There's no card slot. The one USB-C port supports Thunderbolt / USB 4 speeds, so an external SSD is a reasonable fix, but it's one more thing to carry.",
            "If you keep work in iCloud or a drive and treat the iPad as a window onto it, 256GB is fine. If you want everything on the device for five years, step up to 512GB. I'd rather do that than buy this tier and fight it.",
          ],
        },
        {
          heading: "What the box doesn't include",
          body: [
            "You get the tablet, a cable and a 20W adapter. That's it. Most people end up adding some of this:",
            <Table
              key="extras"
              head={["Add-on", "What it's for", "Could you skip it?"]}
              rows={[
                ["Apple Pencil Pro", "Squeeze, barrel roll and haptic feedback on top of the basics", "Yes, if you never draw or annotate"],
                ["Apple Pencil (USB-C)", "Cheaper, works with hover on this iPad per Apple's compatibility page", "Maybe. Apple's spec page lists tilt sensitivity but not pressure sensitivity, which matters for illustration"],
                ["Magic Keyboard", "Function row, big trackpad, and a USB-C port for pass-through charging", "Yes, any Bluetooth keyboard types fine"],
                ["A 60W charger", "Apple's 50% in about 30 minutes figure assumes a 60W or higher adapter, not the 20W one", "Yes, if you charge overnight"],
                ["A case or screen protector", "A 5.1 mm aluminum slab with a big glass front is easy to damage", "Only if it never leaves the desk"],
              ]}
            />,
            "Add it up before you decide. A Magic Keyboard and a Pencil Pro can cost a good fraction of the tablet again, and that's the number to compare against a MacBook.",
          ],
        },
        {
          heading: "13-inch or 11-inch",
          body: [
            "I'd take the 13 for drawing and for any work with two apps side by side. iPadOS 26's windowing makes the extra space useful in a way it wasn't a couple of years ago. The 11-inch wins on carrying and one-handed reading in bed.",
            "At 579 g, the 13-inch is lighter than most 13-inch laptops by a long way, but it's still a lot to hold up at arm's length. If you read lying down, hold a friend's before you commit.",
            "AppleInsider's reviewer put it bluntly: if you own the M4 13-inch, there's nothing here for you. I agree. The M5 is a small step, so it's an upgrade for people on older iPads, not on last year's.",
          ],
        },
        {
          heading: "Where it sits next to our other guides",
          body: [
            <>
              If you're only reading and streaming, our{" "}
              <a href="/best-cheap-tablets-under-150" className={link}>cheap tablets guide</a>{" "}
              is the saner place to start. And if you really want a keyboard-first machine, the{" "}
              <a href="/best-macbooks-2026" className={link}>MacBook guide</a>{" "}
              covers laptops that run full desktop software, which iPadOS still doesn't.
            </>,
          ],
        },
        {
          heading: "Listing checks",
          bullets: [
            "Look for 13-inch, M5, 256GB, Wi-Fi in the title. Cellular models differ in weight and cost.",
            "Make sure it says new. Renewed units show up in the same results.",
            "The live price changes often, so check it on the product page.",
          ],
        },
      ]}
      faqTitle="Quick answers"
      faq={[
        { q: "Is 256GB enough?", a: "For drawing, notes, PDFs and streaming, yes. For long video projects stored on the device, no. Get 512GB or work off an external SSD." },
        { q: "Why does Apple give the 1TB model a faster chip?", a: "It's how Apple tiers the line: 1TB and 2TB get a 10-core CPU and 16GB of memory, the lower tiers get 9 cores and 12GB. It's in the spec sheet, and it's a way of nudging people to the expensive models." },
        { q: "Will my old Apple Pencil work?", a: "Only the Apple Pencil Pro and the Apple Pencil (USB-C) are listed for this model. A first or second-generation Pencil won't pair." },
        { q: "Can it replace my laptop?", a: "For writing, email and photo edits, often. For desktop-only apps, no. If a keyboard is how you'll mostly work, a MacBook is the simpler buy." },
      ]}
      products={["Apple iPad Pro 13-inch (M5, 256GB)"]}
      dealBox={{ productName: "iPad Pro 13-inch (M5, 256GB)", href: URL }}
    />
  );
}
