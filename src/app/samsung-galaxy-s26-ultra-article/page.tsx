import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/samsung-galaxy-s26-ultra-article";
const URL = "https://link.amazon/B04x4GPvX";
const ASIN = "B0G4SZ6SJY";
const SEO_TITLE = "Galaxy S26 Ultra 512GB Unlocked";
const TITLE = "Samsung Galaxy S26 Ultra 512GB";
const DESCRIPTION =
  "Unlocked Galaxy S26 Ultra with 512GB, a Privacy Display, a 200MP camera, and 60W Super Fast Charging 3.0. Check today's price on Amazon.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "phone",
    asin: ASIN,
  });
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Phones"
      title={TITLE}
      description={DESCRIPTION}
      showSourceNote={false}
      topics={["mobile"]}
      answer="The unlocked Galaxy S26 Ultra 512GB is Samsung's 2026 flagship, with a built-in Privacy Display, a 200MP camera, and 60W Super Fast Charging 3.0."
      image={{ src: illustrationPath("phone"), alt: "Samsung Galaxy S26 Ultra 512GB", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="Someone who wants the 512GB unlocked Ultra, with the Privacy Display, for a US warranty"
      glance={[
        ["Storage", "512GB with 12GB of RAM. No memory card slot"],
        ["Display", "6.9-inch Dynamic AMOLED 2X, 1440 by 3120, 120Hz, HDR10+"],
        ["Privacy", "Built-in Privacy Display. Whole screen, an app, or alerts"],
        ["Chip", "Snapdragon 8 Elite Gen 5 for Galaxy"],
        ["Cameras", "200MP main, 10MP 3x, 50MP 5x, 50MP ultrawide, 12MP front"],
        ["Battery", "5,000 mAh. 60W Super Fast Charging 3.0"],
        ["Software", "Android 16 with One UI 8.5"],
        ["Body", "Unlocked. S Pen. IP68. US 1-year warranty"],
      ]}
      why={[
        "Privacy Display is built into the panel, and Samsung offers it only on the S26 Ultra. Turn it on from the Quick Panel. Straight on, the screen stays readable. From the side it dims, so a person next to you does not get a clear view. It can cover the whole screen, one app, or incoming notifications and passwords.",
        "The 512GB model comes with 12GB of RAM and no card slot. The phone is unlocked, so it is not tied to one US carrier, and the listing includes a US 1-year warranty. The S Pen is part of the Ultra.",
      ]}
      sections={[
        {
          heading: "The display",
          body: [
            "The screen is a 6.9-inch Dynamic AMOLED 2X, 1440 by 3120, with a 1Hz to 120Hz refresh rate and HDR10+. Samsung rates peak brightness at up to 2,600 nits. The glass is Gorilla Armor 2, with an anti-reflective coating.",
            "Privacy Display is the feature that is new on this phone. It is a hardware mode, not a plastic film. You choose what to hide: the full screen, specific apps, or alerts and passwords. People looking from an angle see a dimmed panel.",
          ],
        },
        {
          heading: "Cameras and Galaxy AI",
          body: [
            "The rear cameras are a 200MP main camera at f/1.4 with optical stabilization, a 10MP 3x telephoto at f/2.4, a 50MP 5x periscope at f/2.9, and a 50MP ultrawide at f/1.9. The wider main and 5x apertures are the camera change from the S25 Ultra. The front camera is 12MP.",
            <>
              Video goes up to 8K. Galaxy AI covers the usual photo and editing tools in One UI 8.5, including Now Brief. For how this phone sits next to the other 2026 flagships, see our{" "}
              <a href="/best-phones-2026" className={link}>best phones of 2026</a>.
            </>,
          ],
        },
        {
          heading: "Charging and the battery",
          body: [
            "The battery is 5,000 mAh. Wired charging is Super Fast Charging 3.0 at 60W, up from 45W on the previous Ultra. Samsung says that reaches about 75% in around 30 minutes. The power adapter is sold separately. Use a Samsung 60W charger if you want that speed.",
            "The phone also supports Super Fast Wireless Charging and Wireless PowerShare. Wireless is slower than the 60W cable.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says Galaxy S26 Ultra, 512GB, unlocked, 2026, sold new, with a US 1-year warranty.",
            "The 512GB model has 12GB of RAM. The 1TB model is the one with 16GB.",
            "There is no memory card slot.",
            "A 60W charger is not in the box.",
          ],
        },
      ]}
      faqTitle="Galaxy S26 Ultra questions"
      faq={[
        { q: "Is this the unlocked 512GB Galaxy S26 Ultra?", a: "Yes. This listing is the unlocked 512GB model with a US 1-year warranty. It has 12GB of RAM." },
        { q: "What is Privacy Display?", a: "A built-in mode on the S26 Ultra. From the side the screen dims, while it stays readable straight on. It can hide the whole screen, one app, or notifications and passwords." },
        { q: "Does the box include a charger?", a: "No. Super Fast Charging 3.0 is 60W, and Samsung sells the adapter separately. A lower-watt charger still works, just slower." },
        { q: "What software does it run?", a: "Android 16 with One UI 8.5. The chip in the US unlocked model is the Snapdragon 8 Elite Gen 5 for Galaxy." },
      ]}
      products={["Samsung Galaxy S26 Ultra, unlocked, 512GB"]}
      dealBox={{ productName: "Samsung Galaxy S26 Ultra 512GB", href: URL }}
    />
  );
}
