import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/iphone-18-pro-max";
const ASIN = "B0HJHXTRFQ";
const URL = ali(ASIN);
const SEO_TITLE = "iPhone 18 Pro Max 512GB Review";
const TITLE = "iPhone 18 Pro Max (Black, 512GB, Unlocked)";
const DESCRIPTION =
  "Apple iPhone 18 Pro Max in Black, 512GB, unlocked: variable-aperture camera, A20 Pro and a 6.9-inch display. Who should buy it. Check today's price.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "phone" });
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Phones"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topCta={false}
      labels={{ bestFor: "Who it's for", why: "What's actually new", skip: "Think twice if" }}
      topics={["mobile"]}
      answer="The iPhone 18 Pro Max is the one to buy if you want the biggest screen and the longest battery Apple makes. The headline camera change, a variable aperture, is less exciting than it sounds, and the phone is heavy at 249 g. If you already own a 17 Pro Max, I'd sit this year out."
      image={{ src: illustrationPath("phone"), alt: "Apple iPhone 18 Pro Max in Black", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="People who want the largest iPhone, plenty of storage and an unlocked phone"
      glance={[
        ["Screen", "6.9-inch OLED, 2868 x 1320, 460 ppi, up to 120Hz, 3000 nits outdoor peak"],
        ["Chip", "A20 Pro (2 super cores, 4 efficiency), 7-core GPU, 12GB RAM per reviews"],
        ["Rear cameras", "48MP main (f/1.48 to f/4), 48MP ultra wide, 48MP 4x telephoto"],
        ["Front camera", "18MP Center Stage"],
        ["Battery", "Apple rates video playback at up to 45 hours"],
        ["Charging", "Wired about 50% in 15 minutes with a 60W adapter; MagSafe and Qi2 to 25W"],
        ["SIM", "Dual eSIM only"],
        ["Size", "163.4 x 78.0 x 8.75 mm, 249 g"],
        ["In the box", "Phone and a 1 m USB-C cable, no adapter"],
      ]}
      why={[
        "The new part is the main camera's physical iris. It's a six-blade aperture stepping through f/1.48, f/1.8, f/2.8 and f/4. Digital Camera World, reviewing it, wasn't convinced it matters for most photos, since on a sensor this small the depth-of-field change is subtle. I'd agree: treat it as a nice extra, not a reason to upgrade.",
        "The 48MP telephoto is 4x (100 mm) natively. Apple's 8x figure is an optical-quality crop of that sensor, and the 16x range goes further with digital help. Digital Camera World also found long zoom trails the best Chinese flagships.",
        "What I'd actually get excited about is battery. Apple rates video playback at up to 45 hours, against 36 on the smaller 18 Pro. Digital Camera World reported about a day and a half in its own mixed use, and Expert Reviews named battery in its headline.",
      ]}
      skip={[
        "You have a 17 Pro Max. Digital Camera World's verdict is that there's little here to justify upgrading, and Expert Reviews says it looks very much like last year's phone, with the same camera plateau and the same aluminum and glass body.",
        "Pocketability matters. At 249 g and 6.9 inches it's a two-handed phone, and Expert Reviews lists 'big and heavy' as a con. The 18 Pro has the same camera system in a 211 g body.",
        "Your carrier still hands you a physical SIM. Apple lists dual eSIM only and says it isn't compatible with physical SIM cards.",
      ]}
      sections={[
        {
          heading: "Why I'd still pick it over the smaller Pro",
          body: [
            "Everything that matters for photos is shared between the two. The cameras, the A20 Pro and the 3000-nit peak outdoor brightness match. The Max gets the big screen, a bigger battery (45 hours of video against 36) and Apple's own 'typical use' figure of up to 30 hours against 24.",
            "So the decision is really size. If you watch video, read on the phone or use maps in the car, take the Max. If the phone lives in a jeans pocket, take the Pro and don't feel bad.",
          ],
        },
        {
          heading: "Display and body",
          body: [
            "Apple lists the screen as a 6.9-inch Super Retina XDR OLED with adaptive refresh up to 120Hz, an always-on mode, an anti-reflective coating and 2,000,000:1 typical contrast. Peak outdoor brightness is 3000 nits. The front is Ceramic Shield 2, the frame is aluminum, and the rating is IP68.",
            "Black is a quiet color. Apple's other finishes are Silver, Glacier and Burgundy.",
          ],
        },
        {
          heading: "Charging, and the charger you won't find in the box",
          body: [
            "The box has a 1 m USB-C cable and nothing else. For Apple's quick-charge figure of about 50% in 15 minutes you need a 60W adapter that supports Adjustable Voltage Supply, which is sold separately. MagSafe at 35W or higher gets about 50% in 30 minutes per Apple, and wireless charging is capped at 25W.",
            "If you already have a good USB-C laptop charger, it may do the job, but check its PD specs first.",
          ],
        },
        {
          heading: "A few buying notes",
          bullets: [
            "Match the listing: Black, 512GB, unlocked, new.",
            "Check your carrier handles eSIM before you port a number.",
            "A case adds noticeable weight to an already heavy phone.",
            <>
              Comparing flagships? Our{" "}
              <a href="/best-phones-2026" className={link}>best phones of 2026</a>{" "}
              covers the field.
            </>,
          ],
        },
      ]}
      faqTitle="Before you spend the money"
      faq={[
        { q: "How long will the battery last?", a: "Apple says up to 45 hours of video and 30 hours of typical use. Digital Camera World got about a day and a half from mixed use, so I'd plan on that rather than the headline figure." },
        { q: "Is there a charger included?", a: "No. Just a 1 m USB-C cable." },
        { q: "Does it take a physical SIM?", a: "No. It's dual eSIM only, with two active at once and room for eight or more stored." },
        { q: "Is the variable aperture worth it?", a: "For most people, not really. Think of it as a tool for people who like manual control, and don't pay extra for it alone." },
      ]}
      products={["Apple iPhone 18 Pro Max Black 512GB Unlocked"]}
      dealBox={{ productName: "iPhone 18 Pro Max (Black, 512GB, unlocked)", href: URL }}
    />
  );
}
