import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-phones-2026";
const SEO_TITLE = "Best Phones 2026: Redmi, POCO, realme and Xiaomi Compared";
const TITLE = "Best Phones to Buy in 2026: Redmi, POCO, realme and Xiaomi";
const DESCRIPTION =
  "Phones worth buying in 2026 from Xiaomi, POCO and realme: Redmi Note 15 Pro 4G, POCO F8 Ultra, realme 16 Pro+ and Xiaomi 17T Pro, compared by battery, camera and chip. Check today's price.";
const IMG = illustrationPath("phone");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "phone" });
}

const products: RoundupProduct[] = [
  {
    id: "redmi-note-15-pro-4g",
    name: "Redmi Note 15 Pro 4G",
    label: "Best budget phone",
    asin: "AE-REDMI-NOTE-15-PRO-4G",
    url: ali("AE-REDMI-NOTE-15-PRO-4G"),
    why: "A big 6.77-inch 120Hz AMOLED screen, a 6,500mAh battery and a 200MP main camera, with 4G only.",
    specs: [
      ["Screen", "6.77-inch AMOLED, 120Hz"],
      ["Chip", "MediaTek Helio G200 Ultra"],
      ["Battery", "6,500mAh, 45W charging"],
      ["Camera", "200MP main with OIS, 8MP ultrawide"],
      ["Protection", "IP65, Gorilla Glass Victus 2 front"],
    ],
    body: [
      "GSMArena lists a 6.77-inch AMOLED screen at 120Hz, a 6,500mAh battery with 45W charging, stereo speakers and an IP65 rating. The main camera is 200MP with optical stabilisation, paired with an 8MP ultrawide.",
      "The weak spot is the chip. GSMArena calls the Helio G200 Ultra probably the weakest link and notes that the phone sits a step below its 5G sibling in almost every hardware way. It is also 4G only, so check that this suits your network.",
      "For calls, messaging, video and photos in good light, that is usually enough. For gaming, look at the POCO below.",
    ],
    cons: [
      "4G only",
      "Modest chipset, per GSMArena",
    ],
    skip: "you need 5G or play demanding games.",
  },
  {
    id: "poco-f8-ultra",
    name: "POCO F8 Ultra",
    label: "Best for performance",
    asin: "AE-POCO-F8-ULTRA",
    url: ali("AE-POCO-F8-ULTRA"),
    why: "Snapdragon 8 Elite Gen 5, a 6.9-inch 120Hz AMOLED screen and 100W charging.",
    specs: [
      ["Screen", "6.9-inch AMOLED, 120Hz, Dolby Vision"],
      ["Chip", "Snapdragon 8 Elite Gen 5"],
      ["Battery", "6,500mAh, 100W charging"],
      ["Protection", "IP68"],
    ],
    body: [
      "GSMArena says the F8 Ultra moves towards proper flagship territory, led by its cameras: a larger main sensor and a telephoto with 5x optical zoom. It runs the Snapdragon 8 Elite Gen 5.",
      "The screen grew to 6.9 inches, though the resolution dropped from 1440p on the previous model to 1200p, which GSMArena says most people won't notice. The battery is 6,500mAh with 100W charging, and the phone is IP68 rated.",
      "GSMArena also mentions a denim-like back finish and notes that the camera island resembles an iPhone's.",
    ],
    cons: [
      "Screen resolution lower than the previous model",
    ],
    skip: "you want the longest battery life on this page. The realme and Xiaomi below have 7,000mAh batteries.",
  },
  {
    id: "realme-16-pro-plus",
    name: "realme 16 Pro+",
    label: "Best camera focus",
    asin: "AE-REALME-16-PRO-PLUS",
    url: ali("AE-REALME-16-PRO-PLUS"),
    why: "A 200MP main camera, a 50MP telephoto with 3.5x optical zoom and a 7,000mAh battery.",
    specs: [
      ["Screen", "6.8-inch AMOLED, 144Hz"],
      ["Chip", "Snapdragon 7 Gen 4"],
      ["Battery", "7,000mAh, 80W charging"],
      ["Camera", "200MP main, 50MP 3.5x telephoto, 8MP ultrawide"],
      ["Protection", "IP68/IP69K"],
    ],
    body: [
      "GSMArena says realme focused mainly on the camera with the 16 Pro+, and that the hardware is what makes camera performance much better. The spec sheet lists a 200MP main camera with stabilisation and a 50MP telephoto with 3.5x optical zoom.",
      "The battery is 7,000mAh with 80W charging, the screen is a 6.8-inch AMOLED at 144Hz, and the phone carries IP68/IP69K protection.",
      "The chip is a Snapdragon 7 Gen 4, a mid-range part, so this is a camera and battery phone more than a gaming phone.",
    ],
    cons: [
      "Mid-range chipset",
    ],
    skip: "you want top gaming performance.",
  },
  {
    id: "xiaomi-17t-pro",
    name: "Xiaomi 17T Pro",
    label: "Best all-rounder",
    asin: "AE-XIAOMI-17T-PRO",
    url: ali("AE-XIAOMI-17T-PRO"),
    why: "A 7,000mAh battery, a 144Hz AMOLED screen and Leica-tuned cameras with a 5x periscope.",
    specs: [
      ["Screen", "6.83-inch AMOLED, 144Hz"],
      ["Battery", "7,000mAh"],
      ["Camera", "Leica-tuned, 50MP main and 50MP 5x periscope"],
      ["Protection", "IP68"],
    ],
    body: [
      "Trusted Reviews calls the 17T Pro more iterative than exciting, but still a very strong all-rounder. It highlights the 7,000mAh battery, which it says delivers all-day use and can stretch to two or three days for lighter users.",
      "The same review praises the 6.83-inch 144Hz AMOLED screen and the Leica-tuned cameras, with a 50MP main sensor and a 50MP 5x periscope. It notes IP68 dust and water resistance and a premium-feeling aluminium frame.",
    ],
    cons: [
      "Few upgrades over the previous model, per Trusted Reviews",
    ],
    skip: "you already own last year's model and are happy with it.",
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Phones"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most people the Xiaomi 17T Pro is the best all-rounder here, with a 7,000mAh battery and Leica-tuned cameras. The POCO F8 Ultra is the pick for speed, the realme 16 Pro+ for camera zoom and battery, and the Redmi Note 15 Pro 4G for a lower budget."
      intro={[
        "This guide used to compare the iPhone 17, Galaxy S26 Ultra and Pixel. I found no genuine brand-store listing for those phones on AliExpress, so it now covers phones that Xiaomi, POCO and realme sell through their own stores there.",
        "I haven't used these phones. Specs come from GSMArena's spec sheets and reviews and from Trusted Reviews, and I name the source where it matters.",
      ]}
      hero={{ src: IMG, alt: "Phones buying guide" }}
      tableTitle="Four phones compared"
      tableColumns={["Screen", "Battery", "Protection"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "The short answer",
        why: "My read",
        skip: "Not for you if",
        verdict: "If I had to choose",
        method: "Where the specs come from",
      }}
      howWePicked={
        <p className="text-muted-foreground leading-relaxed mb-4">
          I kept only phones sold by the brand's own AliExpress store. Specs come from GSMArena and Trusted Reviews. All of it is desk research. More on the process is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      buyingGuide={{
        heading: "What to check before you buy",
        points: [
          { title: "Network bands", body: "Imported phones can miss some local 4G or 5G bands. Check the band list on the listing against your carrier before ordering." },
          { title: "Global version", body: "Choose the Global version where the listing offers one, so language and Google services match what you expect." },
          { title: "4G or 5G", body: "The Redmi Note 15 Pro 4G has no 5G. The other three are 5G phones." },
          { title: "Charger in the box", body: "Check the listing, because what is included can differ by region." },
        ],
      }}
      verdict={[
        "The Xiaomi 17T Pro is my default for most people.",
        "Choose the POCO F8 Ultra for performance, the realme 16 Pro+ for zoom and battery, and the Redmi Note 15 Pro 4G if budget matters most and 4G is fine.",
      ]}
      faqTitle="Questions people ask before buying"
      faq={[
        { q: "Which phone has the biggest battery?", a: "The realme 16 Pro+ and Xiaomi 17T Pro both have 7,000mAh batteries, according to GSMArena and Trusted Reviews." },
        { q: "Is the Redmi Note 15 Pro 4G a 5G phone?", a: "No. GSMArena lists it as 4G only." },
        { q: "Will an imported phone work on my network?", a: "Usually, but check the supported bands on the listing against your carrier first." },
      ]}
      topics={["mobile", "deals"]}
    />
  );
}
