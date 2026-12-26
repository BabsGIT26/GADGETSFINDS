import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { ali } from "@/lib/aliexpress";

const PATH = "/iphone-16-pro-refurbished";
const KEY = "3256813324217211";
const URL = ali(KEY);
const SEO_TITLE = "Refurbished iPhone 16 Pro Deal on AliExpress";
const TITLE = "iPhone 16 Pro Deal";
const DESCRIPTION =
  "Refurbished iPhone 16 Pro on AliExpress: A18 Pro, titanium, 48MP camera with 5x zoom and a 6.3-inch 120Hz screen. What to check before you buy.";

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
      answer="The iPhone 16 Pro is the smaller Pro, and it still has the camera that matters. A 48MP main camera, 5x optical zoom, the A18 Pro chip, and a 6.3-inch 120Hz screen in a titanium frame."
      image={{ src: "/photos/iphone-16-pro.jpg", alt: "Apple iPhone 16 Pro, front and back", tight: true }}
      cta={{ href: URL, hidePrice: true }}
      bestFor="Someone who wants the smaller Pro iPhone, with a 48MP camera and 5x zoom"
      glance={[
        ["Display", "6.3-inch OLED, 120Hz"],
        ["Chip", "A18 Pro"],
        ["Cameras", "48MP main, 48MP ultra wide, 12MP 5x telephoto"],
        ["Frame", "Titanium, Ceramic Shield front"],
        ["Controls", "Camera Control and the Action button"],
        ["Storage on the listing", "128GB, 256GB, 512GB, and 1TB"],
        ["SIM", "eSIM"],
        ["Port", "USB-C"],
      ]}
      why={[
        "The 16 Pro is the one you can still use in one hand. The screen is 6.3 inches, with ProMotion up to 120Hz, and the chip is the A18 Pro.",
        "The main camera is 48MP. The telephoto is a 12MP lens with 5x optical zoom, and there is a 48MP ultra wide next to it. Camera Control sits on the side, and the Action button is on the other.",
      ]}
      sections={[
        {
          heading: "The camera",
          body: [
            "Five times optical zoom is the reason to pick the Pro over a regular iPhone 16. The 48MP main camera handles the everyday shots, and the telephoto covers the ones you used to walk toward.",
          ],
        },
        {
          heading: "The phone",
          body: [
            "The frame is titanium. The front is Ceramic Shield. It charges over USB-C and supports MagSafe. The listing has 128GB, 256GB, 512GB, and 1TB.",
          ],
        },
      ]}
      faqTitle="iPhone 16 Pro questions"
      faq={[
        { q: "How far does the camera zoom?", a: "The telephoto lens is 5x optical zoom." },
        { q: "Which chip is in it?", a: "The A18 Pro." },
        { q: "Which storage sizes are on the listing?", a: "128GB, 256GB, 512GB, and 1TB." },
      ]}
      products={["iPhone 16 Pro"]}
      dealBox={{ productName: "iPhone 16 Pro", href: URL }}
    />
  );
}
