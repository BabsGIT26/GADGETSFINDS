import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/samsung-galaxy-s26-ultra-article";
const URL = "https://link.amazon/B0fmcHcOS";
const URL_512 = "https://link.amazon/B04x4GPvX";
const ASIN = "B0G4SX9GDX";
const SEO_TITLE = "Galaxy S26 Ultra 256GB Holiday Deal";
const TITLE = "Samsung Galaxy S26 Ultra";
const DESCRIPTION =
  "Unlocked Galaxy S26 Ultra 256GB, 20% off in the holiday deals. Privacy Display, 200MP camera, and 60W charging. Check it on Amazon.";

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
      updated="December 2026"
      showSourceNote={false}
      topics={["mobile"]}
      answer="The unlocked Galaxy S26 Ultra 256GB is the same 2026 flagship as the 512GB model, and it is the one at 20% off in the holiday deals."
      image={{ src: illustrationPath("phone"), alt: "Samsung Galaxy S26 Ultra", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="The 256GB unlocked Ultra while that listing is 20% off for the holiday deals"
      glance={[
        ["This listing", "256GB, unlocked, 20% off in the holiday deals"],
        ["Memory", "12GB of RAM on the 256GB and the 512GB. No card slot"],
        ["Display", "6.9-inch Dynamic AMOLED 2X, 1440 by 3120, 120Hz, HDR10+"],
        ["Privacy", "Built-in Privacy Display. Whole screen, an app, or alerts"],
        ["Chip", "Snapdragon 8 Elite Gen 5 for Galaxy"],
        ["Cameras", "200MP main, 10MP 3x, 50MP 5x, 50MP ultrawide, 12MP front"],
        ["Battery", "5,000 mAh. 60W Super Fast Charging 3.0"],
        ["Body", "S Pen. IP68. US 1-year warranty on the unlocked phone"],
      ]}
      why={[
        "The holiday listing is the 256GB unlocked Galaxy S26 Ultra, at 20% off. Samsung gives that storage 12GB of RAM, the same memory as the 512GB model. The 1TB model is the one with 16GB. There is no memory card slot on any of them.",
        "Privacy Display is built into the panel, and Samsung offers it only on the S26 Ultra. Turn it on from the Quick Panel. Straight on, the screen stays readable. From the side it dims. It can cover the whole screen, one app, or incoming notifications and passwords. The phone is unlocked, and the S Pen is part of the Ultra.",
      ]}
      sections={[
        {
          heading: "256GB or 512GB",
          body: [
            "The phone is the same either way: the display, the cameras, the chip, the battery, and the 12GB of RAM. The difference is the storage. 256GB is the holiday deal, at 20% off. Open that listing and confirm it still says 256GB, unlocked, and 20% off before you buy.",
            <>
              The 512GB model is the larger storage of the two with 12GB of RAM. It is a separate listing:{" "}
              <a href={URL_512} className={link} rel="nofollow sponsored">
                Galaxy S26 Ultra 512GB on Amazon
              </a>
              .
            </>,
          ],
        },
        {
          heading: "The display",
          body: [
            "The screen is a 6.9-inch Dynamic AMOLED 2X, 1440 by 3120, with a 1Hz to 120Hz refresh rate and HDR10+. Samsung rates peak brightness at up to 2,600 nits. The glass is Gorilla Armor 2, with an anti-reflective coating.",
            "Privacy Display is a hardware mode, not a plastic film. You choose what to hide: the full screen, specific apps, or alerts and passwords. People looking from an angle see a dimmed panel.",
          ],
        },
        {
          heading: "Cameras and Galaxy AI",
          body: [
            "The rear cameras are a 200MP main camera at f/1.4 with optical stabilization, a 10MP 3x telephoto at f/2.4, a 50MP 5x periscope at f/2.9, and a 50MP ultrawide at f/1.9. The front camera is 12MP. Video goes up to 8K.",
            <>
              Galaxy AI covers the photo and editing tools in One UI 8.5, including Now Brief. For how this phone sits next to the other 2026 flagships, see our{" "}
              <a href="/best-phones-2026" className={link}>best phones of 2026</a>.
            </>,
          ],
        },
        {
          heading: "Charging and the battery",
          body: [
            "The battery is 5,000 mAh. Wired charging is Super Fast Charging 3.0 at 60W. Samsung says that reaches about 75% in around 30 minutes. The power adapter is sold separately. Use a Samsung 60W charger if you want that speed.",
            "The phone also supports Super Fast Wireless Charging and Wireless PowerShare. Wireless is slower than the 60W cable.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "The button below is the 256GB holiday listing. Confirm it says Galaxy S26 Ultra, 256GB, unlocked, sold new, and that the 20% off is still on the page.",
            "256GB and 512GB both have 12GB of RAM. The 1TB model is the one with 16GB.",
            "There is no memory card slot.",
            "A 60W charger is not in the box.",
          ],
        },
      ]}
      faqTitle="Galaxy S26 Ultra questions"
      faq={[
        { q: "Which storage is 20% off?", a: "The 256GB unlocked listing is the holiday deal at 20% off. The 512GB model is a separate listing." },
        { q: "Does the 256GB model have less RAM?", a: "No. Samsung pairs both the 256GB and the 512GB models with 12GB of RAM. The 1TB model has 16GB." },
        { q: "What is Privacy Display?", a: "A built-in mode on the S26 Ultra. From the side the screen dims, while it stays readable straight on. It can hide the whole screen, one app, or notifications and passwords." },
        { q: "Does the box include a charger?", a: "No. Super Fast Charging 3.0 is 60W, and Samsung sells the adapter separately. A lower-watt charger still works, just slower." },
      ]}
      products={["Samsung Galaxy S26 Ultra, unlocked, 256GB"]}
      dealBox={{ productName: "Samsung Galaxy S26 Ultra 256GB", href: URL }}
    />
  );
}
