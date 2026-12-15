import type { Metadata } from "next";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsmediavid-20";
const PATH = "/iphone-duo-cases";
const SEO_TITLE = "Best iPhone Duo Cases in 2026";
const TITLE = "Best iPhone Duo Cases in 2026: Clear, Rugged and MagSafe";
const DESCRIPTION =
  "The best iPhone Duo cases in 2026: FNTCASE, TORRAS Q3 Spin, Spigen clear, OtterBox Defender, Pitaka aramid and Apple's case, compared on hinge cover. Shop now.";
const IMG = illustrationPath("foldable");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "foldable" });
}

const products: RoundupProduct[] = [
  {
    id: "fntcase-magsafe",
    name: "FNTCASE MagSafe Case for iPhone Duo",
    label: "Best value",
    url: amz("B0HDST6F85"),
    why: "Hinge cover, magnets and a glass screen protector at the low end.",
    specs: [
      ["Style", "Translucent matte, black"],
      ["Hinge cover", "Yes, full hinge"],
      ["MagSafe", "Yes"],
    ],
    body: [
      "The cheapest way here to get a case that covers both halves and the hinge. It has a kickstand built into the hinge area, and FNTCASE includes a glass protector for the outer display that you apply yourself.",
      "Macsources reviewed two FNTCASE designs and liked the price and the lack of problems with MagSafe charging. They also reported that the adhesive on the translucent matte version could make taking it off and putting it back on awkward, and said the long-term durability of the moving parts is a question mark. I'd treat that as a real caveat: it's a budget case.",
    ],
    skip: "you want it to feel premium, or you swap cases often. The adhesive makes a second install harder.",
    image: IMG,
  },
  {
    id: "torras-q3-spin",
    name: "TORRAS Q3 Spin for iPhone Duo",
    label: "Best with stand",
    url: amz("B0HGDS2DZC"),
    why: "A rotating aluminum ring stand and hinge protection.",
    specs: [
      ["Style", "Dark"],
      ["Hinge cover", "Yes"],
      ["MagSafe", "Yes, with rotating stand"],
    ],
    body: [
      "TORRAS's own page lists a 3.35mm thick case at 46 to 53.7 grams, an aluminum alloy ring that rotates 360 degrees, and N52 magnets. The ring stands the phone vertically (30 to 90 degrees) or horizontally (15 to 165 degrees), which is the part that matters on a foldable. A 7.6-inch inner screen propped up on a desk is nicer than holding it.",
      "TORRAS quotes an 8-foot drop rating, which is a manufacturer claim and not something I can check. The page also mentions a glass screen protector in the box.",
    ],
    skip: "you want zero bulk. The ring sticks out, and the case hardly slims a phone that's 11.3mm thick when closed.",
    image: IMG,
  },
  {
    id: "spigen-ultra-hybrid-pro",
    name: "Spigen Ultra Hybrid Pro for iPhone Duo",
    label: "Best clear",
    url: amz("B0GYQH6WFJ"),
    why: "Lets the phone's color through and still guards the hinge.",
    specs: [
      ["Style", "Crystal clear"],
      ["Hinge cover", "Yes, semi-automatic"],
      ["MagSafe", "Check the listing"],
    ],
    body: [
      "Spigen's page describes a polycarbonate and TPU build with Air Cushion corners, raised edges and what it calls semi-automatic hinge protection, plus blue resin that's meant to keep the clear parts from yellowing. That last bit is the maker's claim, so I'd wait for owners to report back after a few months.",
      "One snag: Spigen also sells an Ultra Hybrid Pro MagFit with magnets, and the listing linked here is the plain version. If you charge on a magnetic puck, make sure you buy the MagFit one.",
    ],
    skip: "you use MagSafe accessories, or you dislike how clear cases show every scratch.",
    image: IMG,
  },
  {
    id: "apple-iphone-duo-case",
    name: "Apple iPhone Duo Case",
    label: "Best fit",
    url: "https://www.amazon.com/Apple-iPhone-Duo-Case-complement/dp/B0HJBCCRYD?tag=gadgetsfindswebsmediavid-20",
    why: "Apple's own thin, light two-piece case with built-in magnets.",
    specs: [
      ["Style", "Navy Blue"],
      ["Hinge cover", "No (ultra-thin design)"],
      ["MagSafe", "Yes"],
    ],
    body: [
      "Apple describes a two-part polycarbonate case with a matte coating, built-in adhesive and magnets that work with MagSafe and Qi2 25W chargers. Popular Mechanics noted in its roundup that ultrathin cases, Apple's included, don't have a hinge cover.",
      "So this is a case for people who baby their phone. It keeps the shape and adds very little to it, but the hinge is on its own.",
    ],
    skip: "you drop things. The hinge is exposed and it's a thin shell, so a rugged case makes more sense.",
    image: IMG,
  },
  {
    id: "otterbox-defender",
    name: "OtterBox Defender Series Pro XT for iPhone Duo",
    label: "Most rugged",
    url: "https://www.amazon.com/OtterBox-Foldable-iPhone-Defender-Case/dp/B0HGNPW2NG?tag=gadgetsfindswebsmediavid-20",
    why: "Articulating hinge guard, port covers and the heaviest build.",
    specs: [
      ["Style", "Black"],
      ["Hinge cover", "Yes, articulating"],
      ["MagSafe", "Built-in magnets (per OtterBox)"],
    ],
    body: [
      "OtterBox's product page says the hinge guard articulates with the phone and lies flat when it's open, giving you a grip. It adds port covers and tests to a military drop standard (810G-516.6), and it lists the case at about 74 grams.",
      "That's about the weight of a very slim phone on its own, which tells you what you're signing up for. Pair it with a 254 gram phone and you're carrying a lot of foldable.",
    ],
    skip: "you want to keep the phone slim or pocketable. It's the bulkiest case on this page.",
    image: IMG,
  },
  {
    id: "pitaka-aramid",
    name: "Pitaka Aramid Case for iPhone Duo",
    label: "Thinnest",
    url: "https://www.amazon.com/dp/B0HGLHGRST?tag=gadgetsfindswebsmediavid-20",
    why: "A 1mm aramid shell that adds almost nothing.",
    specs: [
      ["Style", "Black/grey aramid"],
      ["Hinge cover", "No (hinge left open)"],
      ["MagSafe", "Yes"],
    ],
    body: [
      "Apfelpatient's review lists Pitaka's back case at 1mm and 15.9 grams, with the Duo closing flush. It's held on with adhesive strips, the hinge is uncovered, and a separate front case adds glass over the outer display. They found the setup hard to swap once installed.",
      "Be careful with the variant on the listing. Pitaka sells the back case alone and as a set with the front case, and prices and contents differ.",
    ],
    skip: "you want drop protection. Aramid fends off scuffs, not hard falls, and the hinge is left open.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="iPhone Duo"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      labels={{ quick: "Quick take", why: "Notes", skip: "Pass if", verdict: "What I'd pick", method: "Where the details come from" }}
      answer="The FNTCASE MagSafe case is the sensible buy for most people: it covers the hinge, has magnets and includes a glass protector for the outer screen. TORRAS Q3 Spin is the one if you want a proper stand, the Spigen Ultra Hybrid Pro is the clear option, and the OtterBox Defender is for people who drop things."
      intro={[
        "Foldable phones don't take regular iPhone cases. The Duo has two housings and a hinge, so there's hardly an edge for a case to clip onto, and every case below is made for it.",
        "The question that splits these cases isn't style. It's what happens to the hinge.",
      ]}
      hero={{ src: IMG, alt: "iPhone Duo cases" }}
      tableTitle="iPhone Duo cases compared"
      tableColumns={["Hinge cover", "MagSafe"]}
      products={products}
      extra={[
        {
          id: "hinge-tradeoff",
          heading: "The hinge decides everything",
          body: [
            "Apple's iPhone Duo is 11.3mm thick when closed and 254 grams. Cases that cover the hinge (FNTCASE, TORRAS, Spigen, OtterBox) protect the most exposed part of the phone but add moving parts. Macsources saw the hinge flap on one FNTCASE design already looking warped.",
            "The slim cases (Apple's, Pitaka's) leave the hinge open and use adhesive strips to stay on. Apfelpatient points out that foldables leave a shell almost nothing to grip, which is why adhesive turns up so often. It works, but it makes swapping cases a chore.",
            <>
              My view: if you drop phones, buy a hinge-cover case and accept the bulk. If you don't, one of the slim ones keeps the phone as Apple designed it. Still deciding on the phone itself? The{" "}
              <a href="/best-foldable-phones-2026" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
                foldable phones guide
              </a>{" "}
              compares it with the Pixel and Samsung folds.
            </>,
          ],
        },
      ]}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          None of these cases has crossed my desk, so the details come from the makers' own product pages (Apple, OtterBox, Spigen, TORRAS) and from reviews by Macsources, Apfelpatient and Popular Mechanics, which I've credited where I lean on them. Weights and drop ratings are the makers' figures. Read{" "}
          <a href="/how-we-research" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
            how we research
          </a>{" "}
          for more.
        </p>
      }
      buyingGuide={{
        heading: "Before you check out",
        points: [
          { title: "Adhesive strips", body: "Several of these (Apple's, Pitaka's, one FNTCASE design) stay on with adhesive. That's fine for set-and-forget, annoying if you like to switch." },
          { title: "Magnets", body: "If you use MagSafe chargers, wallets or car mounts, check the listing says the magnets are built in. Spigen's plain version, for one, may not have them." },
          { title: "Screen protector", body: "Some cases include glass for the outer display. Don't put rigid glass on the inner folding screen. Pitaka says it doesn't belong there." },
          { title: "Weight", body: "The phone is already 254 grams. Rugged cases like the OtterBox push that well past 300 grams." },
        ],
      }}
      verdict={[
        "I'd buy the FNTCASE if I wanted cheap protection that covers the hinge, and the TORRAS if I watched a lot of video on the inner screen. The OtterBox is for rough use. Apple's case and the Pitaka are for people who value the shape over drop protection.",
      ]}
      faqTitle="Duo case FAQ"
      faq={[
        { q: "Can I use a regular iPhone case on the iPhone Duo?", a: "No. The Duo folds, so it needs a case made for it. Cases for the iPhone 17 or other candybar models won't fit." },
        { q: "Do I need a case that covers the hinge?", a: "If you're careless, yes. If you're careful, thin cases from Apple or Pitaka leave the hinge open and are fine. Popular Mechanics suggests a hinge cover for people who are rough on their phones." },
        { q: "Do these cases work with MagSafe?", a: "Apple's, Pitaka's, FNTCASE's and TORRAS's list magnets, and OtterBox lists built-in magnets. Check Spigen's listing, since it sells a separate MagFit version." },
        { q: "Can I put a screen protector on the inner screen?", a: "I wouldn't. Pitaka says rigid glass doesn't belong there. Stick to the outer display." },
      ]}
      topics={["mobile"]}
      dealBox={{ productName: "iPhone Duo Cases", href: `https://www.amazon.com/s?k=iPhone+Duo+case&tag=${TAG}` }}
    />
  );
}
