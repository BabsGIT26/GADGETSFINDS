import type { Metadata } from "next";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-foldable-phones-2026";
const SEO_TITLE = "Best Foldable Phones of 2026, Compared";
const TITLE = "Best Foldable Phones of 2026: Pixel, Galaxy Z Fold 8 and iPhone Duo";
const DESCRIPTION =
  "The best foldable phones of 2026: Pixel 11 Pro Fold, Galaxy Z Fold 8, Z Fold 8 Ultra and iPhone Duo compared by weight, screens, zoom and durability. Shop now.";
const IMG = illustrationPath("foldable");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "foldable" });
}

const products: RoundupProduct[] = [
  {
    id: "pixel-11-pro-fold",
    name: "Google Pixel 11 Pro Fold",
    label: "Best overall",
    url: amz("B0H6R2NGMZ"),
    why: "The only fold here with IP68 and a 5x telephoto.",
    specs: [
      ["Inner / cover screen", "8.0 in / 6.5 in"],
      ["Weight", "About 239 g"],
      ["Water resistance", "IP68"],
    ],
    body: [
      "Google's spec page lists an 8-inch inner screen, a 6.5-inch cover screen at 1080 x 2342, IP68 dust and water resistance, and a 5x telephoto. Samsung's two folds are both IP48, so they're rated for water but not for fine dust or sand. That's the biggest practical gap on this page, and I'd weigh it more than any camera spec if you take your phone to the beach.",
      "The inner screen is the same size as the Fold 8 Ultra's. What differs is the rest of the package. Google quotes 24-plus hours of battery from a 4,806mAh typical cell, and charging is slow by Samsung's standards, with about 50 percent in half an hour on a 30W charger. The telephoto sensor is only 10.8MP, so don't expect it to match a regular flagship's zoom quality. It's the best zoom in a foldable, not the best zoom in a phone.",
    ],
    skip: "pocket weight matters. At 8.4 ounces it's the second heaviest here, and noticeably heavier than the Galaxy Z Fold 8.",
    image: IMG,
  },
  {
    id: "galaxy-z-fold-8",
    name: "Samsung Galaxy Z Fold 8",
    label: "Best for everyday use",
    url: amz("B0H126B3KV"),
    why: "The lightest here, with a wide cover screen.",
    specs: [
      ["Inner / cover screen", "7.6 in / 5.5 in"],
      ["Weight", "201 g"],
      ["Water resistance", "IP48"],
    ],
    body: [
      "This isn't the successor to the Z Fold 7 in spirit, even though the name suggests it. Samsung now sells two book-style folds, and this one is the wider, lighter, media-first model. Per Samsung's press page it's 201 g, 81.9mm wide folded and 9.7mm thick closed, with a 4,800mAh typical battery and a 45W charger that gets you 63 percent in about half an hour.",
      "The trade for that low weight is on the back. There are only two rear cameras (50MP main and 50MP ultrawide) and the zoom is a 2x optical-quality crop, not a dedicated telephoto. Samsung's Fold 8 Ultra has the telephoto and the 200MP sensor. For reading, video calls and a decent pocket experience, this is the one I'd reach for, but I wouldn't buy it for photography.",
    ],
    skip: "you shoot a lot of zoomed photos or want dust protection. It has no telephoto and an IP48 rating.",
    image: IMG,
  },
  {
    id: "galaxy-z-fold-8-ultra",
    name: "Samsung Galaxy Z Fold 8 Ultra",
    label: "Biggest screen",
    url: amz("B0H12KX1X4"),
    why: "8-inch inner screen and a 200MP main camera.",
    specs: [
      ["Inner / cover screen", "8.0 in / 6.5 in"],
      ["Weight", "215 g"],
      ["Water resistance", "IP48"],
    ],
    body: [
      "Think of this as last year's Z Fold 7 with the complaints addressed. Android Authority notes a 20 percent wider opening gap on the Armor Flex Hinge, so you can pry it open without a fingernail, and a new Flex Titanium layer under the OLED that Samsung says nearly eliminates the visible crease. PhoneArena lists a 5,000mAh silicon-carbon battery and 45W wired charging.",
      "It's the thinnest of the group when open at about 4.1mm, and the camera set is the best here on paper: a 200MP main, a 50MP ultrawide and a 3x telephoto. That 3x is shorter than the Pixel's 5x, though, so the Pixel still reaches further.",
    ],
    skip: "you want the lightest fold, or IP68. The regular Fold 8 weighs 14 g less, and the Pixel handles dust.",
    image: IMG,
  },
  {
    id: "iphone-duo",
    name: "Apple iPhone Duo",
    label: "Best for iPhone users",
    url: amz("B0HJJ2N76L"),
    why: "Apple's first foldable, built for people staying on iOS.",
    specs: [
      ["Inner / cover screen", "7.6 in / 5.4 in"],
      ["Weight", "About 254 g"],
      ["Water resistance", "IP68"],
    ],
    body: [
      "Apple took a different route from everyone else. It's shaped like a passport: wide and short, 117.8mm tall and 164.6mm across when open, with a 7.6-inch nano-texture inner display and a 5.4-inch cover screen. Apple's spec page lists a titanium frame, the A20 Pro chip, IP68 and up to 31 hours of video playback on the inner display.",
      "The Verge's review is worth reading before you commit. They liked how little of the crease you can see on the matte inner screen, but said you can feel it. Their listed downsides were that the cover display is too small to enjoy for something like TikTok, that it's heavier and bulkier than a standard phone, that it runs warm and that the cameras are just okay. I'd lean on the cover screen point most. If you live in vertical apps, the shape matters.",
      "The listing linked here is the 512GB Star White unlocked model. Apple and carriers sell other sizes and colors.",
    ],
    skip: "you want zoom, a light phone, or a normal-shaped cover screen. At 254 g it's the heaviest of the four and has 2x optical-quality zoom at most.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Foldable phones"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      labels={{ quick: "The pick, in short", why: "What you're getting", skip: "The catch", verdict: "Pick by compromise", method: "A note on sourcing" }}
      answer="The Google Pixel 11 Pro Fold is the foldable I'd buy for most people in 2026, mainly because it's the only one here with IP68 and a 5x telephoto. The Galaxy Z Fold 8 is the one to carry daily at 201 g, the Z Fold 8 Ultra has the best camera set and a slim open profile, and the iPhone Duo is the choice if you won't leave iOS."
      intro={[
        "Every foldable asks you to give something up. The question is what. This year the answer splits four ways: dust protection, weight, zoom, or a standard phone shape.",
        "I'd rather you decide which of those you can live without than chase the longest spec list. The table is a starting point.",
      ]}
      hero={{ src: IMG, alt: "Foldable phones compared" }}
      tableTitle="Foldable phones compared"
      tableColumns={["Inner / cover screen", "Weight", "Water resistance"]}
      products={products}
      extra={[
        {
          id: "weight-and-shape",
          heading: "Weight and shape matter more than the screen size",
          body: [
            "The inner screens are close: 7.6 inches on the Fold 8 and iPhone Duo, 8.0 on the Pixel and Fold 8 Ultra. Where they diverge is in the hand. The Fold 8 is 201 g, the Ultra 215 g, the Pixel about 239 g and the Duo 254 g. That 53 gram spread is more than the gap between most regular phones, and you feel it in a pocket after an hour.",
            "Shape is the other thing. The Duo is wide and short, the Fold 8 is wider than a typical Fold, and the Ultra and Pixel keep the tall phone-like format. Cover screens at 5.4 to 6.5 inches mean different amounts of typing before you need to unfold.",
          ],
        },
        {
          id: "older-models",
          heading: "Is the Galaxy Z Fold 6 still worth buying?",
          body: [
            "The Z Fold 6 came out in 2024 and has since been superseded by the Z Fold 7 and now the Fold 8 line. It can still be a fair buy as a clearly discounted new unit from a trusted seller, but a newer Fold will get software updates for longer. I'd only consider it if the saving is large, and I'd check the update window first.",
          ],
        },
        {
          id: "duo-and-cases",
          heading: "If you're going with the iPhone Duo",
          body: [
            <>
              Because the Duo opens and closes constantly, case choice matters more than on a normal phone. I put together a separate{" "}
              <a href="/iphone-duo-cases" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
                iPhone Duo cases guide
              </a>
              . And if you decide a foldable isn't for you, the{" "}
              <a href="/best-phones-2026" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
                best phones of 2026
              </a>{" "}
              list covers regular flagships.
            </>,
          ],
        },
      ]}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          I haven't folded a single one of these. The numbers come from the makers' own spec pages (Google, Samsung's press page, Apple) and from PhoneArena and Android Authority listings. Quoted complaints are credited to the outlet that made them, and my opinions are separate. See{" "}
          <a href="/how-we-research" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
            how we research
          </a>{" "}
          for the full approach.
        </p>
      }
      buyingGuide={{
        heading: "What each fold will cost you",
        points: [
          { title: "Dust", body: "IP68 (Pixel, iPhone Duo) covers dust and water. IP48 (both Samsung folds) covers water only. Dust and sand are what hurt hinges, so this is worth caring about." },
          { title: "Zoom", body: "Pixel: 5x telephoto. Fold 8 Ultra: 3x. iPhone Duo: 2x optical-quality crop. Fold 8: 2x optical-quality crop, no telephoto. Match this to how often you photograph distant things." },
          { title: "Weight", body: "Under 220 g feels like a regular large phone. Past 250 g, you notice." },
          { title: "Updates", body: "Google lists seven years of updates for its latest Pixels. Samsung also advertises long support, and I'd check the figure for the specific fold on its product page." },
        ],
      }}
      verdict={[
        "If you want one answer, buy the Pixel 11 Pro Fold. IP68 and a real telephoto are rare in this category.",
        "Pick the Fold 8 if you'd rather have a lighter phone and don't care about photos. Pick the Fold 8 Ultra for the best cameras and a refined hinge. Pick the Duo only if iOS is non-negotiable and you've accepted the weight.",
      ]}
      faqTitle="Foldable questions people ask"
      faq={[
        { q: "Which foldable should I buy?", a: "For most people, the Pixel 11 Pro Fold: IP68, a 5x telephoto and an 8-inch inner screen. If weight is your priority, the Galaxy Z Fold 8." },
        { q: "Will the crease bother me?", a: "It depends on the phone and on how you look at it. The Verge said you mostly can't see the Duo's crease but can feel it, and Samsung says the Fold 8 Ultra's titanium layer nearly eliminates the visible one. You'll only know once it's in your hands, so check the seller's return window." },
        { q: "Is it worth paying more for a foldable?", a: "If you read, multitask or watch video on your phone a lot, yes. If you mostly message and take photos, a regular flagship zooms better and costs less." },
        { q: "Is there a foldable iPhone?", a: "Yes. The iPhone Duo is Apple's first foldable, with a 7.6-inch inner display and a 5.4-inch cover screen. The iPhone Duo cases guide covers protection, and the best phones guide covers regular flagships." },
      ]}
      dealBox={{ productName: "Top Foldable Phones 2026", href: `https://www.amazon.com/s?k=foldable+phones&tag=${TAG}` }}
    />
  );
}
