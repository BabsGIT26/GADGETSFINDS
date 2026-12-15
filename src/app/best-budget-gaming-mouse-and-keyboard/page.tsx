import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-budget-gaming-mouse-and-keyboard";
const SEO_TITLE = "Best Budget Gaming Mouse and Keyboard in 2026";
const TITLE = "Best Budget Gaming Mouse and Keyboard in 2026";
const DESCRIPTION =
  "The best budget gaming mouse and keyboard in 2026: Logitech G305 for a wireless mouse, the Corsair K55 Core TKL for a compact keyboard, and the Logitech G203 if you want a simple wired mouse. Check today's price.";
const IMG = illustrationPath("console");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "console" });
}

const products: RoundupProduct[] = [
  {
    id: "logitech-g305",
    name: "Logitech G305 LIGHTSPEED",
    label: "Best wireless mouse",
    url: amz("B07CMS5Q6P"),
    why: "Wireless, accurate and cheap, but small and not light.",
    specs: [
      ["Type", "Wireless gaming mouse"],
      ["Key spec", "HERO sensor, up to 12,000 DPI"],
      ["This listing", "Black, AA battery"],
      ["Power", "One AA battery"],
    ],
    body: [
      "Logitech claims 250 hours of run-to-die battery life from one AA and a HERO sensor tracking from 200 to 12,000 DPI with no smoothing or acceleration. I wouldn't care about the 12,000 number. What matters is whether tracking stays consistent at the setting you actually use, and that's what the no-smoothing claim is about.",
      "The more useful details come from Rtings, which lists the default weight at 101.7g and calls it heavy compared with many gaming mice. It also says the mouse is small, with an ambidextrous egg shape and two buttons on the left side only. If your hand is large, or you use a palm grip, you may find it cramped. Left-handers get a symmetrical body but side buttons on the wrong side.",
      "Rtings credits it with great click latency and a solid build, which is more than I'd expect at this price. The AA battery means no charging cable, and also no rechargeable pack, so you'll buy batteries.",
    ],
    buy: "Someone with small to medium hands who wants a cable-free mouse without paying flagship money.",
    cons: [
      "Heavy for a gaming mouse (101.7g per Rtings)",
      "Small for large hands",
      "Needs AA batteries",
    ],
    skip: "you have large hands, you want an ultralight mouse for fast shooters, or you'd rather not buy batteries.",
    image: IMG,
  },
  {
    id: "corsair-k55-core-tkl",
    name: "Corsair K55 Core TKL",
    label: "Best budget keyboard",
    url: amz("B0FG8DKV2N"),
    why: "A quiet membrane keyboard with RGB. Not mechanical, and it doesn't pretend to be.",
    specs: [
      ["Type", "Wired tenkeyless gaming keyboard"],
      ["Key spec", "Membrane keys (not mechanical)"],
      ["This listing", "QWERTY NA, black"],
      ["Features (listing)", "8-zone RGB, quiet membrane keys, spill resistant"],
    ],
    body: [
      "Think of this as a tidy starter board. Corsair describes the K55 Core line with rubber-dome membrane keys, wired USB, a 1,000Hz report rate and a spill-resistance claim of 300ml. The Amazon listing for this TKL says eight RGB zones. I couldn't verify the TKL-specific numbers on Corsair's page, so treat those as the listing's claims.",
      "The tenkeyless layout is the actual gaming advantage. Dropping the number pad gives the mouse more room to swing, which matters if you play at a low sensitivity on a small desk.",
      "What you give up is feel. Rubber domes are mushier than mechanical switches, and I wouldn't buy this if typing feel matters to you. If you want mechanical switches, you'll have to spend more and shop elsewhere. I couldn't verify a budget mechanical board for this page, so I left one out.",
    ],
    buy: "People who want a small, quiet keyboard for a small desk and don't care about switch feel.",
    skip: "you want mechanical switches, a number pad or a wireless keyboard.",
    image: IMG,
  },
  {
    id: "logitech-g203",
    name: "Logitech G203",
    label: "Best wired mouse",
    url: amz("B07YN73XN6"),
    why: "The cheap wired option. Short, small and very quick on clicks.",
    specs: [
      ["Type", "Wired gaming mouse"],
      ["Key spec", "Up to 8,000 DPI"],
      ["This listing", "White"],
      ["Buttons", "6 programmable buttons, on-board memory"],
    ],
    body: [
      "Rtings' verdict is blunt: excellent FPS mouse, outstanding click latency, ambidextrous shape that suits a fingertip grip for any hand size. It also says the body is short, so claw and palm grippers with big hands will probably be unhappy, and the rubber cable isn't very flexible. That cable is the thing to watch if your desk is cramped.",
      "Logitech lists sensitivity from 200 to 8,000 DPI, with up to five presets in G HUB, and six programmable buttons. That's plenty for any normal setup.",
      "Compared with the G305, you give up wireless and gain a mouse with no battery to replace. Both are small, so neither solves a big-hand problem.",
    ],
    buy: "Anyone who wants a dependable cheap mouse and doesn't mind a cable.",
    skip: "you want wireless, or you have big hands and use a palm grip.",
    image: IMG,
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
      answer="Get the Logitech G305 if you want a wireless mouse, or the G203 if a cable doesn't bother you. For a keyboard, the Corsair K55 Core TKL is a quiet, compact membrane board. Neither mouse suits large hands, which matters more than any spec."
      intro={[
        "Budget gaming gear has one big trap: spec-sheet numbers that mean nothing. A mouse advertising 25,000 DPI isn't better than one at 8,000 if you play at 800.",
        "So I picked three products from brands that publish real specs and checked them against Rtings' measurements where I could. I haven't used them. My main warning is about size, because both mice are small.",
      ]}
      hero={{ src: IMG, alt: "Budget gaming mouse and keyboard" }}
      tableTitle="Mice and a keyboard, side by side"
      tableColumns={["Type", "Key spec", "This listing"]}
      products={products}
      labels={{
        quick: "At a glance",
        why: "What you need to know",
        buy: "Fits",
        skip: "Don't buy it if",
        verdict: "Where I land",
        method: "What I checked",
      }}
      howWePicked={false}
      extra={[
        {
          id: "related-gaming",
          heading: "Playing on a console?",
          body: [
            <p key="related" className="text-muted-foreground leading-relaxed mb-4">
              Mice and keyboards are mostly a PC thing. If you're on console, start with{" "}
              <Link href="/best-gaming-consoles-2026" className={link}>
                the best gaming consoles
              </Link>{" "}
              and{" "}
              <Link href="/best-ps5-accessories-2026" className={link}>
                PS5 accessories
              </Link>
              . If you're planning a PC, the{" "}
              <Link href="/best-graphics-cards-2026" className={link}>
                graphics card guide
              </Link>{" "}
              is the next stop. Facts here come from Logitech, Corsair and Rtings. Read the{" "}
              <Link href="/how-we-research" className={link}>
                how we research
              </Link>{" "}
              page for the process.
            </p>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Hand size first, then everything else",
        points: [
          { title: "Check the size", body: "Both mice here are small. Rtings says the G305 might be too small for large hands and calls the G203 short. Measure your hand if you're unsure, or choose a larger mouse." },
          { title: "Cable or battery", body: "A cable is free but annoying. A AA battery lasts a claimed 250 hours, then you replace it. Neither is a dealbreaker." },
          { title: "Keyboard feel", body: "Membrane is quiet and cheap, and mechanical feels better. If you type a lot, stretch the budget." },
        ],
      }}
      verdict={[
        "Small hands: the G305 for wireless, the G203 for a cable. Large hands: neither, I'd look at a bigger mouse. The K55 Core TKL is fine as a first keyboard, as long as you accept rubber domes.",
      ]}
      faqTitle="Things people ask"
      faq={[
        { q: "Is 12,000 DPI useful?", a: "Not really. Most players use a few hundred to a couple thousand. The point of a good sensor is consistent tracking, not the biggest number." },
        { q: "Wired or wireless for a first gaming mouse?", a: "Either works. Wireless is cleaner on the desk. A wired mouse like the G203 has no battery to replace." },
        { q: "Is the K55 Core TKL mechanical?", a: "No. It uses membrane keys, which are quieter and cheaper but feel softer." },
        { q: "Do I need a tenkeyless keyboard?", a: "Only for the extra mouse space. If you use the number pad for work, buy a full-size board." },
      ]}
      topics={["gaming", "deals"]}
    />
  );
}
