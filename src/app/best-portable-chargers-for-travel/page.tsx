import type { Metadata } from "next";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-portable-chargers-for-travel";
const SEO_TITLE = "Best Portable Chargers for Travel in 2026";
const TITLE = "Best Portable Chargers for Travel in 2026";
const DESCRIPTION =
  "The best portable chargers for travel in 2026: four Anker power banks compared by capacity, laptop output and airline carry-on limits. Check today's price.";
const IMG = illustrationPath("powerbank");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "powerbank" });
}

const products: RoundupProduct[] = [
  {
    id: "anker-20000-87w",
    name: "Anker Power Bank 20,000mAh 87W (built-in USB-C cable)",
    label: "Best overall",
    url: amz("B0CXDQXC3Q"),
    why: "The size most trips actually need, with a cable you can't leave at home.",
    specs: [
      ["Capacity", "20,000mAh (72Wh)"],
      ["Top output", "87W shared, up to 65W on one device"],
      ["Carry-on", "Yes, under 100Wh (check the label)"],
      ["Size / weight", "6.2 x 2.9 x 1.0 in, 15.5 oz"],
    ],
    body: [
      "This is the one I'd put in my own bag for a week away. It's Anker's A1383, rated 72Wh, with one USB-C port, a USB-A port and a cable that's attached to the body. On Anker's spec sheet the outputs split as 65W on a single USB-C plus 22W on USB-A, 87W in total. That's enough to top up a light 13 or 14-inch laptop slowly, and plenty for a phone and a tablet together.",
      "Anker quotes an iPhone 15 Pro at about 58 percent in 30 minutes, and a MacBook Air at about 52 percent in the same time. Those are maker numbers measured on a good day. Real results depend on the charger you use for the refill and on how warm the pack gets.",
      "At 15.5 ounces it's a pound of weight you'll feel in a jacket pocket. I'd carry it in a bag.",
    ],
    skip: "you only ever charge a phone. The Nano below weighs about half as much and does that job fine.",
    image: IMG,
  },
  {
    id: "anker-nano-10000",
    name: "Anker Nano Power Bank 10,000mAh 30W",
    label: "Lightest",
    url: amz("B0C9D7R1B6"),
    why: "Fits in a pocket and charges one phone nearly twice.",
    specs: [
      ["Capacity", "10,000mAh (36Wh)"],
      ["Top output", "30W USB-C"],
      ["Carry-on", "Yes"],
      ["Size / weight", "4.09 x 2.06 x 1.02 in, 7.58 oz"],
    ],
    body: [
      "Small enough to forget it's there. It has a short built-in USB-C cable on top of a USB-C and a USB-A port, and a 30W ceiling on the cable and port, which is the number that matters for fast-charging a phone or a small tablet. Anker's page says it recharges itself to 50 percent in 45 minutes. At 36Wh it sits far under any airline's limit.",
      "Be honest about capacity. Ten thousand mAh at the pack's voltage doesn't translate to ten thousand mAh at your phone's battery, so think of it as roughly one and a half to two phone charges rather than the three some listing blurbs suggest. I'd call that the right size for a day trip or a flight.",
    ],
    skip: "you want to keep a laptop alive. 30W only slows a MacBook's drain a little.",
    image: IMG,
  },
  {
    id: "anker-prime-27650",
    name: "Anker Prime Power Bank 27,650mAh 250W",
    label: "Best for laptops",
    url: amz("B0BYP2F3SG"),
    why: "140W from a single port and still under 100Wh.",
    specs: [
      ["Capacity", "27,650mAh (99.54Wh)"],
      ["Top output", "250W total, up to 140W on one USB-C port"],
      ["Carry-on", "Yes, show the 99.54Wh label"],
      ["Recharge (Anker)", "Under 43 minutes at 140W input"],
    ],
    body: [
      "The Prime exists for people whose dying device is a laptop. Anker's page rates one USB-C port at up to 140W and says that can take a 16-inch MacBook Pro (M2 Pro) to 50 percent in 28 minutes. The weight is 665 grams, about 23.5 ounces, so it's the heaviest thing on this page by a wide margin.",
      "The number I like most is 99.54Wh. Airlines use a 100Wh limit for spare batteries, per the FAA, and this pack is right under it. Practically, that makes it the biggest laptop-capable bank you can carry on without asking permission.",
      "You also need the right charger to refill it fast. A phone brick will take hours. The listing I link is the bank on its own, not the bundle with the charging base.",
    ],
    skip: "you only carry a phone. It's heavy and costly for that, and the 20,000mAh bank above does it with a lot less weight.",
    image: IMG,
  },
  {
    id: "anker-nano-3-in-1",
    name: "Anker Nano 3-in-1 Power Bank 10,000mAh 30W (USB-C)",
    label: "Best all-in-one",
    url: amz("B0CX4992Z8"),
    why: "Power bank, wall charger and cable in one object, for US trips.",
    specs: [
      ["Capacity", "10,000mAh"],
      ["Top output", "30W, plugged in or on battery"],
      ["Carry-on", "Yes"],
      ["Size / weight", "4.25 x 2.01 x 1.22 in, about 8.82 oz"],
    ],
    body: [
      "Model A1637 hides folding wall prongs in the body. In a hotel room you plug it into the outlet and it charges your phone and itself; away from the wall it's an ordinary 10,000mAh bank with an attached cable. Anker says it gets an iPhone 15 Pro to about 50 percent in 25 minutes.",
      "What I like is how much it saves. One object replaces a bank, a cable and a 30W wall charger. What I don't like is the thickness. It's 1.22 inches, noticeably chunkier than the plain Nano.",
    ],
    skip: "you travel outside North America. The prongs are US-style, so you'd still pack a plug adapter.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Travel tech"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most travelers the best portable charger is the Anker 20,000mAh 87W power bank with the built-in USB-C cable: several phone charges, enough power for a light laptop, and well under the airline carry-on limit. The Anker Nano 10,000mAh saves weight, and the Anker Prime 27,650mAh is the one for a laptop that has to survive a long flight."
      intro={[
        "I limited this to Anker, on purpose. Cheap no-name banks with 50,000mAh printed on a pack the size of a deck of cards are a red flag, not a bargain. All four have USB-C, a built-in way to see the charge level and a watt-hour figure under the 100Wh line that airlines use.",
        "One more thing before the picks. In September 2025 the CPSC announced a recall of about 481,000 Anker power banks, models A1647, A1652, A1257, A1681 and A1689. None of the models below is on that list as far as I can match them, but look at the model number on whatever arrives and check Anker's recall page.",
      ]}
      hero={{ src: IMG, alt: "Portable chargers for travel" }}
      tableTitle="Travel power banks compared"
      tableColumns={["Capacity", "Top output", "Carry-on"]}
      products={products}
      labels={{
        quick: "What to buy",
        why: "Why I picked it",
        buy: "Who it fits",
        skip: "Why you might not want it",
        verdict: "Bottom line",
        method: "Where this comes from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          Capacity, output and size come from Anker's product pages and spec sheets, the airline rules from the FAA, and the recall list from the CPSC. I didn't run discharge tests. If you want the longer version of how I work, it's on{" "}
          <a href="/how-we-research" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">how we research</a>.
        </p>
      }
      extra={[
        {
          id: "airline-rules",
          heading: "Flying with a power bank",
          body: [
            "Power banks go in carry-on only. The FAA says spare lithium-ion batteries, power banks included, must travel in the cabin, with terminals protected from short circuits. Rechargeable batteries are limited to 100 watt hours each. With airline approval you can bring up to two larger ones in the 101 to 160Wh range.",
            "Airlines count watt-hours, not mAh. As a rough guide, 10,000mAh is about 36Wh and 20,000mAh is about 72Wh, which matches Anker's own figures above. Read the number printed on the pack. The FAA also warns that many airlines set stricter limits on how many banks you can bring, and several limit using one during the flight, so check your carrier before you pack.",
          ],
        },
      ]}
      buyingGuide={{
        heading: "Picking a size: capacity, watts, weight",
        points: [
          { title: "Capacity", body: "10,000mAh covers a phone once or twice. 20,000mAh handles a full travel day with a phone and a tablet. Go bigger only if a laptop is the thing you're rescuing." },
          { title: "Output", body: "30W is plenty for phones. A 13 or 14-inch laptop wants 65W from a single USB-C port, and a 16-inch one wants closer to 100W." },
          { title: "Cable", body: "A cable that's attached is a cable you can't forget, but check there's a spare port for a second device." },
          { title: "Weight", body: "The 20,000mAh bank weighs close to a pound. On a weekend trip with only a phone, I'd take the Nano." },
        ],
      }}
      verdict={[
        "The 20,000mAh 87W is my pick for most trips. If you only need a phone topped up, buy the Nano and enjoy the empty pocket. The Prime is for laptop people, and the 3-in-1 is a neat shortcut if you stay inside the US and are tired of packing a wall charger.",
      ]}
      faqTitle="Packing a power bank: quick answers"
      faq={[
        { q: "Can I take a power bank on a plane?", a: "Yes, in your carry-on only. Under 100Wh needs no approval. Most 10,000mAh and 20,000mAh banks fall under that. They aren't allowed in checked bags." },
        { q: "How many mAh do I need?", a: "About 10,000 for a phone on a short trip, 20,000 for a full day with a phone and tablet, and 25,000 or more if a laptop is involved." },
        { q: "Can one of these charge my laptop?", a: "Yes, if one USB-C port can deliver enough power. Roughly 65W for a 13 or 14-inch laptop, and 100W or more for a 16-inch model, which only the Prime here does." },
        { q: "Are Anker power banks safe to buy?", a: "Anker had a recall in 2025 for specific models. Check the model number on the back of any bank you buy against the CPSC and Anker lists." },
      ]}
      dealBox={{ productName: "Portable Chargers and Power Banks", href: `https://www.amazon.com/s?k=portable+charger+power+bank&tag=${TAG}` }}
    />
  );
}
