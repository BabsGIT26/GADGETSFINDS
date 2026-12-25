import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-gaming-consoles-2026";
const SEO_TITLE = "Best Gaming Console in 2026: PS5 vs Xbox";
const TITLE = "Best Gaming Console to Buy in 2026: PS5 vs Xbox";
const DESCRIPTION =
  "Which gaming console should you buy in 2026? PS5 Pro, PS5, Xbox Series X Digital and Series S compared by storage, discs and 4K. Check today's price on AliExpress.";
const IMG = illustrationPath("console");

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "console" })), robots: { index: false, follow: true } };
}


const products: RoundupProduct[] = [
  {
    id: "playstation-5-pro",
    name: "PlayStation 5 Pro (2TB)",
    label: "Best PlayStation",
    asin: "B0FTMY4YZ2",
    url: ali("B0FTMY4YZ2"),
    why: "More GPU, AI upscaling and 2TB, but only worth it with a 4K TV and enhanced games.",
    specs: [
      ["Storage", "2TB SSD"],
      ["Disc drive", "No (sold separately)"],
      ["Target", "4K TVs, PS5 Pro Enhanced games"],
      ["Launched", "November 2024"],
    ],
    body: [
      "Digital Foundry puts the Pro's GPU at 16.7 teraflops, and its big trick is PSSR, Sony's AI upscaler. Sony says more than 100 PS5 games have Pro enhancements. The Verge's review adds the part that matters: the Pro doesn't make every game faster, so you only see the full gain in titles with a specific Pro patch.",
      "That's why I keep telling people to check their TV before their wallet. On a 4K set with a 120Hz mode, enhanced games look noticeably cleaner. On a 1080p screen, most of that extra resolution gets thrown away.",
      "There's also no disc drive in the box, and no stand either, per Digital Foundry. If you own physical PS5 or PS4 games, add Sony's drive to your cost. The 2TB SSD is a real plus, since big modern games are 100GB and up.",
    ],
    skip: "you play on a 1080p TV, you mostly play multiplayer shooters or indie games that already run fine on a regular PS5, or you own a stack of discs.",
  },
  {
    id: "xbox-series-x-digital",
    name: "Xbox Series X Digital Edition (1TB)",
    label: "Best Xbox",
    asin: "B0DCD9LGHY",
    url: ali("B0DCD9LGHY"),
    why: "Full Series X performance, no disc drive, and a white case.",
    specs: [
      ["Storage", "1TB SSD"],
      ["Disc drive", "No"],
      ["Target", "4K TVs, Game Pass"],
      ["Launched", "October 2024"],
    ],
    body: [
      "This is the Series X with the disc drive deleted. TechRadar's review said that the performance is identical to the disc model and that the console is whisper-quiet, but it also complained that you still get only about 800GB usable on the 1TB drive. Among its listed downsides: the 1TB Series S is arguably better value.",
      "There's something else you'll want to know before buying. The Verge pointed out that Microsoft doesn't offer a disc drive for this version, so you can't add one later. If you think you might ever want physical games, buy a regular Series X instead.",
      "If you already pay for Game Pass or you buy digitally on sale, the Digital Edition makes sense. Otherwise it's a hard sell at its price.",
    ],
    skip: "you like buying discs, trading games with friends or finding used copies. You can't add a drive to this model.",
  },
  {
    id: "xbox-series-s",
    name: "Xbox Series S (512GB)",
    label: "Best value",
    asin: "B0D932YWSZ",
    url: ali("B0D932YWSZ"),
    why: "The cheapest way into current Xbox, small enough for a bedroom, with storage you'll outgrow.",
    specs: [
      ["Storage", "512GB SSD"],
      ["Disc drive", "No"],
      ["Target", "1080p and 1440p, up to 120fps"],
      ["Launched", "November 2020"],
    ],
    body: [
      "Microsoft pitches it as the value Xbox, and it is. It's a good fit for a second TV or for a kid's room, and Game Pass makes sense on it because you can try something and delete it.",
      "The 512GB model is where I'd be careful. After the system takes its share you have very little room, and many modern games are far larger than a quarter of the drive. Microsoft also sells a 1TB version, so check which one the listing is before you pay. Expansion is possible, but it needs a proprietary Xbox storage card, which usually costs more than a standard SSD.",
    ],
    skip: "you have a 4K TV and care about picture quality, or you plan to install several big games at once.",
  },
  {
    id: "ps5-ghost-of-yotei-bundle",
    photoAsin: "B0FP6H8BRZ",
    name: "PlayStation 5 Ghost of Yōtei Gold Limited Edition bundle",
    label: "Best collector bundle",
    why: "A limited gold PS5 Slim made for fans of Ghost of Yōtei.",
    note: "No buy button right now. When I checked on November 22, 2026, I couldn't find a genuine listing of this limited bundle, so there is no store button for it. I'll add one if a listing turns up.",
    skip: "you don't care about the design. A standard PS5 plus the game you want is the cheaper way to get the same console.",
    specs: [
      ["Storage", "Check the listing"],
      ["Disc drive", "Check the listing"],
      ["Target", "Fans of Ghost of Yōtei"],
      ["Launched", "October 2025"],
    ],
    body: [
      "Sony announced the bundle in July 2025 alongside Ghost of Yōtei, which came out on October 2, 2025. Sony's own pages describe a white console with a gold pattern inspired by kintsugi, the Japanese way of repairing pottery with gold, and it's built on the Slim model.",
      "It's a collector's piece first and a console second. Limited bundles disappear and then reappear at inflated prices from third-party sellers, so look at who actually sells the listing before you buy.",
    ],
  },
  {
    id: "playstation-5",
    photoAsin: "B0FRGMYJMG",
    name: "PlayStation 5 (standard and Digital Edition)",
    label: "Standard PS5",
    why: "The one I'd tell most PlayStation players to buy.",
    skip: "you own a 4K TV and want the sharpest picture in enhanced games. That's the Pro.",
    specs: [
      ["Storage", "1TB SSD (current Slim models)"],
      ["Disc drive", "Standard: yes. Digital Edition: no"],
      ["Target", "1080p and 4K TVs"],
      ["Launched", "Slim models from November 2023"],
    ],
    body: [
      "Honestly, the standard PS5 is the smarter buy for most people. The Pro is nicer but only matters on certain TVs and games. The standard console plays the same library, and it keeps the disc drive in the box.",
      "A note about this listing: when I checked on November 22, 2026, the PS5 Digital Edition I used to link was unavailable and the PS5 listing was a renewed unit, so I took both buttons off. Buy new from the maker's official store or an authorized seller. Renewed is okay only if the discount is big enough to cover a shorter warranty.",
    ],
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Gaming"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="If you play on PlayStation and own a 4K TV, the PS5 Pro is the one to buy. For everyone else on PlayStation, a standard PS5 is the better value. On Xbox, the Series X Digital suits Game Pass players and the Series S suits a small TV and a small budget."
      intro={[
        "Skip the spec-sheet comparison for a minute. Start with two questions: which games do you want, and what's your TV?",
        "Everything else follows from those. A friends list on PlayStation beats any teraflop number, and a 1080p TV makes the most expensive console a waste. Console prices have also risen since launch, so check the live listing before you plan the budget.",
      ]}
      hero={{ src: IMG, alt: "PS5 vs Xbox console buying guide" }}
      tableTitle="Five consoles side by side"
      tableColumns={["Storage", "Disc drive", "Target"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "Quick picks",
        why: "Where it fits",
        buy: "Good for",
        skip: "Don't bother if",
        verdict: "What I'd do",
        method: "How this was put together",
      }}
      howWePicked={
        <p className="text-muted-foreground leading-relaxed mb-4">
          Spec and launch details come from Sony and Microsoft. Opinions on the Pro and the Series X Digital draw on
          Digital Foundry, The Verge and TechRadar, which I credit where I use them. I haven't played on any of these,
          so treat my picks as research, not a hands-on report. See{" "}
          <a href="/how-we-research" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">
            how we research
          </a>
          .
        </p>
      }
      buyingGuide={{
        heading: "Four questions to answer first",
        points: [
          { title: "Who are you playing with?", body: "If your friends are on PlayStation, buy PlayStation. Same for Xbox. Ecosystems lock people in because your library and your party chat live there." },
          { title: "What's the TV?", body: "A 4K set with a decent HDR panel is what makes the Pro and Series X worth it. A 1080p TV makes the Series S and standard PS5 the sensible choice." },
          { title: "Do you want discs?", body: "Digital-only consoles can't play physical games, and the Series X Digital can't be upgraded with a drive. The PS5 Pro can, but you buy the drive separately." },
          { title: "How many big games will you keep installed?", body: "Storage fills quickly. The PS5 has an M.2 slot for a compatible SSD, but Xbox uses a proprietary expansion card that usually costs more." },
        ],
      }}
      verdict={[
        "PS5 Pro if you have a 4K TV and care about picture quality. Standard PS5 for everybody else on PlayStation. Series X Digital for a Game Pass household with a 4K TV, and Series S for a bedroom or a tight budget.",
        "If I could only keep one recommendation, it would be the standard PS5. It's the one with the fewest reasons to regret it.",
      ]}
      faqTitle="Common questions"
      faq={[
        { q: "PS5 or Xbox?", a: "Whichever your friends play on, and whichever has the exclusives you want. Game Pass is Xbox's big pull. PlayStation's pull is its first-party games." },
        { q: "Does the PS5 Pro have a disc drive?", a: "No. Sony sells one separately, so add it to the cost if you play discs." },
        { q: "Can I add a disc drive to the Xbox Series X Digital?", a: "No. The Verge reported that Microsoft offers no drive for this model." },
        { q: "Is a renewed console a bad idea?", a: "Not always, but compare the warranty and the discount. A new one from the maker's official store or an authorized seller is the safer pick." },
        { q: "Is the Series S still worth it?", a: "For a second TV, a child's room or Game Pass on a budget, yes. For a 4K TV or a big library, the small drive and weaker hardware will hold you back." },
      ]}
    />
  );
}
