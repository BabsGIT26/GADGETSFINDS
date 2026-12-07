import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/macbook-air-13-m5-midnight";
const URL = "https://www.amazon.com/dp/B0GR1JTFP8?tag=gadgetsfindswebsite-20";
const ASIN = "B0GR1JTFP8";
const SEO_TITLE = "MacBook Air 13 M5 Midnight";
const TITLE = "MacBook Air 13 Midnight";
const DESCRIPTION =
  "Midnight 13.6-inch MacBook Air with M5, 16GB, and 512GB. Liquid Retina, Touch ID, and Wi-Fi 7. Check it on Amazon.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "laptop",
    asin: ASIN,
    ogImage: "https://www.gadgets-finds.com/assets/images/share-macbook-air-white.jpg",
    ogWidth: 1200,
    ogHeight: 630,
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
      answer="This is the 2026 13-inch MacBook Air in Midnight: M5 with a 10-core CPU and 8-core GPU, 16GB of memory, a 512GB SSD, and a 13.6-inch Liquid Retina display."
      image={{ src: illustrationPath("laptop"), alt: "Midnight 13-inch MacBook Air with M5", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="School, writing, and everyday work on a light Mac that stays quiet"
      glance={[
        ["Chip", "M5, 10-core CPU, 8-core GPU, 153GB/s"],
        ["Memory", "16GB unified. Not upgradeable later"],
        ["Storage", "512GB SSD"],
        ["Display", "13.6-inch Liquid Retina, 2560 × 1664, 500 nits"],
        ["Camera", "12MP Center Stage, Touch ID"],
        ["Wireless", "Wi-Fi 7 and Bluetooth 6"],
        ["Battery", "Up to 18 hours of video. 53.8Wh"],
        ["Finish", "Midnight. Order MDHE4LL/A"],
      ]}
      why={[
        "Confirm the listing says Midnight, 13.6-inch, M5, 16GB, and 512GB before you buy. Silver, Sky Blue, and Starlight are the same laptop in other colors. Memory and storage cannot be changed later.",
        "This configuration is the 8-core GPU. The 10-core GPU is a different build, usually with more memory. The CPU is 10 cores: 4 super cores and 6 efficiency cores. The Neural Engine is 16 cores. Memory bandwidth is 153GB/s.",
      ]}
      sections={[
        {
          heading: "The screen and the body",
          body: [
            "The display is a 13.6-inch Liquid Retina, 2560 by 1664 at 224 pixels per inch, at 500 nits. It shows 1 billion colors, P3, and True Tone. The camera sits in a notch. It is a 12MP Center Stage camera that can record 1080p and supports Desk View.",
            "Apple lists the 13-inch Air at 2.7 pounds (1.23 kg) and 0.44 inch thick. The keyboard is backlit and includes Touch ID. There is no fan. Four speakers support Spatial Audio with Dolby Atmos.",
          ],
        },
        {
          heading: "Ports, battery, and the charger",
          body: [
            "Ports are two Thunderbolt 4 ports, MagSafe 3, and a headphone jack. It can run up to two external displays. Wireless is Wi-Fi 7 and Bluetooth 6, plus Thread, on the N1 chip.",
            "The battery is 53.8 watt-hours. Apple rates it at up to 18 hours of video streaming and up to 15 hours of wireless web. Apple's spec sheet includes a 30W USB-C adapter with the 8-core GPU, and a 2 m USB-C to MagSafe 3 cable. Fast charge needs a 70W or higher USB-C charger, which is not the adapter in the box.",
            <>
              The Silver version of this Air is in{" "}
              <a href="/best-macbooks-2026#macbook-air-13-m5" className={link}>the best MacBooks of 2026</a>.
            </>,
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm Midnight, 13.6-inch, M5, 16GB, 512GB, Wi-Fi 7, sold new.",
            "This is the 8-core GPU. A 10-core GPU listing is a different configuration.",
            "The 15-inch Air is a larger, heavier laptop.",
            "For a brighter screen, HDMI, and an SD slot, see the MacBook Pro.",
          ],
        },
      ]}
      faqTitle="Midnight MacBook Air questions"
      faq={[
        { q: "Is this the 8-core or 10-core GPU?", a: "The 16GB, 512GB Air is the 8-core GPU. The 10-core GPU is sold on other configurations." },
        { q: "Can you add storage later?", a: "No. The 512GB SSD and the 16GB of memory are fixed. Other listings offer 24GB or 32GB, and 1TB, 2TB, or 4TB." },
        { q: "Does the US box include a fast charger?", a: "No. Apple includes a 30W USB-C adapter with this 8-core GPU model. Fast charge needs 70W or higher." },
        { q: "How is Midnight different from Silver?", a: "Same laptop. Midnight is the dark blue finish. The Silver 13-inch M5 is covered in the best MacBooks guide." },
      ]}
      products={["MacBook Air 13-inch M5, 16GB, 512GB, Midnight"]}
      dealBox={{ productName: "MacBook Air 13-inch Midnight", href: URL }}
    />
  );
}
