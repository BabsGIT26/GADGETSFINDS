import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/macbook-pro-16-m5-pro";
const ASIN = "B0GR1DS3YP";
const URL = ali(ASIN);
const SEO_TITLE = "MacBook Pro 16 M5 Pro 24GB";
const TITLE = "MacBook Pro 16 M5 Pro";
const DESCRIPTION =
  "16.2-inch MacBook Pro with the M5 Pro, 24GB of memory, and a 1TB SSD in Silver. Liquid Retina XDR, not the touch PROLED. Who it suits, how it compares, and what to check before you buy.";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "laptop",
    asin: ASIN,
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
      labels={{ bestFor: "Aimed at", why: "Why this exact build", skip: "Leave it on the shelf if" }}
      topics={["computing"]}
      answer="This is the 16.2-inch MacBook Pro in Silver with the M5 Pro (18-core CPU, 20-core GPU), 24GB of memory and a 1TB SSD. The screen is the mini-LED Liquid Retina XDR, not the touchscreen OLED one. I think it's the right size and chip for most people who need a 16-inch Mac, because the M5 Max costs a lot more and doesn't make the laptop any lighter."
      image={{ src: illustrationPath("laptop"), alt: "Silver 16.2-inch MacBook Pro with M5 Pro", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="Editors, photographers, producers and developers who want the big screen without paying for an M5 Max"
      glance={[
        ["Chip", "M5 Pro, 18-core CPU, 20-core GPU, 307GB/s memory bandwidth"],
        ["Memory", "24GB unified (the 20-core GPU chip also comes in 48GB and 64GB)"],
        ["Storage", "1TB SSD, soldered"],
        ["Display", "16.2-inch mini-LED, 3456 x 2234, up to 120Hz"],
        ["Ports", "3x Thunderbolt 5, HDMI, SDXC, MagSafe 3, headphone jack"],
        ["Battery", "100 Wh; up to 24 hours of video per Apple"],
        ["Weight", "4.7 lb (2.14 kg), 0.66 in thick"],
        ["Model", "Silver, MGE44LL/A"],
      ]}
      why={[
        "The 18-core, 20-core GPU chip is the upper of the two M5 Pro builds Apple lists. Its memory bandwidth is 307GB/s, and it has no efficiency cores, so everything it runs is on fast cores.",
        "24GB is where I'd start for this kind of laptop. 1TB holds the system, apps and whatever you're working on this month. Neither can be changed later, so read the listing title before you click buy.",
      ]}
      skip={[
        "Your day is email, documents and a lot of browser tabs. A MacBook Air is a far better fit and weighs a good deal less.",
        "The laptop rides in a bag every day. At 4.7 lb plus a 140W brick, this is a desk computer that happens to fold.",
      ]}
      sections={[
        {
          heading: "Pro, Max, or a smaller screen?",
          body: [
            "Here's how I'd think about it. Apple's spec sheet lists the same 4.7 lb weight for the 16-inch Pro and Max (2.14 kg against 2.15 kg), and the same 100 Wh battery. So you don't save a gram or gain much endurance by choosing the Pro. Apple rates the Pro for up to 24 hours of video and the Max for up to 22. The reason to pick the Pro is money.",
            "The reason to pick the Max is a workload that's already hitting limits: long 8K timelines, big 3D scenes, local AI models that need more than 64GB. If you can't name the project that's slow today, you probably don't need it.",
            "The 14-inch is a different decision. Apple lists the 14-inch M5 Pro at 3.5 lb with a 72.4 Wh battery, a full 1.2 lb lighter. That's a real difference on a commute. What you lose is screen area for timelines and side-by-side windows.",
          ],
        },
        {
          heading: "The screen, and the one you're not getting",
          body: [
            "Apple lists the display at 16.2 inches, 3456 by 2234 at 254 ppi, mini-LED, with up to 1000 nits sustained full-screen and 1600 nits for HDR highlights. Contrast is 1,000,000:1, and ProMotion goes up to 120Hz. The camera sits in a notch. A nano-texture matte option exists, but it's a configuration choice, not something you can bolt on later.",
            <>
              The touchscreen model is another laptop: a 16.3-inch tandem OLED PROLED XDR display, which Apple rates at up to 2000 nits peak with 10,000,000:1 contrast. Apple's page also lists it as M5 Pro or M5 Max only. If that's what you want, see{" "}
              <a href="/best-macbooks-2026#macbook-pro-proled-xdr" className={link}>the 16.3-inch M5 Pro</a>. For the 16.2-inch M5 Max with 36GB and 2TB, our{" "}
              <a href="/best-macbooks-2026" className={link}>best MacBooks of 2026</a>{" "}
              guide has it.
            </>,
          ],
        },
        {
          heading: "Ports, power and what's in the box",
          body: [
            "Three Thunderbolt 5 ports (Apple says up to 120Gb/s), HDMI, an SDXC slot, MagSafe 3 and a headphone jack. That's enough that a photographer or presenter can skip the dongle bag. The box has a 140W USB-C adapter and a 2 m USB-C to MagSafe 3 cable.",
            "Apple says the battery fast-charges with a 140W or higher USB PD source and recommends at least 94W to charge the machine at all. So a small travel charger isn't a real substitute on this one. Plan on carrying the big brick, or accept slow charging under load.",
          ],
        },
        {
          heading: "Is 24GB and 1TB the right build?",
          body: [
            "For 4K editing, large photo catalogs, music sessions with plenty of plug-ins and most coding, yes. I'd move up to 48GB if you run several virtual machines, work with big local models, or want to keep the laptop six or seven years. Memory is the part that ages an Apple laptop first.",
            "Storage I'd treat differently. 1TB plus a fast external drive for finished projects is cheaper than a bigger internal SSD. Thunderbolt 5 means the external drive doesn't have to feel external.",
            <>
              If you need somewhere to put those archives, our{" "}
              <a href="/mini-ssd-enclosure" className={link}>mini SSD enclosure guide</a>{" "}
              covers NVMe enclosures. Developers weighing this against other machines should also look at{" "}
              <a href="/best-laptops-developers-2026" className={link}>the best laptops for developers</a>.
            </>,
          ],
        },
        {
          heading: "Before you order",
          bullets: [
            "The title should say 16.2-inch, M5 Pro, 18-core CPU, 20-core GPU, 24GB, 1TB, Silver, and the item should be new.",
            "If it says 16.3-inch, touch or PROLED, it's the other laptop.",
            "A 48GB or 64GB machine is a different listing, not an upgrade you can add.",
          ],
        },
      ]}
      faqTitle="Things people ask before buying this one"
      faq={[
        { q: "Does it have a touchscreen?", a: "No. The touch OLED version is the 16.3-inch PROLED model, sold separately." },
        { q: "Can I add RAM or storage later?", a: "No. Both are soldered. The 20-core GPU M5 Pro comes in 24GB, 48GB and 64GB, and in 1TB, 2TB and 4TB, but only as separate configurations." },
        { q: "Is 16 inches too big for daily carry?", a: "For many people, yes. It's 4.7 lb before the charger. A 14-inch Pro or a 15-inch Air is kinder to your shoulder, and if you carry it daily I'd pick one of those." },
        { q: "When does the M5 Max make sense?", a: "When you already know your work runs out of GPU or memory: 8K video, heavy 3D, huge local models. For most editing, coding and audio work, the Pro is plenty." },
      ]}
      products={["MacBook Pro 16.2-inch Liquid Retina XDR, M5 Pro, 24GB, 1TB, Silver"]}
      dealBox={{ productName: "MacBook Pro 16.2-inch M5 Pro", href: URL }}
    />
  );
}
