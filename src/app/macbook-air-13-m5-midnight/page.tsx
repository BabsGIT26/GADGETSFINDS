import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/macbook-air-13-m5-midnight";
const ASIN = "B0GR1JTFP8";
const URL = ali(ASIN);
const SEO_TITLE = "MacBook Air 13 M5 Midnight";
const TITLE = "MacBook Air 13 Midnight";
const DESCRIPTION =
  "Midnight 13.6-inch MacBook Air with M5, 16GB, and 512GB. Liquid Retina, Touch ID, and Wi-Fi 7. Who it suits, how it compares, and what to check before you buy.";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "laptop",
    asin: ASIN,
    ogImage: "https://i.ibb.co/JWQ1nJ3x/air-og.jpg",
    ogWidth: 1200,
    ogHeight: 630,
  })), robots: { index: false, follow: true } };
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
      topCta={false}
      labels={{ bestFor: "Good match", why: "What I'd check first", skip: "Look elsewhere if" }}
      topics={["computing"]}
      answer="The Midnight 13-inch MacBook Air with M5, 16GB of memory and a 512GB SSD is the one I'd point most students and office workers to. It has no fan, so there's nothing to hear, and it has enough memory that you won't feel it for years. The catch is that nothing inside can be upgraded later, so you're really choosing your memory and storage on day one."
      image={{ src: illustrationPath("laptop"), alt: "Midnight 13-inch MacBook Air with M5", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="Students, writers and office workers who want a quiet, light laptop that will last"
      glance={[
        ["Chip", "M5, 10-core CPU (4 performance, 6 efficiency), 8-core GPU, 153GB/s"],
        ["Memory", "16GB unified, fixed"],
        ["Storage", "512GB SSD, fixed"],
        ["Screen", "13.6-inch Liquid Retina, 2560 x 1664, 500 nits, P3"],
        ["Ports", "2x Thunderbolt 4, MagSafe 3, headphone jack"],
        ["Camera and audio", "12MP Center Stage, four speakers"],
        ["Battery", "53.8 Wh; Apple rates it at up to 18 hours of video"],
        ["Size", "2.7 lb (1.23 kg), 0.44 in thick"],
        ["Model", "Midnight, MDHE4LL/A"],
      ]}
      why={[
        "Read the listing for Midnight, 13.6-inch, M5, 16GB and 512GB. The same laptop comes in Silver, Sky Blue and Starlight, so a wrong color is the easy mistake.",
        "It's also the 8-core GPU version. Apple lists a 10-core GPU option too, but that comes on the 1TB models or as a configure-to-order upgrade. For typing, browsing and photo edits, I wouldn't chase the extra GPU cores.",
      ]}
      skip={[
        "You export long video or render 3D for hours at a stretch. With no fan, the Air eases off to keep cool, and a MacBook Pro holds its speed.",
        "You plug in HDMI projectors or SD cards every week. The Air has neither port, so you're buying an adapter.",
      ]}
      sections={[
        {
          heading: "Why 16GB and 512GB is the sensible middle",
          body: [
            "I'd rather see someone buy this build than the cheapest Air they can find. 16GB covers a browser with too many tabs, an office suite, a video call and a photo editor open together. 512GB holds a decent photo library and the apps without forcing you to live on an external drive.",
            "A five-year laptop usually dies of memory, not speed. That's the reason I'd take this over a faster-GPU build with the same memory.",
            <>
              Heavier users should step up on purpose. Coders running virtual machines or big photo batches should look at 24GB (Apple lists 24GB and 32GB as options). If your music or photo library is already bigger than about 300GB, either a 1TB listing or a fast external drive works, and our{" "}
              <a href="/mini-ssd-enclosure" className={link}>mini SSD enclosure guide</a>{" "}
              covers the cheap route.
            </>,
          ],
        },
        {
          heading: "Screen, body and keyboard",
          body: [
            "The panel is a 13.6-inch Liquid Retina at 224 ppi and 500 nits, with P3 color and True Tone. That brightness is fine indoors and okay in shade, and it's the gap you notice next to a MacBook Pro's mini-LED. The camera sits in a notch. It's 12MP with Center Stage and Desk View, which is a decent upgrade for video calls.",
            "At 2.7 lb and 0.44 inches, it's a pleasure to carry. The keyboard is backlit with Touch ID. Four speakers do Spatial Audio. There's no fan, which means no noise at all, but also means sustained load will make it back off.",
          ],
        },
        {
          heading: "Ports and charging, with one thing to double-check",
          body: [
            "You get two Thunderbolt 4 ports, MagSafe 3 and a headphone jack. It drives up to two external displays, which is handy at a desk. No HDMI, no SD slot, no USB-A.",
            "Apple rates the 53.8 Wh battery at up to 18 hours of video and up to 15 of wireless web. Fast charging needs a 70W or higher USB PD source. Apple's current spec sheet lists a 40W adapter (60W max) in the box, so you'd need to buy a bigger charger for the fast-charge figure. Confirm what the listing says it ships with.",
          ],
        },
        {
          heading: "Where it sits among the other Macs",
          sub: [
            {
              heading: "15-inch Air",
              body: ["Same chip family, larger screen. I'd choose it if the laptop mostly stays on a desk and you use two windows side by side. The 13-inch is better for a bag and a train table."],
            },
            {
              heading: "MacBook Neo",
              body: [
                <>
                  Cheaper, and surprisingly not lighter: Apple lists both at 2.7 lb, and the Neo is slightly thicker at 0.50 inch. It has 8GB, one USB 3 and one USB 2 port, no MagSafe, and a 1080p camera. Our{" "}
                  <a href="/macbook-neo-vs-air-m5" className={link}>Neo vs Air</a>{" "}
                  page goes through it. For anyone who keeps a laptop for years, I think the Air's extra memory and ports are worth it.
                </>,
              ],
            },
            {
              heading: "MacBook Pro",
              body: [
                <>
                  A brighter screen, a fan, HDMI, an SD slot and more power, in a heavier body. Editors and anyone doing heavy creative work should look at the{" "}
                  <a href="/macbook-pro-16-m5-pro" className={link}>16.2-inch M5 Pro</a>{" "}
                  or the{" "}
                  <a href="/best-macbooks-2026" className={link}>best MacBooks of 2026</a>{" "}
                  guide. The Silver Air is also covered{" "}
                  <a href="/best-macbooks-2026#macbook-air-13-m5" className={link}>there</a>.
                </>,
              ],
            },
          ],
        },
        {
          heading: "Midnight specifics and small tips",
          bullets: [
            "Dark aluminum tends to show smudges more than lighter finishes, so keep a cloth in the bag. If that would annoy you, Silver or Starlight is the same machine.",
            <>
              If you want HDMI or more USB ports at a desk, a hub is the usual fix. Check our{" "}
              <a href="/selore-usb-c-dual-hdmi-dock" className={link}>dual-HDMI dock</a>{" "}
              page for what works on Macs and what doesn't.
            </>,
            "Leave macOS's optimized charging on if it spends most of the day plugged in.",
          ],
        },
      ]}
      faqTitle="Midnight Air, quick questions"
      faq={[
        { q: "8-core or 10-core GPU?", a: "This 16GB and 512GB model has the 8-core GPU. The 10-core GPU shows up on the 1TB models and as an upgrade when you configure one yourself." },
        { q: "Can I upgrade it later?", a: "No. Memory and storage are fixed at purchase. Apple offers 24GB or 32GB and up to 4TB on other configurations." },
        { q: "Does it throttle?", a: "A fanless design has to, under a long load like a video export. Ordinary work (browsing, documents, photo edits) shouldn't push it there." },
        { q: "Is Midnight different from Silver inside?", a: "No, only the finish. Midnight is the dark one." },
      ]}
      products={["MacBook Air 13-inch M5, 16GB, 512GB, Midnight"]}
      dealBox={{ productName: "MacBook Air 13-inch Midnight", href: URL }}
    />
  );
}
