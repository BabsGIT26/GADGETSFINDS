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
    why: "A light wireless gaming mouse with a HERO sensor, at a budget price.",
    specs: [
      ["Type", "Wireless gaming mouse"],
      ["Key spec", "HERO sensor, up to 12,000 DPI"],
      ["This listing", "Black, AA battery"],
      ["Power", "One AA battery"],
    ],
    body: [
      "The G305 is the budget wireless mouse most people should buy first. Logitech's LIGHTSPEED wireless and HERO sensor (up to 12,000 DPI on the listing) are the same ideas you find on more expensive Logitech mice, in a small, light shell. The listing we link is the black model, which had a live price and photo when we checked it for this guide.",
      "It runs on a single AA battery, so there is no charging cable in daily use, which some people prefer and others do not. Check the listing for Logitech's current battery-life rating. It is a right-handed shape, not a fully ambidextrous office mouse.",
    ],
    buy: "PC gamers who want a proven wireless mouse without spending flagship money, and who do not mind a AA battery.",
    pros: [
      "LIGHTSPEED wireless with a HERO sensor up to 12,000 DPI",
      "Light shell and a typically low live price",
      "No dongle-charging cable to manage day to day",
    ],
    cons: [
      "Uses a AA battery instead of a rechargeable pack",
      "Right-handed shape is not ideal for every grip",
      "No keyboard in the box — this is the mouse only",
    ],
    skip: "you want a wired mouse with no battery to replace, or you need a full-size keyboard in the same purchase. See the G203 and the K55 below.",
    image: IMG,
  },
  {
    id: "corsair-k55-core-tkl",
    name: "Corsair K55 Core TKL",
    label: "Best budget keyboard",
    url: amz("B0FG8DKV2N"),
    why: "A compact tenkeyless membrane keyboard with RGB, at a starter price.",
    specs: [
      ["Type", "Wired tenkeyless gaming keyboard"],
      ["Key spec", "Membrane keys (not mechanical)"],
      ["This listing", "QWERTY NA, black"],
      ["Features (listing)", "8-zone RGB, quiet membrane keys, spill resistant"],
    ],
    body: [
      "The K55 Core TKL is the keyboard we could verify with a live price and photo in this budget. It is a tenkeyless (no number pad) membrane keyboard, not a mechanical one. Membrane keys are quieter and cheaper; they also feel less clicky than a mechanical switch. The official listing describes 8-zone RGB, quiet membrane keys, and spill resistance. The listing is the North American QWERTY layout in black.",
      "Tenkeyless is easier to sit close to the mouse, which is why many FPS players prefer it. If you work in spreadsheets all day and want a number pad, this is the wrong layout. We are not calling this a mechanical keyboard, and we did not lab-test the spill-resistance claim — that comes from Corsair's listing.",
    ],
    buy: "PC players who want a compact, inexpensive RGB keyboard and do not need mechanical switches or a number pad.",
    pros: [
      "Tenkeyless layout leaves more mouse space",
      "Typically inexpensive, with a live price on the listing",
      "Corsair lists spill resistance, media keys, and 8-zone RGB",
    ],
    cons: [
      "Membrane keys, not mechanical switches",
      "No number pad",
      "Wired only on this listing",
    ],
    skip: "you want mechanical switches, a full-size layout with a number pad, or a wireless keyboard.",
    image: IMG,
  },
  {
    id: "logitech-g203",
    name: "Logitech G203",
    label: "Best wired mouse",
    url: amz("B07YN73XN6"),
    why: "A simple wired gaming mouse with 8,000 DPI, if you do not need wireless.",
    specs: [
      ["Type", "Wired gaming mouse"],
      ["Key spec", "Up to 8,000 DPI"],
      ["This listing", "White"],
      ["Buttons", "6 programmable buttons, on-board memory"],
    ],
    body: [
      "The G203 is the straightforward wired option. Logitech rates it at up to 8,000 DPI, with six programmable buttons and on-board memory so a basic setup can follow the mouse to another PC. The listing we can show with a live price and photo is the white model. Other colors exist; we only recommend a color we could verify.",
      "Wired means no battery and no wireless dongle, and usually a lower price than the G305. The cable is the trade-off on a crowded desk or a laptop bag. For a first gaming mouse, either Logitech model is a safer buy than a no-name RGB mouse with inflated DPI claims.",
    ],
    buy: "People who want a cheap, reliable wired gaming mouse and do not want to think about batteries.",
    pros: [
      "Wired, so there is no battery to replace or charge",
      "Up to 8,000 DPI, six buttons, and on-board memory",
      "Typically one of the lowest live prices in this guide",
    ],
    cons: [
      "A cable on the desk",
      "This live listing is white, not black",
      "Lower DPI ceiling than the G305's HERO sensor",
    ],
    skip: "you want a wireless mouse. Buy the G305 instead.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Gaming"
      title={TITLE}
      updated="December 1, 2026"
      description={DESCRIPTION}
      answer="The best budget gaming mouse is the Logitech G305 if you want wireless, or the Logitech G203 if you want a simple wired mouse. For a budget keyboard, the Corsair K55 Core TKL is a compact membrane tenkeyless we could verify with a live price and photo. Check today's price before you buy."
      intro={[
        "A budget gaming mouse or keyboard should come from a brand that publishes real sensor and switch details. We only listed products whose Amazon listings returned a live price and photo. This is not a mechanical-keyboard shootout, and we did not hands-on test these devices.",
      ]}
      hero={{ src: IMG, alt: "Budget gaming mouse and keyboard" }}
      tableTitle="Budget gaming mouse and keyboard compared"
      tableColumns={["Type", "Key spec", "This listing"]}
      products={products}
      extra={[
        {
          id: "related-gaming",
          heading: "Related guides",
          body: [
            <p key="related" className="text-muted-foreground leading-relaxed mb-4">
              For a console instead of a PC desk setup, see{" "}
              <Link href="/best-gaming-consoles-2026" className={link}>
                the best gaming consoles
              </Link>
              {" "}and{" "}
              <Link href="/best-ps5-accessories-2026" className={link}>
                the best PS5 accessories
              </Link>
              . Graphics cards and other PC parts are in our{" "}
              <Link href="/black-friday-gaming-pc" className={link}>
                gaming PC parts
              </Link>{" "}
              guide.
            </p>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "How to choose a budget gaming mouse or keyboard",
        points: [
          { title: "Wireless or wired mouse", body: "The G305 is the wireless pick and uses a AA battery. The G203 is wired, usually cheaper, and has no battery to replace. Pick based on whether you want a clean desk or a cable you never think about." },
          { title: "Membrane or mechanical keyboard", body: "The K55 Core TKL is a membrane keyboard. Membrane keys are quieter and cost less. Mechanical switches feel different and usually cost more; we did not have a mechanical model we could verify with a live price and photo for this guide." },
          { title: "Tenkeyless vs full size", body: "A tenkeyless keyboard drops the number pad so the mouse can sit closer. It is a poor choice if you type numbers all day." },
          { title: "Skip no-name DPI claims", body: "Extremely high DPI numbers on unbranded mice are often marketing. The Logitech figures here are taken from the official listings." },
        ],
      }}
      verdict={[
        "Buy the Logitech G305 for a wireless gaming mouse, the Logitech G203 if you want wired and simple, and the Corsair K55 Core TKL for a compact budget keyboard. Confirm today's live price on each listing.",
      ]}
      faqTitle="Budget gaming mouse and keyboard questions"
      faq={[
        { q: "What is the best budget gaming mouse?", a: "The Logitech G305 is the best budget wireless gaming mouse in this guide, with a HERO sensor and LIGHTSPEED wireless. If you want wired and usually cheaper, buy the Logitech G203. Check today's live price." },
        { q: "What is the best budget gaming keyboard?", a: "The Corsair K55 Core TKL is the budget keyboard we could verify with a live price and photo: a tenkeyless membrane model with 8-zone RGB and a spill-resistant claim on the official listing. It is not a mechanical keyboard." },
        { q: "Is a wireless gaming mouse better than a wired one?", a: "Wireless is cleaner on the desk. The G305 uses a AA battery rather than a charging cable in daily use. A wired mouse such as the G203 has no battery and often costs less. Modern branded wireless mice are fine for ordinary play; pick the trade-off you prefer." },
        { q: "Is the Corsair K55 Core TKL a mechanical keyboard?", a: "No. It uses membrane keys. That keeps the price down and the sound quieter than many mechanical boards. If you specifically want mechanical switches, this is not the right keyboard." },
        { q: "Do I need a tenkeyless keyboard for gaming?", a: "No, but many players like the extra mouse space. Choose a full-size board if you use the number pad for work or for games that rely on it." },
        { q: "Can I use these on a laptop or PlayStation?", a: "The mice and keyboard here are aimed at Windows and macOS PCs. Some consoles accept a USB mouse or keyboard, but features and software stay limited. For DualSense and official PS5 add-ons, use our PS5 accessories guide." },
      ]}
      topics={["gaming", "deals"]}
    />
  );
}
