import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-cheap-tablets-under-150";
const SEO_TITLE = "Best Budget Android Tablets in 2026: Redmi Pad 2 and More";
const TITLE = "Best Budget Android Tablets in 2026";
const DESCRIPTION =
  "Budget Android tablets in 2026: Redmi Pad 2, Redmi Pad 2 Pro and Xiaomi Pad 8 Pro compared by screen, battery and performance. Check today's price.";
const IMG = illustrationPath("tablet");
const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "tablet" });
}

const products: RoundupProduct[] = [
  {
    id: "redmi-pad-2",
    name: "Redmi Pad 2",
    label: "Best budget pick",
    asin: "AE-REDMI-PAD-2",
    url: ali("AE-REDMI-PAD-2"),
    why: "An 11-inch 90Hz screen, a 9,000mAh battery and a microSD slot, from Xiaomi's own store.",
    specs: [
      ["Screen", "11-inch LCD, 1600 x 2560, 90Hz"],
      ["Chip", "MediaTek Helio G100 Ultra"],
      ["RAM / storage", "4GB or 8GB / 128GB or 256GB, microSD"],
      ["Battery", "9,000mAh, 18W charging"],
    ],
    body: [
      "Tech Advisor describes the Redmi Pad 2 as a stylish, well-featured Android tablet with little to dislike, and Gadgets 360 says it gets the basics right. The screen is the part both talk about: 11 inches, 1600 x 2560 pixels and 90Hz. Tech Advisor measured about 480 nits in normal mode and 570 nits in outdoor mode.",
      "The battery is 9,000mAh. Tech Advisor's PCMark test ran 10 hours and two minutes, and an hour of YouTube cost a little over 10%. Charging is the weak point. It tops out at 18W, and both Tech Advisor and Gadgets 360 call charging slow.",
      "Performance is fine for browsing, video and light games. The cheapest version has 4GB of RAM, and Tech Advisor suggests the 8GB version if you multitask or play 3D games. There is a microSD slot, and Gadgets 360 notes Widevine L1 support for full HD streaming and four speakers with Dolby Atmos.",
      "It is 7.4mm thin and about 510g, according to Tech Advisor, and there is no water or dust rating.",
    ],
    cons: [
      "Slow 18W charging",
      "Base model has only 4GB of RAM",
    ],
    skip: "you want a tablet for heavy multitasking or demanding games.",
  },
  {
    id: "redmi-pad-2-pro",
    name: "Redmi Pad 2 Pro",
    label: "Best big screen",
    asin: "AE-REDMI-PAD-2-PRO",
    url: ali("AE-REDMI-PAD-2-PRO"),
    why: "A 12.1-inch 120Hz display and a 12,000mAh battery, with a Snapdragon 7s Gen 4 chip.",
    specs: [
      ["Screen", "12.1-inch LCD, 2560 x 1600, 120Hz"],
      ["Chip", "Snapdragon 7s Gen 4"],
      ["RAM / storage", "8GB / 256GB on the reviewed model, microSD"],
      ["Battery", "12,000mAh"],
    ],
    body: [
      "This is the larger tablet. Notebookcheck lists a 12.1-inch 2560 x 1600 LCD at 120Hz, a metal case, Wi-Fi 6 and a microSD slot, and says Xiaomi promises seven years of updates. It also mentions optional 5G.",
      "Tech Advisor says the 12,000mAh battery keeps going, with an hour of streaming using only a few percent, and estimates 20+ hours of video. It found performance generally smooth but warns that the Pro name oversells the chip: apps like Lightroom run, but nothing too demanding.",
      "A matte glass option exists, which Tech Advisor calls rare at this level. Check the listing's variant before ordering, because the matte version is a separate choice.",
    ],
    cons: [
      "Mid-range chip despite the Pro name",
      "Bigger and heavier to hold than the Pad 2",
    ],
    skip: "you want something light for one-handed reading.",
  },
  {
    id: "xiaomi-pad-8-pro",
    name: "Xiaomi Pad 8 Pro",
    label: "Best performance",
    asin: "AE-XIAOMI-PAD-8-PRO",
    url: ali("AE-XIAOMI-PAD-8-PRO"),
    why: "A Snapdragon 8 Elite tablet with a 3.2K 144Hz screen, for people who want laptop-like speed.",
    specs: [
      ["Screen", "About 11.2-inch, 3.2K, 144Hz"],
      ["Chip", "Snapdragon 8 Elite"],
      ["RAM / storage", "8GB or 12GB / 128GB to 512GB"],
      ["Battery", "9,200mAh, 67W charging"],
    ],
    body: [
      "This one is not a budget tablet, and I include it as the step up. Trusted Reviews calls it a top 11-inch contender for people who want a Galaxy Tab S11 or iPad Pro without those prices, and says the Snapdragon 8 Elite is a previous-generation flagship chip that still has serious punch.",
      "Digital Trends lists an 11.2-inch 3200 x 2136 screen at up to 144Hz, a 9,200mAh battery with 67W charging and a weight of 485g. Trusted Reviews gives the screen size as 11.3 inches and notes the screen is not class-leading on contrast.",
      "Digital Trends also complains that HyperOS carries bloat. If you only stream and read, the Redmi Pad 2 does that for less.",
    ],
    cons: [
      "Costs more than the other two",
      "Preinstalled apps, per Digital Trends",
    ],
    skip: "you only need a tablet for video, reading and browsing.",
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Tablets"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most people the Redmi Pad 2 is the budget tablet to buy: an 11-inch 90Hz screen and a 9,000mAh battery, sold by Xiaomi's own store. The Redmi Pad 2 Pro is the pick for a bigger 12.1-inch screen and longer battery life, and the Xiaomi Pad 8 Pro is the fast one if you want more power."
      intro={[
        "This guide used to cover Amazon Fire tablets and the Lenovo Tab One. Amazon devices have no genuine seller on AliExpress, so it now covers Android tablets that Xiaomi sells through its own global store there. The web address still says under $150, but I no longer promise a price, because prices change.",
        "I haven't used these tablets. The details come from the makers' figures as reported by Tech Advisor, Gadgets 360, Notebookcheck, Trusted Reviews and Digital Trends, and I name the source where it matters.",
      ]}
      hero={{ src: IMG, alt: "Budget Android tablets" }}
      tableTitle="Three Xiaomi tablets compared"
      tableColumns={["Screen", "Chip", "Battery"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "Short answer",
        why: "What to know",
        skip: "Why I'd skip it",
        verdict: "What I'd do",
        method: "Notes on my sources",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          I kept only tablets sold by Xiaomi's own global store on AliExpress. Specs and opinions come from the reviews named in each section. No hands-on testing from me. See{" "}
          <a href="/how-we-research" className={link}>how we research</a> for more.
        </p>
      }
      extra={[
        {
          id: "related-gear",
          heading: "Reading instead of watching",
          body: [
            <>
              If the tablet is mainly for books, an e-reader is easier on the eyes. See the{" "}
              <Link href="/best-e-readers-2026" className={link}>e-readers guide</Link>.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "What to check before you buy",
        points: [
          { title: "RAM", body: "The base Redmi Pad 2 has 4GB. Tech Advisor recommends the 8GB version for multitasking or 3D games." },
          { title: "Charging speed", body: "The Redmi Pad 2 charges at 18W, which reviewers call slow. The Pad 8 Pro supports 67W." },
          { title: "Screen size", body: "11 inches suits most people. The 12.1-inch Pad 2 Pro is better for split-screen work and documents, and worse for holding in one hand." },
          { title: "Global version", body: "Check that the listing is the Global version, so the language and Google services match what you expect." },
        ],
      }}
      verdict={[
        "Buy the Redmi Pad 2 if you want a cheap tablet for video, browsing and reading.",
        "Choose the Redmi Pad 2 Pro for the larger screen and battery, and the Xiaomi Pad 8 Pro only if you need real speed.",
      ]}
      faqTitle="Questions before buying a budget tablet"
      faq={[
        { q: "Does the Redmi Pad 2 have Google Play?", a: "It runs Xiaomi's Android-based HyperOS. Check the listing for the Global version, which is the one meant for Google services outside China." },
        { q: "Can I add storage?", a: "Yes. The Redmi Pad 2 and Redmi Pad 2 Pro both have a microSD slot." },
        { q: "Is the Pad 8 Pro a budget tablet?", a: "No. It is a faster, more expensive tablet, included here as the upgrade option." },
      ]}
      topics={["mobile", "deals"]}
    />
  );
}
