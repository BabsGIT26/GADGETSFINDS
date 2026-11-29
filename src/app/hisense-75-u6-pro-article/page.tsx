import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { pageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { getAmazonItem } from "@/lib/amazon/catalog";

const PATH = "/hisense-75-u6-pro-article";
const URL = "https://link.amazon/B0bXRiFmi";
const ASIN = "B0GT4Q3LCV";
const SEO_TITLE = "Hisense 75U6 Pro: 144Hz Mini-LED TV";
const TITLE = "Hisense 75-inch U6 Pro Mini-LED Fire TV: 144Hz and Dolby Vision";
const DESCRIPTION =
  "Hisense 75-inch U6 Pro Mini-LED Fire TV with a native 144Hz panel, Dolby Vision IQ, HDR10+, and a glare-free screen. Check today's price on Amazon now.";

export async function generateMetadata(): Promise<Metadata> {
  const item = await getAmazonItem(ASIN);
  return pageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "tv",
    ogImage: item?.image?.url,
  });
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="TVs"
      title={TITLE}
      description={DESCRIPTION}
      showSourceNote={false}
      topics={["gaming", "home"]}
      answer="The Hisense 75U6SF Pro is a 75-inch Mini-LED Fire TV with a native 144Hz panel, Dolby Vision IQ, HDR10+, and a glare-free screen. Buy it for a bright room, sports, and console or PC gaming."
      image={{ src: illustrationPath("tv"), alt: "Hisense 75-inch U6 Pro Mini-LED Fire TV" }}
      cta={{ href: URL, asin: ASIN }}
      bestFor="A bright living room, sports, and 4K gaming on a PS5, Xbox, or PC"
      glance={[
        ["Screen", "75-inch class, 74.5-inch viewable, 3840 by 2160"],
        ["Panel", "Hi-QLED Mini-LED, full-array local dimming, glare-free"],
        ["Refresh", "Native 144Hz. Hisense also prints Motion Rate 480"],
        ["HDR", "Dolby Vision IQ, HDR10+, HDR10+ Adaptive, HDR10, HLG"],
        ["Smart TV", "Fire TV with Alexa+"],
        ["Audio", "2.1 channels, 40W, Dolby Atmos, built-in subwoofer"],
        ["HDMI", "Four ports: two HDMI 2.1, two HDMI 2.0, eARC"],
        ["Gaming", "VRR 48 to 144Hz, ALLM, AMD FreeSync Premium Pro"],
      ]}
      why={[
        "Hisense rates this 2026 U6 Pro at up to 1,200 nits. The panel is a quantum-dot Mini-LED with full-array local dimming and an anti-reflection screen, so it holds up better in a bright room than an entry OLED. The picture processor is the Hi-View AI Engine.",
        "The native refresh rate is 144Hz, from 48Hz to 144Hz. Motion Rate 480 is Hisense's motion figure, not a second refresh rate. Two of the four HDMI ports are HDMI 2.1 and can take 4K at up to 144Hz. The other two are HDMI 2.0. eARC is on one port, so a soundbar still leaves an HDMI 2.1 port for a console.",
      ]}
      sections={[
        {
          heading: "What the 75-inch panel is",
          body: [
            "The 75U6SF Pro is the 75-inch model in Hisense's 2026 U6 Pro line. The viewable screen is 74.5 inches, 3840 by 2160. The set is about 65.7 inches wide, 37.9 inches tall without the stand, and 2.6 inches deep. Hisense lists about 56.9 pounds for the panel and 57.3 pounds with the stand. The VESA pattern is 500 by 400mm.",
            "HDR covers Dolby Vision, Dolby Vision IQ, HDR10, HDR10+, HDR10+ Adaptive, and HLG. Filmmaker Mode and IMAX Enhanced are on the set. The screen treatment is glare-free, which is the point of this model in a living room with windows.",
          ],
        },
        {
          heading: "Gaming at 144Hz",
          body: [
            <>
              A PS5, Xbox Series X, or a PC can use 4K at 120Hz, and a PC can use the full 144Hz on an HDMI 2.1 port. Variable refresh rate runs from 48Hz to 144Hz, with auto low latency mode and AMD FreeSync Premium Pro. Dolby Vision Gaming and HDR10+ Gaming are supported. For the console itself, see our{" "}
              <a href="/best-gaming-consoles-2026" className={link}>best gaming consoles</a>.
            </>,
            "Only two HDMI ports are 2.1. Put the console or PC on one of those. A soundbar that needs eARC takes another port. The remaining HDMI 2.0 ports are for a streamer, a cable box, or a Blu-ray player.",
          ],
        },
        {
          heading: "Fire TV and the speakers",
          body: [
            "The smart platform is Fire TV, not Google TV or Tizen. Apps, search, and the remote run through Amazon, with Alexa+ on the remote. Wi-Fi 6 and Bluetooth 5.3 are built in.",
            "The speakers are a 2.1 system rated at 40W: two 10W channels and a 20W subwoofer. Dolby Atmos and DTS Virtual:X are supported. A larger room still sounds better with a soundbar on the eARC port.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says 75U6SF Pro, 2026, 75-inch, sold new.",
            "The panel is about 65.7 inches wide. Measure the stand or the wall before it ships.",
            "Two HDMI ports are 2.1. The other two are not.",
            "Other ports are USB 3.0, USB 2.0, Ethernet, optical audio, and an antenna input.",
          ],
        },
      ]}
      faqTitle="Hisense 75U6SF Pro questions"
      faq={[
        { q: "Is the Hisense 75U6SF Pro a 144Hz TV?", a: "Yes. The panel's native refresh rate is 144Hz, with variable refresh from 48Hz to 144Hz. Motion Rate 480 is Hisense's motion figure, not the panel's refresh rate." },
        { q: "Does the 75U6SF Pro support Dolby Vision?", a: "Yes. It supports Dolby Vision, Dolby Vision IQ, HDR10, HDR10+, HDR10+ Adaptive, and HLG." },
        { q: "How many HDMI 2.1 ports does it have?", a: "Two of the four HDMI ports are HDMI 2.1 and can take 4K at up to 144Hz. The other two are HDMI 2.0. One port has eARC." },
        { q: "What smart TV system does it use?", a: "Fire TV, with Alexa+ on the remote. It is not a Google TV or a Samsung Tizen set." },
      ]}
      products={["Hisense 75-inch U6 Pro Mini-LED 4K Fire TV, 75U6SF Pro"]}
      dealBox={{ productName: "Hisense 75-inch U6 Pro Mini-LED Fire TV", href: URL }}
    />
  );
}
