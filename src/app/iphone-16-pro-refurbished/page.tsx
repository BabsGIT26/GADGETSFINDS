import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { ali } from "@/lib/aliexpress";

const PATH = "/iphone-16-pro-refurbished";
const KEY = "3256813324217211";
const URL = ali(KEY);
const SEO_TITLE = "Refurbished iPhone 16 Pro A3083";
const TITLE = "iPhone 16 Pro Refurbished";
const DESCRIPTION =
  "Refurbished iPhone 16 Pro, model A3083, on AliExpress. Confirm the storage, color, battery, and warranty on the listing before you buy.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "phone",
    ogImage: "https://www.gadgets-finds.com/photos/iphone-16-pro-og.jpg",
  });
}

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
      answer="This listing is a refurbished iPhone 16 Pro, model A3083. It is not a new phone from Apple. Check the storage, color, battery, and warranty on the listing before you pay."
      image={{ src: "/photos/iphone-16-pro.jpg", alt: "Apple iPhone 16 Pro, front and back", tight: true }}
      cta={{ href: URL, hidePrice: true }}
      bestFor="Someone who wants an unlocked US iPhone 16 Pro and will read the refurbished grade first"
      glance={[
        ["Model", "A3083, the US iPhone 16 Pro"],
        ["Condition", "Refurbished, not new"],
        ["Storage on the listing", "128GB, 256GB, 512GB, and 1TB"],
        ["Display", "6.3-inch OLED, 120Hz"],
        ["Chip", "A18 Pro"],
        ["Cameras", "48MP main, 48MP ultra wide, 12MP 5x telephoto"],
        ["SIM", "US model is eSIM only. No physical SIM tray"],
        ["Port", "USB-C"],
      ]}
      why={[
        "A3083 is Apple's US iPhone 16 Pro. The frame is titanium, the front is Ceramic Shield, and the phone has Camera Control and the Action button. The screen is a 6.3-inch Super Retina XDR display with ProMotion up to 120Hz.",
        "The listing sells more than one storage size. The button opens the variant that was saved. Confirm that the page still says the storage and color you want. A refurbished phone can have a replaced battery or a battery-health number below 100 percent, and the seller's warranty is whatever that listing states.",
      ]}
      sections={[
        {
          heading: "What to check on the listing",
          bullets: [
            "Storage and color match the phone you mean to buy.",
            "The grade, the battery health, and what the warranty covers.",
            "Unlocked, and that it is model A3083 if you need the US eSIM phone.",
            "Whether a cable or a charger is in the box. A refurbished unit often is not in Apple's retail box.",
          ],
        },
        {
          heading: "What the US 16 Pro is",
          body: [
            "Apple's US iPhone 16 Pro has no SIM card slot. Service is eSIM only. It is rated IP68, charges over USB-C, and supports MagSafe. Face ID is built in. Those are the model's specs, not a test of this particular used unit.",
            "Buy it as a used phone with a seller warranty, not as a new iPhone. If the listing does not state battery health, unlocked status, and the return window, do not guess. Those details are on the AliExpress page.",
          ],
        },
      ]}
      faqTitle="Refurbished iPhone 16 Pro questions"
      faq={[
        { q: "Is this a new iPhone?", a: "No. The listing is a refurbished iPhone 16 Pro." },
        { q: "Which storage does the button open?", a: "The saved variant on this listing. The same listing also offers 128GB, 256GB, 512GB, and 1TB, so read the storage line before you pay." },
        { q: "Does the US model take a physical SIM?", a: "No. A3083 is the US iPhone 16 Pro, and that model is eSIM only." },
      ]}
      products={["Refurbished iPhone 16 Pro A3083"]}
      dealBox={{ productName: "Refurbished iPhone 16 Pro", href: URL }}
    />
  );
}
