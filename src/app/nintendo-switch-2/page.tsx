import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { ali } from "@/lib/aliexpress";

const PATH = "/nintendo-switch-2";
const KEY = "3256812752645566";
const URL = ali(KEY);
const SEO_TITLE = "Nintendo Switch 2";
const TITLE = "Nintendo Switch 2";
const DESCRIPTION =
  "Nintendo Switch 2 plays in your hands or on the TV. A 7.9-inch 1080p screen at up to 120Hz, and up to 4K from the dock.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "console",
    ogImage: "https://www.gadgets-finds.com/photos/nintendo-switch-2-og.jpg",
  });
}

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Gaming"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topics={["gaming"]}
      answer="The Nintendo Switch 2 is a console you carry, then drop in a dock for the TV. The screen is 7.9 inches at 1080p and up to 120Hz. On a TV it can go to 4K."
      image={{ src: "/photos/nintendo-switch-2.jpg", alt: "Nintendo Switch 2 with Joy-Con 2 and dock", tight: true }}
      cta={{ href: URL, hidePrice: true }}
      bestFor="Someone who wants one Nintendo console for the couch and for a trip"
      glance={[
        ["Screen", "7.9-inch LCD, 1080p, HDR, up to 120Hz"],
        ["TV mode", "Up to 4K at 60fps from the dock"],
        ["Storage", "256GB"],
        ["Chip", "Custom NVIDIA processor"],
        ["Controllers", "Joy-Con 2, magnetically attached"],
        ["Modes", "Handheld, tabletop, and TV"],
      ]}
      why={[
        "It is still a Switch. The Joy-Con 2 controllers snap onto the sides for handheld play, slide off for two players, and the console stands on a kickstand for tabletop.",
        "The dock is the TV mode. HDMI out goes up to 4K at 60fps, or 1080p and 1440p at up to 120fps. The handheld screen itself is 1080p with HDR and variable refresh up to 120Hz.",
      ]}
      sections={[
        {
          heading: "In your hands",
          body: [
            "The screen is 7.9 inches, wider than the first Switch, and it is a 1080p LCD with HDR. Storage is 256GB. Each Joy-Con 2 can also work like a mouse on a compatible game.",
          ],
        },
        {
          heading: "On the TV",
          body: [
            "Set the console in the dock and it plays on the television. Output is up to 4K at 60 frames per second, with HDR. The same games move between the handheld and the TV.",
          ],
        },
      ]}
      faqTitle="Nintendo Switch 2 questions"
      faq={[
        { q: "Does it play on a TV?", a: "Yes. The dock outputs up to 4K at 60fps, or 1080p and 1440p at up to 120fps." },
        { q: "How big is the screen?", a: "7.9 inches, 1080p, with HDR and up to 120Hz." },
        { q: "How much storage does it have?", a: "256GB." },
      ]}
      products={["Nintendo Switch 2"]}
      dealBox={{ productName: "Nintendo Switch 2", href: URL }}
    />
  );
}
