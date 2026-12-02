import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/macbook-pro-16-proled-m5-max";
const URL = "https://link.amazon/B0dGrr3Aj";
const ASIN = "B0HPMGM3QW";
const SEO_TITLE = "MacBook Pro 16 M5 Max 36GB";
const TITLE = "MacBook Pro 16 M5 Max";
const DESCRIPTION =
  "16.3-inch MacBook Pro with a touch PROLED XDR display, M5 Max, 36GB, and 2TB. $1,000 off, 21%, right now. Check it on Amazon.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "laptop",
    asin: ASIN,
  });
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Laptops"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topics={["computing"]}
      answer="This is the 2026 16.3-inch MacBook Pro in Silver: a touch PROLED XDR display, M5 Max with an 18-core CPU and 32-core GPU, 36GB of memory, and a 2TB SSD. The listing is $1,000 off, 21%, right now."
      image={{ src: illustrationPath("laptop"), alt: "Silver 16.3-inch MacBook Pro with M5 Max", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="Video, 3D, and on-device AI on the touchscreen 16.3-inch MacBook Pro, while this listing is $1,000 off"
      glance={[
        ["Deal", "$1,000 off, 21%, on this listing right now"],
        ["Chip", "M5 Max, 18-core CPU, 32-core GPU, 460GB/s"],
        ["Memory", "36GB unified. This GPU is sold at 36GB only"],
        ["Storage", "2TB SSD. Not upgradeable later"],
        ["Display", "16.3-inch touch PROLED XDR, 3472 × 2266"],
        ["Brightness", "1,000 nits full screen, 2,000 nits peak"],
        ["Battery", "Up to 22 hours of video. 140W adapter in the box"],
        ["Finish", "Silver. Model with the 32-core GPU"],
      ]}
      why={[
        "The price drop is $1,000 off, which is 21% on this Silver listing. Open the page and confirm the cut is still there before you buy. Memory and storage cannot be changed after purchase.",
        "This is the 32-core M5 Max, not the 40-core Max and not the M5 Pro. Apple pairs the 32-core GPU with 36GB of unified memory and starts storage at 2TB. The CPU is 18 cores: 6 super cores and 12 performance cores. Memory bandwidth is 460GB/s.",
      ]}
      sections={[
        {
          heading: "The touch display",
          body: [
            "The screen is a 16.3-inch tandem OLED, which Apple calls PROLED XDR. Native resolution is 3472 by 2266 at 254 pixels per inch. It is a touchscreen, with Multi-Touch gestures. ProMotion runs from 10Hz to 120Hz.",
            "Apple lists 1,000 nits sustained full screen and 2,000 nits peak, for HDR and for SDR outdoors. Contrast is 10,000,000:1. Color is 1 billion colors, P3 and Adobe RGB, with True Tone. The camera sits in a Dynamic Island. This is not the 16.2-inch Liquid Retina XDR MacBook Pro.",
          ],
        },
        {
          heading: "What the 32-core Max is for",
          body: [
            "The M5 Max media engine covers H.264, HEVC, ProRes, and ProRes RAW, with two video encode engines, two ProRes engines, and AV1 decode. The Neural Engine is 16 cores. The GPU has hardware ray tracing and Neural Accelerators.",
            <>
              The 16.3-inch M5 Pro, with 24GB and 1TB, is a different listing. That page is{" "}
              <a href="/macbook-pro-16-proled-xdr-m5-pro" className={link}>the 16.3-inch M5 Pro</a>.
              The other current MacBooks are in{" "}
              <a href="/best-macbooks-2026" className={link}>the best MacBooks of 2026</a>.
            </>,
          ],
        },
        {
          heading: "Ports, battery, and the box",
          body: [
            "Ports are three Thunderbolt 5 ports, HDMI, an SDXC card slot, MagSafe 3, and a headphone jack. Apple also lists Genlock on these Thunderbolt ports. Wireless is Wi-Fi 7 and Bluetooth 6, on the N1 chip, plus Thread. The keyboard has Touch ID. The camera is a 12MP Center Stage camera.",
            "The battery is 100 watt-hours. Apple rates it at up to 22 hours of video streaming and up to 16 hours of wireless web. The box includes a 140W USB-C power adapter and a 2 m USB-C to MagSafe 3 cable. Apple lists the laptop at 1.84 kg (4.1 pounds) and 1.60 cm thick.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says Silver, 16.3-inch PROLED XDR, M5 Max, 18-core CPU, 32-core GPU, 36GB, 2TB, sold new.",
            "Confirm the $1,000 off, 21%, is still on the page. The cut can end.",
            "36GB is the only memory on the 32-core GPU. More memory means the 40-core Max.",
            "This is not the 16.2-inch Liquid Retina model, and it is not the M5 Pro.",
          ],
        },
      ]}
      faqTitle="16.3-inch M5 Max questions"
      faq={[
        { q: "How much is off right now?", a: "This Silver listing is $1,000 off, which is 21%. Check the Amazon page, because the cut can change." },
        { q: "Is this the touchscreen MacBook Pro?", a: "Yes. The 16.3-inch PROLED XDR is a tandem OLED touchscreen. The older 16.2-inch Liquid Retina XDR is not." },
        { q: "Can you add more than 36GB later?", a: "No. Memory and the SSD are fixed. The 32-core M5 Max comes with 36GB. The 40-core M5 Max is the chip sold with 48GB and more." },
        { q: "What charger is in the box?", a: "A 140W USB-C power adapter and a 2 m USB-C to MagSafe 3 cable." },
      ]}
      products={["MacBook Pro 16.3-inch PROLED XDR, M5 Max, 36GB, 2TB, Silver"]}
      dealBox={{ productName: "MacBook Pro 16.3-inch M5 Max", href: URL }}
    />
  );
}
