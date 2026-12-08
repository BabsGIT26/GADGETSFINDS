import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/ipad-pro-13-m5";
const URL = "https://www.amazon.com/dp/B0FWD1MS82?tag=gadgetsfindswebsite-20";
const SEO_TITLE = "iPad Pro 13-inch (M5, 256GB): Who Should Buy It";
const DESCRIPTION =
  "Who the 256GB 13-inch iPad Pro with M5 suits, what the base storage tier leaves out, and the accessories most buyers add. Check today's price on Amazon.";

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
      updated="December 8, 2026"
      topics={["mobile", "computing"]}
      answer="Buy the 256GB 13-inch iPad Pro if the screen is the point: drawing, photo editing, or reading and annotating large documents. The base storage tier is a real compromise, though. It has fewer CPU cores and less memory than the 1TB and 2TB models, and most people will spend extra on a keyboard, a pencil and a faster charger. If you mainly browse and stream, a cheaper iPad does the same job."
      image={{ src: illustrationPath("tablet"), alt: "Illustration of a 13-inch tablet" }}
      cta={{ href: URL, note: "13-inch, M5, 256GB, Wi-Fi, Space Black. Check that the listing is new, not renewed." }}
      bestFor="Artists, photo editors and note-takers who want the largest iPad screen"
      glance={[
        ["Screen", "13-inch tandem OLED, 2752 x 2064, 10-120Hz"],
        ["Chip (256GB tier)", "M5 with a 9-core CPU, 10-core GPU, 12GB memory"],
        ["Thickness and weight", "5.1 mm; 579 g (Wi-Fi model)"],
        ["Port", "One Thunderbolt / USB 4 port"],
        ["In the box", "Tablet, USB-C cable, 20W adapter"],
      ]}
      why={[
        "The 13-inch tandem OLED is the reason this tablet exists. It is the biggest, highest-contrast screen Apple puts in an iPad, and at 5.1 mm it is still light enough to hold in one hand for reading. For drawing and photo work, screen size matters more than raw chip speed, and the M5 has far more headroom than those apps need today.",
      ]}
      skip={[
        "Skip it if the tablet will mostly be used for video, web and email. You would be paying for a screen and a chip you rarely use. Skip the 256GB tier specifically if you record or edit long 4K video on the device; that work needs more storage than this model has.",
      ]}
      sections={[
        {
          heading: "What the 256GB tier gives up",
          body: [
            "Apple splits the iPad Pro line by storage, and the split is about more than space. According to Apple's specs, the 256GB and 512GB models get a 9-core CPU and 12GB of memory, while the 1TB and 2TB models get a 10-core CPU, 16GB of memory and the option of nano-texture glass. For drawing, notes and photo edits, the lower tier is not a bottleneck. For heavy multitrack video or large 3D files, it can be.",
            "Storage is the tighter limit. Apps, offline video and a photo library fill 256GB faster than most people expect, and the storage cannot be upgraded later. If you plan to keep this iPad for five years, decide now whether your files live in the cloud or on the device.",
          ],
        },
        {
          heading: "The real cost: what most buyers add",
          body: [
            "The box has the tablet, a cable and a 20W adapter. The extras below are not required, but they are what turns this into the laptop replacement or drawing tablet it is marketed as. Compare the total, not just the tablet price.",
            <Table
              key="extras"
              head={["Add-on", "Why people buy it", "Can you skip it?"]}
              rows={[
                ["Apple Pencil Pro", "Drawing, handwriting and marking up PDFs", "Yes, if you only type and watch"],
                ["Magic Keyboard", "Typing, a trackpad, and a second USB-C port for charging", "Yes; any Bluetooth keyboard works for basic typing"],
                ["60W or faster USB-C charger", "Apple quotes fast charging only with a higher-wattage adapter than the 20W one included", "Yes, if overnight charging is fine"],
                ["A case", "The aluminum shell is thin and the screen is large", "Only if it never leaves the desk"],
              ]}
            />,
          ],
        },
        {
          heading: "13-inch or 11-inch?",
          body: [
            "The 13-inch model is better for split-screen work, drawing at a larger scale and reading full-page PDFs without zooming. The 11-inch is easier to hold in bed and to carry in a small bag. If the tablet will live on a desk or in a backpack, pick the 13-inch. If you will hold it for hours at a time, try both sizes in a store first.",
            <>
              Not sure you need a Pro at all? Our{" "}
              <a href="/best-cheap-tablets-under-150" className={link}>cheap tablets guide</a>{" "}
              covers tablets for streaming and reading, and our{" "}
              <a href="/best-macbooks-2026" className={link}>MacBook guide</a>{" "}
              is the better place to start if a keyboard is the main way you will use it.
            </>,
          ],
        },
        {
          heading: "One port: plan for it",
          body: [
            "There is a single Thunderbolt / USB 4 port. It is fast, and it can drive an external display, but you cannot charge, connect an SSD and use a monitor at the same time without a hub or the Magic Keyboard's pass-through port. If you edit photos from a camera card, budget for a USB-C card reader or hub.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "The listing should say 13-inch, M5, 256GB and Wi-Fi. Cellular models cost more and weigh slightly more.",
            "Make sure it is sold new. Renewed iPads appear in the same search results.",
            "The Apple Pencil Pro is the current pencil for this model; older pencils may not pair. Check compatibility on Apple's site.",
            "Recheck the live price on Amazon. It changes often.",
          ],
        },
      ]}
      faqTitle="iPad Pro 13-inch (M5) questions"
      faq={[
        { q: "Is the 256GB iPad Pro enough?", a: "For drawing, notes, documents and streaming, yes. For storing large video projects on the device, no. Choose 512GB or more, or plan to work from an external drive." },
        { q: "What is different on the 1TB and 2TB models?", a: "Apple lists a 10-core CPU and 16GB of memory for those tiers, plus the option of nano-texture glass. The 256GB model has a 9-core CPU and 12GB." },
        { q: "Does it come with a fast charger?", a: "No. A 20W adapter is in the box. Apple quotes its fast-charge figure with a higher-wattage USB-C adapter, sold separately." },
        { q: "Can it replace a laptop?", a: "For writing, email and photo editing, often yes, with a keyboard. For desktop apps that are not on iPadOS, no. A MacBook is simpler if a keyboard is the main way you work." },
      ]}
      products={["Apple iPad Pro 13-inch (M5, 256GB)"]}
      dealBox={{ productName: "iPad Pro 13-inch (M5, 256GB)", href: URL }}
    />
  );
}
