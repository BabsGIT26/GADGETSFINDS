import type { Metadata } from "next";
import Link from "next/link";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-phones-2026";
const SEO_TITLE = "Best Phones 2026: iPhone 17 vs Galaxy S26";
const TITLE = "Best Phones to Buy in 2026: iPhone 17 vs Galaxy S26 Ultra";
const DESCRIPTION =
  "Best phones to buy in 2026, including iPhone 17 vs Galaxy S26 Ultra: size, cameras, S Pen, and who should pick Apple or Samsung. Check today's prices.";
const IMG = illustrationPath("phone");

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "phone" });
}

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;

const products: RoundupProduct[] = [
  {
    id: "galaxy-s26-ultra",
    name: "Samsung Galaxy S26 Ultra (256GB, unlocked)",
    label: "Best Android flagship",
    url: amz("B0G4SWDH8P"),
    why: "6.9-inch QHD screen, S Pen, and two telephoto lenses.",
    specs: [
      ["Screen", "6.9-inch QHD AMOLED, 120Hz"],
      ["Chip", "Snapdragon 8 Elite Gen 5 for Galaxy"],
      ["Cameras", "200MP main, 50MP ultrawide, 10MP 3x and 50MP 5x telephoto"],
      ["Extras", "Built-in S Pen, 5,000mAh, 60W wired charging"],
    ],
    body: [
      "This is the phone I'd point an Android person to if money isn't the first question. Samsung's spec sheet gives it a 5,000mAh battery, 60W wired and 25W wireless charging, and four rear cameras, including a 5x periscope. It launched in March 2026 and weighs about 214 grams, which is still a lot of phone.",
      "The headline feature is the Privacy Display, which narrows who can see the screen from the side. Tom's Guide liked it, and also pointed out the tradeoff: viewing angles are narrower than on the S25 Ultra. Their other two complaints were a very large camera bump and no built-in Qi2 magnets, so wireless chargers and magnetic accessories need a case that adds them. I'd count the magnets as a real nuisance if you own MagSafe-style gear.",
      "One more thing worth knowing before you click anything: check that the listing is the US unlocked model and that the seller is Amazon itself.",
    ],
    buy: "You'll use the S Pen or the 5x zoom, you read and watch video a lot, and you don't mind a phone that's tall and heavy.",
    skip: "you want a phone you can reach across with one thumb, or the S Pen and periscope zoom would sit unused. The S26 FE does the day-to-day job for far less.",
  },
  {
    id: "pixel-11-pro-xl",
    name: "Google Pixel 11 Pro XL (256GB, unlocked)",
    label: "Best for Google software",
    url: amz("B0H83824JZ"),
    why: "Clean Android, Gemini features and a 5x telephoto.",
    specs: [
      ["Screen", "6.8-inch Super Actua LTPO OLED, up to 120Hz"],
      ["Chip", "Google Tensor G6"],
      ["Cameras", "50MP main, 48MP ultrawide, 48MP 5x telephoto"],
      ["Extras", "IP68, 5,115mAh typical battery, Qi2.2 magnets built in"],
    ],
    body: [
      "Pixels are bought for the software, and the Pro XL is the one to look at if that's you. Google promises seven years of OS, security and Pixel Drop updates, which beats nearly everything else here. The phone also has magnets built in for Qi2.2 charging at up to 25W, something the S26 Ultra lacks. PhoneArena called it the only Android phone with Qi2.2 and magnets when it reviewed it.",
      "It isn't a speed champion. PhoneArena's benchmarks put the Tensor G6 well behind the latest Snapdragon and Apple chips, and Android Central noted a slightly smaller battery than the previous generation and low-frequency PWM dimming on the screen. If you're sensitive to flicker, that last point could rule the phone out. Google's own 30-plus hour battery claim comes with footnotes, so treat it as a best case.",
    ],
    buy: "Camera processing, Gemini features and long update support matter more to you than benchmark charts.",
    skip: "you play demanding games, or screen flicker gives you headaches. Also skip it if you want a stylus.",
    cons: ["Tensor G6 trails Snapdragon 8 Elite Gen 5 and Apple's A-series in reviewers' benchmarks", "Low-frequency PWM dimming, per Android Central"],
  },
  {
    id: "galaxy-s26-fe",
    name: "Samsung Galaxy S26 FE (256GB, unlocked)",
    label: "Best value",
    url: amz("B0H7SPJHDH"),
    why: "Most of the Galaxy software for a much lower price.",
    specs: [
      ["Screen", "6.7-inch FHD+ AMOLED, 120Hz"],
      ["Chip", "Exynos 2500"],
      ["Cameras", "50MP main, 12MP ultrawide, 8MP 3x telephoto"],
      ["Extras", "4,900mAh, 45W wired charging, 7 years of updates"],
    ],
    body: [
      "Samsung's own page lists a 6.7-inch FHD+ screen at 120Hz, a 4,900mAh battery, a 50MP main camera with OIS and an 8MP 3x telephoto. Samsung also promises up to seven OS upgrades and seven years of security patches. For a phone this much cheaper than the Ultra, that's an unusually long promise.",
      "One discrepancy to flag: some listings and older write-ups name the Exynos 2400, but Samsung's US page and GSMArena both list the Exynos 2500. It weighs about 193 grams, so it's noticeably easier to carry than the Ultra.",
      "The compromise is the camera hardware. You get 3x optical zoom, not the periscope, and a smaller sensor setup. Honestly, most people photographing kids and dinner won't miss the difference.",
    ],
    buy: "You want a Galaxy that feels current for years without paying for a stylus and a periscope lens.",
    skip: "you shoot a lot of distant subjects or in dim venues. The Ultra's telephoto lenses are the whole point of that phone.",
  },
  {
    id: "iphone-17",
    photoAsin: "B0FQFM95MD",
    name: "Apple iPhone 17",
    label: "Best iPhone for most people",
    why: "The base iPhone finally has a 120Hz screen.",
    specs: [
      ["Screen", "6.3-inch OLED, ProMotion 120Hz"],
      ["Chip", "Apple A19"],
      ["Cameras", "48MP main and 48MP ultrawide"],
      ["Extras", "256GB base storage, IP68, 177g"],
    ],
    body: [
      "Per Apple's spec sheet, the iPhone 17 has a 6.3-inch OLED with ProMotion up to 120Hz, an always-on display, 256GB as the starting size and a 177 gram body. Video playback is rated up to 30 hours, and a 40W adapter gets you 50 percent in about 20 minutes.",
      "It has no real telephoto. Apple calls the 2x a 12MP optical-quality crop from the 48MP main sensor, and past that you're on digital zoom up to 10x. That's the honest dividing line between this and the Pro models, or the Galaxy Ultra.",
      "Apple sells it directly and through carriers, and I couldn't confirm a new unlocked listing sold by Amazon. That's why this one has no buy button.",
    ],
    buy: "You're already on iMessage, an Apple Watch or AirPods, and you want a phone small enough for one hand.",
    skip: "you want a telephoto lens or a bigger screen. Look at Apple's Pro models or the Galaxy S26 Ultra.",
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
      labels={{ quick: "Short version", why: "My read", buy: "Who it suits", skip: "Where I'd walk away", verdict: "What I'd buy", method: "Where these notes come from" }}
      answer="Decide iPhone or Android first, because that choice outweighs every spec. On Android, I'd buy the Galaxy S26 Ultra if you want the biggest screen, the S Pen and the best zoom, the Pixel 11 Pro XL if you care about Google's software and seven years of updates, and the Galaxy S26 FE if you'd rather keep the money. On iPhone, the iPhone 17 is the one for most people."
      intro={[
        "Spec sheets matter less than where your messages, photos, watch and earbuds already live. Moving platforms means re-buying apps, losing iMessage threads and re-learning gestures, and that's a bigger cost than any camera difference between these phones.",
        "Once the platform is settled, it comes down to size. A 6.3-inch phone and a 6.9-inch phone are different daily objects. If you'd rather have a phone that unfolds, I covered those separately in the foldable phones guide.",
      ]}
      hero={{ src: IMG, alt: "Best phones of 2026 buying guide" }}
      tableTitle="Best phones of 2026 compared"
      tableColumns={["Screen", "Chip", "Cameras"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      extra={[
        {
          id: "galaxy-s26-ultra-review",
          heading: "More on the Galaxy S26 Ultra",
          body: [
            <>
              I wrote a longer piece on this phone, covering the 256GB and 512GB unlocked models, the Privacy Display and who should pass: the{" "}
              <Link href="/samsung-galaxy-s26-ultra" className="underline decoration-amber-500/80 underline-offset-4 hover:text-foreground">
                full Samsung Galaxy S26 Ultra review
              </Link>
              .
            </>,
          ],
        },
        {
          id: "iphone-17-vs-galaxy-s26-ultra",
          heading: "iPhone 17 vs Galaxy S26 Ultra",
          body: [
            "They aren't really rivals. One is 6.3 inches and 177 grams with two rear cameras. The other is 6.9 inches and 214 grams with four, a stylus and a 5x periscope. If a friend asked me which to buy and said nothing else, I'd ask what's in their pocket and on their wrist now.",
            "Apple's phone wins on size and resale simplicity. Samsung's wins on zoom, screen area and charging speed (60W wired against Apple's 40W adapter figure). The Ultra's Privacy Display is the one genuinely new idea, though Tom's Guide found it narrows viewing angles.",
            <>
              If you like Samsung's software but find the Ultra too big, the Galaxy S26 FE above is the answer. And if you want something that opens into a tablet, see the{" "}
              <Link href="/best-foldable-phones-2026" className="underline decoration-amber-500/80 underline-offset-4 hover:text-foreground">
                foldable phones guide
              </Link>
              .
            </>,
          ],
        },
      ]}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          Everything here is desk research. The specs come from Apple, Google and Samsung's own pages and from GSMArena and PhoneArena listings. The complaints and benchmark remarks are attributed to the outlets that ran them (Tom's Guide, PhoneArena, Android Central), and the opinions on top are mine. More on the process is in{" "}
          <a href="/how-we-research" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
            how we research
          </a>
          .
        </p>
      }
      buyingGuide={{
        heading: "What I'd weigh before choosing",
        points: [
          { title: "Platform", body: "Stay where your watch, earbuds and family chats are unless something genuinely bothers you. The switching cost is real and it's mostly invisible until you try." },
          { title: "Size and weight", body: "The iPhone 17 is 177 grams, the S26 FE about 193, the S26 Ultra about 214 and the Pixel 11 Pro XL about 8 ounces. Hold one in a shop if you can." },
          { title: "Zoom", body: "Telephoto only matters if you photograph things far away: kids' sports, concerts, wildlife. If you don't, don't pay for it." },
          { title: "Charging and magnets", body: "Qi2 magnets are built into the Pixel 11 Pro XL but not the S26 Ultra. If you use magnetic car mounts or wallets, that gap decides things." },
          { title: "Unlocked and seller", body: "Buy the US unlocked version, make sure your carrier supports it, and check the listing says sold by Amazon or the maker. Third-party sellers of phones are worth avoiding." },
        ],
      }}
      verdict={[
        "If I had to pick one phone for most readers, it's the iPhone 17 for Apple people and the Galaxy S26 FE for Android people. They cost much less than the other two and do nearly everything.",
        "The S26 Ultra is for people who'll use what makes it special. The Pixel 11 Pro XL is for people who want Google's software and long updates, and who can live with a slower chip.",
      ]}
      faqTitle="Phone buying questions"
      faq={[
        { q: "Which phone should I buy if I only want one that lasts?", a: "Any of the four will do, but the Pixel 11 Pro XL and S26 FE come with the longest update promises (seven years each from Google and Samsung). Apple doesn't put a number on it, so I'd call that one less certain." },
        { q: "Is the S26 Ultra worth more than the S26 FE?", a: "Only if you'll use the S Pen, the 5x periscope or the QHD screen. For calls, apps and everyday photos, the FE is the smarter spend." },
        { q: "Should I buy an unlocked phone?", a: "Mostly yes. Unlocked phones work on the major US carriers and are easier to sell later. Check your carrier's compatibility page for the exact model first." },
        { q: "Where is the iPhone 17 buy button?", a: "There isn't one. I couldn't confirm a new, unlocked iPhone 17 sold by Amazon, so buy it from Apple or your carrier." },
        { q: "iPhone 17 or Galaxy S26 Ultra?", a: "If you're in Apple's ecosystem and want a smaller phone, the iPhone 17. If you want a 6.9-inch screen, a stylus and longer zoom and you're fine on Android, the Ultra." },
      ]}
    />
  );
}
