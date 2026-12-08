import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/macbook-pro-16-m5-pro";
const URL = "https://www.amazon.com/dp/B0GR1DS3YP?tag=gadgetsfindswebsite-20";
const ASIN = "B0GR1DS3YP";
const SEO_TITLE = "MacBook Pro 16 M5 Pro 24GB";
const TITLE = "MacBook Pro 16 M5 Pro";
const DESCRIPTION =
  "16.2-inch MacBook Pro with the M5 Pro, 24GB of memory, and a 1TB SSD in Silver. Liquid Retina XDR, not the touch PROLED. Check it on Amazon.";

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
      answer="This is the 2026 16.2-inch MacBook Pro in Silver: M5 Pro with an 18-core CPU and 20-core GPU, 24GB of memory, a 1TB SSD, and a Liquid Retina XDR display. It is not the touchscreen PROLED model."
      image={{ src: illustrationPath("laptop"), alt: "Silver 16.2-inch MacBook Pro with M5 Pro", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="Video and heavy creative work on the 16.2-inch Liquid Retina screen, without stepping up to an M5 Max"
      glance={[
        ["Chip", "M5 Pro, 18-core CPU, 20-core GPU, 307GB/s"],
        ["Memory", "24GB unified. 48GB and 64GB are other configs"],
        ["Storage", "1TB SSD. Not upgradeable later"],
        ["Display", "16.2-inch Liquid Retina XDR, 3456 × 2234"],
        ["Brightness", "1,000 nits full screen, 1,600 nits HDR peak"],
        ["Wireless", "Wi-Fi 7, Bluetooth 6"],
        ["Battery", "Up to 24 hours of video. 140W adapter in the box"],
        ["Finish", "Silver. Order MGE44LL/A"],
      ]}
      why={[
        "This listing is the standard 16.2-inch Liquid Retina XDR, in Silver, with the 18-core M5 Pro, 24GB, and 1TB. Confirm those words on the Amazon page before you buy. Memory and storage cannot be changed later.",
        "The CPU is 18 cores: 6 super cores and 12 performance cores. The GPU is 20 cores, with a Neural Accelerator in each core and hardware ray tracing. The Neural Engine is 16 cores. Memory bandwidth is 307GB/s. The 15-core, 16-core GPU M5 Pro is a 14-inch configuration, not this one.",
      ]}
      sections={[
        {
          heading: "The 16.2-inch display",
          body: [
            "The screen is a 16.2-inch Liquid Retina XDR, 3456 by 2234 at 254 pixels per inch. It is mini-LED, not the tandem OLED. Apple lists 1,000 nits sustained full screen, 1,600 nits peak for HDR, and up to 1,000 nits for SDR outdoors. Contrast is 1,000,000:1. ProMotion runs up to 120Hz. The camera sits in a notch.",
            <>
              The touchscreen version is a different laptop: a 16.3-inch PROLED XDR. That Silver M5 Pro, also 24GB and 1TB, is{" "}
              <a href="/best-macbooks-2026#macbook-pro-proled-xdr" className={link}>the 16.3-inch M5 Pro</a>.
              The 16.2-inch M5 Max, with 36GB and 2TB, is in{" "}
              <a href="/best-macbooks-2026" className={link}>the best MacBooks of 2026</a>.
            </>,
          ],
        },
        {
          heading: "Ports, battery, and the box",
          body: [
            "Ports are three Thunderbolt 5 ports, HDMI, an SDXC card slot, MagSafe 3, and a headphone jack. Wireless is Wi-Fi 7 and Bluetooth 6, plus Thread, on the N1 chip. The keyboard has Touch ID. The camera is a 12MP Center Stage camera.",
            "Apple rates the 16-inch M5 Pro at up to 24 hours of video streaming and up to 17 hours of wireless web. The battery is 100 watt-hours. The box includes a 140W USB-C power adapter and a USB-C to MagSafe 3 cable. Apple lists fast charge to about 50% in 30 minutes with that adapter. The laptop weighs 4.7 pounds (2.14 kg) and is 0.66 inch thick.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm Silver, 16.2-inch Liquid Retina XDR, M5 Pro, 18-core CPU, 20-core GPU, 24GB, 1TB, Wi-Fi 7, sold new.",
            "This is not the 16.3-inch touch PROLED, and it is not the M5 Max.",
            "24GB is the base memory on this chip. 48GB and 64GB are different listings.",
            "The camera is in a notch. The PROLED models move it into a Dynamic Island.",
          ],
        },
      ]}
      faqTitle="16.2-inch M5 Pro questions"
      faq={[
        { q: "Is this the touchscreen MacBook Pro?", a: "No. This is the 16.2-inch Liquid Retina XDR. The touchscreen is the 16.3-inch PROLED XDR, sold separately." },
        { q: "Can you add more than 24GB later?", a: "No. Memory and the SSD are fixed. This chip is also sold with 48GB or 64GB, and storage can be 2TB or 4TB, but only if you buy that configuration." },
        { q: "What is in the box?", a: "The laptop, a 140W USB-C power adapter, and a USB-C to MagSafe 3 cable." },
        { q: "How is this different from the M5 Max?", a: "The 16.2-inch M5 Max in this size starts at a 32-core GPU with 36GB and 2TB. This page is the 20-core M5 Pro with 24GB and 1TB." },
      ]}
      products={["MacBook Pro 16.2-inch Liquid Retina XDR, M5 Pro, 24GB, 1TB, Silver"]}
      dealBox={{ productName: "MacBook Pro 16.2-inch M5 Pro", href: URL }}
    />
  );
}
