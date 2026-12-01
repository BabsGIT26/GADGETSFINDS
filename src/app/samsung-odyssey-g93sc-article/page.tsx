import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/samsung-odyssey-g93sc-article";
const URL = "https://link.amazon/B03n01Kny";
const ASIN = "B0CDQMQQS2";
const SEO_TITLE = "Samsung 49 Odyssey G93SC Monitor";
const TITLE = "Samsung 49-inch Odyssey G93SC";
const DESCRIPTION =
  "Samsung 49-inch Odyssey G93SC QD-OLED at 5120 by 1440, 240Hz, and 0.03 ms. 1800R curve. Check today's price on Amazon.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "tv",
    asin: ASIN,
  });
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Monitors"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topics={["gaming", "computing"]}
      answer="The Samsung Odyssey G93SC is a 49-inch curved QD-OLED gaming monitor, model LS49CG932SNXZA, at 5120 by 1440, 240Hz, and 0.03 ms."
      image={{ src: illustrationPath("tv"), alt: "Samsung 49-inch Odyssey G93SC QD-OLED monitor", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="A single 32:9 screen for games and a wide desktop, on a desk that can take a 47-inch-wide monitor"
      glance={[
        ["Screen", "49-inch QD-OLED, 1800R curve, 32:9"],
        ["Resolution", "5120 × 1440, Dual QHD"],
        ["Speed", "240Hz, 0.03 ms gray to gray"],
        ["HDR", "DisplayHDR True Black 400, HDR10+ Gaming"],
        ["Sync", "FreeSync Premium Pro, G-Sync Compatible"],
        ["Picture", "Picture in picture and picture by picture"],
        ["Stand", "Height and tilt. VESA 100 × 100"],
        ["Color", "Silver. Model LS49CG932SNXZA"],
      ]}
      why={[
        "The panel is OLED with quantum-dot color. Samsung lists 5120 by 1440, a 32:9 shape, and an 1800R curve. The active area is about 47.1 inches wide by 13.6 inches tall. Refresh is 240Hz and the gray-to-gray time is 0.03 ms. Contrast is listed at 1,000,000:1.",
        "Variable refresh covers AMD FreeSync Premium Pro, NVIDIA G-Sync Compatible, and VESA Adaptive-Sync. HDR is VESA DisplayHDR True Black 400, plus HDR10+ Gaming. Samsung also lists OLED Safeguard, which is its heat and burn-in reduction feature.",
      ]}
      sections={[
        {
          heading: "The panel",
          body: [
            "Typical brightness on Samsung's sheet is 250 cd/m², with a listed minimum of 200 cd/m². DisplayHDR True Black 400 is the HDR badge, not a 1,000-nit LCD figure. Color coverage is listed at 99 percent DCI on the CIE 1976 measurement, with up to 1 billion colors. Viewing angle is 178 degrees.",
            "Picture in picture and picture by picture are both on the monitor. At 5120 by 1440, picture by picture can put two 2560 by 1440 images side by side. That is two QHD desktops on one panel.",
          ],
        },
        {
          heading: "Ports and the cables in the box",
          body: [
            "Samsung lists one HDMI 2.1 port, one Micro HDMI 2.1 port, and one DisplayPort 1.4 port. There are three USB ports on a USB 3 hub. The speakers are two channels at 5W each.",
            "The box includes a 1.5 m power cable, a DisplayPort cable, and an HDMI to Micro HDMI cable. Power is an external adapter, rated at up to 220 W. A full-size HDMI cable for the standard HDMI port is not in that accessory list.",
          ],
        },
        {
          heading: "The stand and the desk",
          body: [
            "With the stand, Samsung lists the monitor at 47.0 by 20.8 by 11.2 inches and 27.8 pounds. Without the stand it is 47.0 by 14.4 by 7.1 inches and 19.4 pounds. The finish is silver.",
            "The stand adjusts height by about 4.7 inches, plus or minus 0.2 inches, and tilts from about −2 degrees to 15 degrees. The sheet does not list swivel. The VESA pattern is 100 by 100 mm if you use your own arm. A 100 by 100 arm has to be rated for a 47-inch-wide, 19-pound panel.",
          ],
        },
        {
          heading: "What has to drive it",
          body: [
            <>
              5120 by 1440 at 240Hz needs the HDMI 2.1 port or the DisplayPort 1.4 port. The Micro HDMI port is the second video input, and it is also HDMI 2.1. For a graphics card that can feed this panel, see{" "}
              <a href="/best-graphics-cards-2026" className={link}>the best graphics cards of 2026</a>
              . A finished PC is on the{" "}
              <a href="/black-friday-gaming-pc" className={link}>gaming PC guide</a>.
            </>,
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says LS49CG932SNXZA, 49-inch, G93SC, 5120 by 1440, 240Hz, sold new.",
            "The panel is about 47 inches wide. Measure the desk before it ships.",
            "One video port is Micro HDMI. The included HDMI cable plugs into that port.",
            "Typical brightness is 250 cd/m². HDR is DisplayHDR True Black 400.",
            "The stand tilts and changes height. It does not swivel.",
          ],
        },
      ]}
      faqTitle="Odyssey G93SC questions"
      faq={[
        { q: "What resolution is the 49-inch G93SC?", a: "5120 by 1440, which Samsung calls Dual QHD. The aspect ratio is 32:9 and the curve is 1800R." },
        { q: "Is it 240Hz?", a: "Yes. Samsung lists a maximum of 240Hz and a 0.03 ms gray-to-gray response time. FreeSync Premium Pro and G-Sync Compatible are both listed." },
        { q: "Does the stand move?", a: "Height, by about 4.7 inches, and tilt from about −2 degrees to 15 degrees. Samsung's sheet does not list swivel. The VESA mount is 100 by 100 mm." },
        { q: "Which cables are in the box?", a: "A 1.5 m power cable, a DisplayPort cable, and an HDMI to Micro HDMI cable. The power supply is an external adapter." },
      ]}
      products={["Samsung 49-inch Odyssey G93SC QD-OLED monitor, LS49CG932SNXZA"]}
      dealBox={{ productName: "Samsung 49-inch Odyssey G93SC", href: URL }}
    />
  );
}
