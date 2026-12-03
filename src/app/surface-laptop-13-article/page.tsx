import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/surface-laptop-13-article";
const URL = "https://link.amazon/B0811NQJB";
const ASIN = "B0GWFK9PTD";
const SEO_TITLE = "Surface Laptop 13.8 1TB";
const TITLE = "Surface Laptop 13.8";
const DESCRIPTION =
  "2026 Surface Laptop with a 13.8-inch touchscreen, Snapdragon X2 Elite, 16GB, and 1TB. 42% off right now. Check it on Amazon.";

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
      answer="This is the 2026 13.8-inch Surface Laptop: a touchscreen, Snapdragon X2 Elite, 16GB of RAM, and a 1TB SSD. It is a Windows 11 Copilot+ PC, and the listing is 42% off right now."
      image={{ src: illustrationPath("laptop"), alt: "Microsoft Surface Laptop 13.8-inch", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="A light Windows laptop with a touchscreen and a day of battery, while this listing is 42% off"
      glance={[
        ["Deal", "42% off on this listing right now"],
        ["Chip", "Snapdragon X2 Elite, 12 cores, Adreno graphics"],
        ["NPU", "Qualcomm Hexagon, up to 80 TOPS"],
        ["Memory", "16GB LPDDR5x"],
        ["Storage", "1TB removable Gen 4 SSD"],
        ["Display", "13.8-inch touch, 2304 × 1536, up to 120Hz"],
        ["Wireless", "Wi-Fi 7 and Bluetooth 5.4"],
        ["Weight", "3.00 lb (1.36 kg)"],
      ]}
      why={[
        "The listing is 42% off right now. Open the page and confirm the cut, the color, and that it still says 16GB and 1TB before you buy.",
        "This configuration is the 12-core Snapdragon X2 Elite, not the 10-core X2 Plus. Microsoft lists 16GB, 32GB, or 64GB of LPDDR5x. The SSD is a removable Gen 4 drive, and this listing is the 1TB one. The NPU is a Qualcomm Hexagon rated at up to 80 TOPS, which is what makes it a Copilot+ PC.",
      ]}
      sections={[
        {
          heading: "The touchscreen",
          body: [
            "The panel is a 13.8-inch PixelSense Flow touchscreen, 2304 by 1536, 201 pixels per inch, in a 3:2 shape. Refresh goes up to 120Hz. Contrast is 1300:1. Microsoft lists 600 nits for SDR and 600 nits peak for HDR. It supports Dolby Vision IQ, 10-point touch, and an anti-reflective coating.",
            "A privacy screen is a separate option on some 13.8-inch configurations. Confirm the listing if that glass matters. The camera is a 1080p front camera with Windows Hello face sign-in.",
          ],
        },
        {
          heading: "Ports and the battery",
          body: [
            "The 13.8-inch has two USB-C ports with USB4, one USB-A 3.2 port, a headphone jack, and the Surface Connect port. DisplayPort 1.4 can run up to three 4K monitors at 60Hz. It also works with the Surface Thunderbolt 4 Dock. The 15-inch is the size that adds a microSD slot. This one does not.",
            "Microsoft rates the 13.8-inch at up to 20 hours of local video and up to 16 hours of web use. The published video test used an X2 Plus configuration, at 150 nits, so treat those hours as Microsoft's figure for the size, not a test of this exact 1TB laptop. Microsoft lists a 39W Surface Connect charger with the 13.8-inch in select configurations. Check the box contents on the listing.",
          ],
        },
        {
          heading: "Size and software",
          body: [
            "Microsoft lists the 13.8-inch at 11.85 by 8.67 by 0.69 inches, and 3.00 pounds (1.36 kg). Wireless is Wi-Fi 7 and Bluetooth 5.4. Speakers are Omnisonic with Dolby Atmos. The warranty on the spec sheet is 1 year limited.",
            <>
              The listing is sold as a Windows 11 Copilot+ PC. Microsoft's business sheet lists Windows 11 Pro on the commercial model, so confirm Home or Pro on the Amazon page. For a Mac at this size, see the{" "}
              <a href="/best-macbooks-2026" className={link}>best MacBooks of 2026</a>.
            </>,
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm 13.8-inch, Snapdragon X2 Elite, 16GB, 1TB, sold new, and that 42% off is still on the page.",
            "Confirm the color. Microsoft sells more than one finish.",
            "The SSD is removable. The RAM is not a slot you add later.",
            "This is the 13.8-inch. The 15-inch is a different, heavier laptop and it has a card slot.",
          ],
        },
      ]}
      faqTitle="Surface Laptop questions"
      faq={[
        { q: "How much is off right now?", a: "This listing is 42% off. Check the Amazon page, because the cut can change." },
        { q: "Is the 1TB drive replaceable?", a: "Microsoft lists the storage as a removable Gen 4 SSD, in 256GB, 512GB, 1TB, or 2TB. This listing is the 1TB drive. The memory is fixed at 16GB on this configuration." },
        { q: "Does the screen touch, and is it 120Hz?", a: "Yes. It is a 13.8-inch touchscreen, 2304 by 1536, with a dynamic refresh rate up to 120Hz." },
        { q: "Which chip is this?", a: "Snapdragon X2 Elite, 12 cores, with Adreno graphics and a Hexagon NPU rated at up to 80 TOPS. The X2 Plus is the 10-core chip." },
      ]}
      products={["Microsoft Surface Laptop 13.8-inch, Snapdragon X2 Elite, 16GB, 1TB"]}
      dealBox={{ productName: "Surface Laptop 13.8-inch", href: URL }}
    />
  );
}
