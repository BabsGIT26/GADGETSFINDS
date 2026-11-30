import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { LivePrice } from "@/components/common/AmazonMedia";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { CTA } from "@/lib/layout";

const PATH = "/macbook-neo-vs-air-m5";
const SEO_TITLE = "MacBook Neo vs Air M5: Which to Buy";
const TITLE = "MacBook Neo 13 vs MacBook Air 13 (M5): Which Should You Buy?";
const DESCRIPTION =
  "MacBook Neo 13 (A18 Pro, 8GB) versus MacBook Air 13 with M5: compare memory, ports, and display, then see who should buy which. Check today's price on Amazon.";

const NEO_ASIN = "B0GR6BVYS5";
const AIR_ASIN = "B0GR19X8DC";
const NEO_URL = "https://link.amazon/B05zjvyJZ";
const AIR_URL = "https://link.amazon/B07ZLj0pp";

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "laptop",
});
}

function PriceAndLink({ href, asin, label }: { href: string; asin: string; label: string }) {
  return (
    <div className="my-4">
      <LivePrice url={href} asin={asin} className="mb-3" />
      <a href={href} rel="nofollow sponsored noopener noreferrer" className={CTA}>
        {label}
      </a>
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
      updated="November 29, 2026"
      showSourceNote
      topics={["computing"]}
      answer="Buy the MacBook Air 13 with the M5 chip if you want more memory, two Thunderbolt ports, and a slightly larger display. Buy the MacBook Neo 13 if you want Apple's smaller, cheaper 13-inch Mac and 8GB of memory plus 256GB of storage are enough for school, writing, and browsing."
      image={{
        src: illustrationPath("laptop"),
        alt: "MacBook Neo 13 and MacBook Air 13 comparison",
        tight: true,
        photos: [
          { asin: NEO_ASIN, alt: "Apple MacBook Neo 13" },
          { asin: AIR_ASIN, alt: "Apple MacBook Air 13 with M5" },
        ],
      }}
      bestFor="People choosing between Apple's 13-inch Neo and the 13-inch MacBook Air with M5"
      glance={[
        ["Neo chip", "A18 Pro, 6-core CPU, 5-core GPU"],
        ["Air chip (this guide)", "Apple M5"],
        ["Neo memory / storage", "8GB unified / 256GB SSD on the common listing"],
        ["Air memory / storage", "16GB / 512GB on the listing we track"],
        ["Neo display", "13-inch Liquid Retina, 2408 x 1506, 500 nits"],
        ["Air display", "13.6-inch Liquid Retina, 2560 x 1664"],
        ["Neo ports", "USB-C (USB 3) + USB-C (USB 2) + headphone jack"],
        ["Air ports", "MagSafe 3, two Thunderbolt 4, headphone jack"],
      ]}
      why={[
        "These two laptops sit next to each other in Apple's 2026 lineup, but they are not the same computer. The Neo uses an A18 Pro, the same chip family Apple uses in recent iPhones, with 8GB of unified memory on the 256GB model. The Air uses an M-series chip, ships in configurations with more memory, and keeps the MagSafe and Thunderbolt layout people expect from a MacBook Air.",
        "This comparison uses manufacturer specs and the exact Amazon listings we link. We did not lab-test either laptop. Live prices come from Amazon and can change; use the time stamp on each price.",
      ]}
      skip={[
        "You need HDMI, an SD card slot, or a 14- or 16-inch XDR display. That is a MacBook Pro, covered in our MacBook buying guide.",
        "You already know you need 16GB or more and two external displays. Skip the 256GB Neo and go straight to the Air or a Pro.",
      ]}
      sections={[
        {
          heading: "The short difference",
          body: [
            "Think of the Neo as the lowest-cost way into a 13-inch Mac. The A18 Pro is rated by Apple for documents, browsing, calls, and streaming. Memory bandwidth on the Neo is listed at 60GB/s, and the 256GB model does not offer a 16GB option. Storage and memory are soldered.",
            "The MacBook Air 13 with M5 is the everyday thin-and-light Mac in the same size class. It is fanless, so it stays silent, and the listing we track is a 16GB / 512GB configuration. It can drive two external displays. Fast charging on the Air needs a 70W or higher USB-C charger; the US box may include a smaller adapter.",
          ],
        },
        {
          heading: "Display, size, and battery (Apple's ratings)",
          body: [
            "The Neo's 13-inch Liquid Retina panel is 2408 by 1506, 219 pixels per inch, and 500 nits, in the sRGB range. Apple lists the 36.5-watt-hour battery at up to 16 hours of video or 11 hours of wireless web, and the laptop is about 2.7 pounds and 0.50 inch thick. The box includes a 20W USB-C adapter.",
            "The Air 13 uses a 13.6-inch Liquid Retina panel at 2560 by 1664. Apple rates that 13-inch Air at up to 18 hours of video. If you want the exact weight, watt-hours, and adapter in the box, confirm them on the listing, because Apple sells more than one Air configuration.",
          ],
        },
        {
          heading: "Ports and external displays",
          body: [
            "The Neo has two USB-C ports, and they are not equal. One is USB 3 (up to 10Gb/s) and supports charging and DisplayPort. The other is USB 2 (up to 480Mb/s) and charges. There is a 3.5mm headphone jack. Apple says the Neo can drive one external display at up to 4K and 60Hz while the built-in screen stays on.",
            "The Air in our MacBook guide has MagSafe 3, two Thunderbolt 4 ports, and a headphone jack. It supports up to two external displays. If you regularly plug in a dock, a display, and a drive at the same time, the Air's Thunderbolt ports are the practical difference, not the screen size.",
          ],
        },
        {
          heading: "Who should buy the MacBook Neo 13",
          body: [
            "Choose the Neo if the job is school, writing, slides, browsing, and streaming, and 8GB plus 256GB will cover your files (with iCloud or another drive for overflow). Silver, Blush, Citrus, and Indigo are color options on the same computer. The 256GB Neo does not have Touch ID; Apple reserves Touch ID for the 512GB Neo.",
            <>
              For a longer look at this model alone, see our{" "}
              <a href="/macbook-neo-13-article" className={link}>
                MacBook Neo 13 guide
              </a>
              .
            </>,
          ],
        },
        {
          heading: "Who should buy the MacBook Air 13 (M5)",
          body: [
            "Choose the Air if you want more memory, more storage, Thunderbolt, MagSafe, and a slightly larger display, and you are willing to pay more for that. It is the better default for office work that keeps many apps open, light photo editing, and a desk with one or two monitors.",
            <>
              The Air and the 14- and 16-inch MacBook Pro sit together in our{" "}
              <a href="/best-macbooks-2026" className={link}>
                best MacBook guide for 2026
              </a>
              .
            </>,
          ],
        },
        {
          heading: "Check today's prices",
          body: [
            "Amazon prices on both listings move. The figures below come from Amazon's data, with the time we fetched them. If a price is missing, the data is stale or Amazon did not return one, and the button still goes to the listing.",
            <PriceAndLink key="neo" href={NEO_URL} asin={NEO_ASIN} label="Check the MacBook Neo 13 on Amazon" />,
            <PriceAndLink key="air" href={AIR_URL} asin={AIR_ASIN} label="Check the MacBook Air 13 (M5) on Amazon" />,
          ],
        },
        {
          heading: "Check these on the listing",
          bullets: [
            "Match the chip, memory, and storage to the configuration you want. Do not rely on the product name alone.",
            "Prefer a listing sold new, not Renewed, unless you are deliberately buying renewed.",
            "On the Neo, confirm whether the model includes Touch ID. The 256GB model does not.",
            "Memory and storage cannot be upgraded later on either laptop.",
          ],
        },
      ]}
      faqTitle="MacBook Neo vs Air questions"
      faq={[
        {
          q: "Is the MacBook Neo just a cheaper MacBook Air?",
          a: "No. The Neo uses an A18 Pro chip and, on the common 256GB listing, 8GB of memory and mixed USB-C ports. The Air uses an M-series chip, Thunderbolt, and MagSafe, and the configuration we track has 16GB of memory.",
        },
        {
          q: "Can the MacBook Neo run the same apps as the Air?",
          a: "Both run macOS apps written for Apple silicon. The difference is headroom: the Neo's 8GB and 60GB/s memory bandwidth are aimed at documents, browsing, and streaming, not at heavy creative work.",
        },
        {
          q: "Which one is better for students?",
          a: "The Neo can be enough for writing, slides, and a browser if 8GB and 256GB are realistic for your files. Pick the Air if you keep more apps open, store files on the laptop, or want Thunderbolt and Touch ID on the configuration you buy.",
        },
        {
          q: "Should I buy a MacBook Pro instead?",
          a: "Yes, if you need HDMI, an SD slot, or an XDR display, or you export long video timelines. Those models are in our MacBook buying guide, not on this page.",
        },
      ]}
      products={[
        "Apple MacBook Neo 13-inch (A18 Pro, 8GB, 256GB)",
        "Apple MacBook Air 13-inch (M5, 16GB, 512GB)",
      ]}
    />
  );
}
