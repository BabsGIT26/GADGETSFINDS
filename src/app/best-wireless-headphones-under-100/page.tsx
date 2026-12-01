import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-wireless-headphones-under-100";
const SEO_TITLE = "Best Wireless Headphones Under $100 in 2026";
const TITLE = "Best Wireless Headphones Under $100 in 2026";
const DESCRIPTION =
  "The best wireless headphones under $100 in 2026: JBL Tune 530BT for everyday on-ear listening, JLab JBuds Lux ANC for over-ear noise cancelling, and Soundcore P30i for compact ANC earbuds. Check today's price.";
const IMG = illustrationPath("headphones");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "headphones" });
}

const products: RoundupProduct[] = [
  {
    id: "jbl-tune-530bt",
    name: "JBL Tune 530BT (2026)",
    label: "Best overall",
    url: amz("B0GHY4PR3N"),
    why: "Lightweight wireless on-ear headphones for daily commuting and calls.",
    specs: [
      ["Style", "Wireless on-ear"],
      ["Noise cancelling", "No ANC on this listing"],
      ["Connection", "Bluetooth"],
    ],
    body: [
      "If you want a simple pair of wireless headphones under $100, start with the JBL Tune 530BT. This 2026 on-ear model is light, folds for a bag, and is built around JBL's Pure Bass tuning. The listing we link is the black version. It is a daily commuter and call headset, not a travel-noise-cancelling pair.",
      "The Tune 530BT listing does not include active noise cancelling. If you need to cut airplane or office noise, skip to the JLab over-ears or the Soundcore earbuds below.",
    ],
    buy: "Anyone who wants affordable on-ear wireless headphones for music, podcasts, and calls, and who does not need active noise cancelling.",
    pros: [
      "Typically well under $100, with a live price on the listing",
      "Lightweight on-ear design from a known audio brand",
      "Simple daily driver for music, podcasts, and calls",
    ],
    cons: [
      "No active noise cancelling",
      "On-ear pads seal less than over-ear cups",
      "Bass-forward JBL tuning is not for everyone",
    ],
    skip: "you need noise cancelling for flights or a loud office. Look at the JLab JBuds Lux ANC or the Soundcore P30i instead.",
    image: IMG,
  },
  {
    id: "jlab-jbuds-lux-anc",
    name: "JLab JBuds Lux ANC",
    label: "Best over-ear ANC",
    url: amz("B0H3QW8DF2"),
    why: "Over-ear wireless headphones with active noise cancelling, still under $100.",
    specs: [
      ["Style", "Wireless over-ear"],
      ["Noise cancelling", "Active noise cancelling (ANC)"],
      ["Connection", "Bluetooth"],
      ["Color (this listing)", "Blush"],
    ],
    body: [
      "The JLab JBuds Lux ANC is the under-$100 pick when you want over-ear cups and active noise cancelling. Over-ear pads usually seal better than on-ear headphones, which helps on a bus or in an office. The listing we can show with a live price and photo is the Blush color.",
      "Budget ANC is not as strong as the flagship travel headphones in our separate noise-cancelling guide. These are still the right step up from the Tune 530BT if cutting background noise matters more than saving every last dollar. Confirm today's live price stays under $100 before you buy.",
    ],
    buy: "People who want over-ear wireless headphones with ANC and are willing to spend more of the under-$100 budget to get it.",
    pros: [
      "Active noise cancelling in an over-ear design",
      "Still listed under $100 when we verified a live price",
      "Over-ear cups generally isolate better than on-ear pads",
    ],
    cons: [
      "This live listing is the Blush color, not black",
      "Budget ANC is weaker than flagship travel headphones",
      "Bulkier to pack than earbuds",
    ],
    skip: "you only need basic wireless sound and want to spend less, or you prefer a compact earbud. The Tune 530BT or P30i will fit better.",
    image: IMG,
  },
  {
    id: "soundcore-p30i",
    name: "soundcore P30i by Anker",
    label: "Best ANC earbuds",
    url: amz("B0CRTR3PMF"),
    why: "Compact noise-cancelling earbuds that stay well under $100.",
    specs: [
      ["Style", "True wireless earbuds"],
      ["Noise cancelling", "Active noise cancelling"],
      ["Connection", "Bluetooth"],
    ],
    body: [
      "The Soundcore P30i is the pocketable pick: true wireless earbuds with active noise cancelling, from Anker's soundcore line. They make more sense than on-ear headphones if you want something that disappears into a jacket pocket, and they cost less than most over-ear ANC pairs.",
      "Earbuds depend on tip fit. If the seal is poor, noise cancelling and bass both suffer, so plan to try the included tip sizes. For a full over-ear travel headset, use the JLab below, or see our guide to higher-end noise-cancelling headphones when the budget can go past $100.",
    ],
    buy: "Anyone who wants wireless ANC in a small charging case, for the gym, a commute, or a personal item bag.",
    pros: [
      "Active noise cancelling in a compact earbud",
      "Typically among the lowest prices in this guide",
      "Easier to pack than over-ear headphones",
    ],
    cons: [
      "Fit and seal vary from person to person",
      "Smaller batteries than most over-ear sets",
      "No on-ear or over-ear option in this model",
    ],
    skip: "you dislike in-ear tips, or you want a headset that also works as an over-ear office pair. Choose the JBL or JLab instead.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Audio"
      title={TITLE}
      updated="December 1, 2026"
      description={DESCRIPTION}
      answer="The best wireless headphones under $100 are the JBL Tune 530BT for everyday on-ear listening, the JLab JBuds Lux ANC if you want over-ear noise cancelling, and the Soundcore P30i if you prefer compact ANC earbuds. Check today's live price, because offers change."
      intro={[
        "Under $100 you can get a solid wireless daily driver, but you should be honest about noise cancelling. The cheapest on-ear models often leave ANC out. Spend closer to the top of this budget, or switch to earbuds, when you need to cut cabin or office noise.",
      ]}
      hero={{ src: IMG, alt: "Wireless headphones under $100" }}
      tableTitle="Wireless headphones under $100 compared"
      tableColumns={["Style", "Noise cancelling", "Connection"]}
      products={products}
      extra={[
        {
          id: "related-audio",
          heading: "If you can spend more",
          body: [
            <p key="related" className="text-muted-foreground leading-relaxed mb-4">
              Flagship travel headphones cost more than $100 and cancel more noise. See our{" "}
              <Link href="/best-noise-cancelling-headphones-2026" className={link}>
                best noise-cancelling headphones
              </Link>{" "}
              guide when the budget can go higher. For a desk microphone instead of a headset mic, start with{" "}
              <Link href="/best-podcast-microphones-2026" className={link}>
                the best podcast microphones
              </Link>
              .
            </p>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "How to choose wireless headphones under $100",
        points: [
          { title: "On-ear, over-ear, or earbuds", body: "On-ear models are light and cheap. Over-ear cups usually seal better and are more comfortable for long sessions. Earbuds pack smallest and often include ANC at this price." },
          { title: "Noise cancelling", body: "Only pay for ANC if you regularly sit on a plane, train, or open office. The Tune 530BT does not include it; the JLab over-ears and Soundcore P30i do." },
          { title: "Calls and fit", body: "Any of these will take a call. Earbuds need a good tip seal; on-ear and over-ear headphones need a headband that does not pinch. Check the return window on the listing." },
          { title: "Live price", body: "A model belongs in this guide only while today's price is under $100. If the live figure has climbed, wait or pick one of the other two." },
        ],
      }}
      verdict={[
        "Buy the JBL Tune 530BT for everyday wireless listening, the JLab JBuds Lux ANC for over-ear noise cancelling under $100, and the Soundcore P30i when you want ANC in a charging case.",
      ]}
      faqTitle="Wireless headphone questions"
      faq={[
        { q: "What are the best wireless headphones under $100?", a: "The JBL Tune 530BT is the best everyday on-ear pick under $100. Choose the JLab JBuds Lux ANC for over-ear noise cancelling, and the Soundcore P30i for compact ANC earbuds. Confirm today's live price is still under $100." },
        { q: "Can I get noise cancelling under $100?", a: "Yes. In this guide, the JLab JBuds Lux ANC (over-ear) and the Soundcore P30i (earbuds) include active noise cancelling. The JBL Tune 530BT does not. Budget ANC is useful, but it is not as strong as flagship travel headphones." },
        { q: "Are earbuds or over-ear headphones better under $100?", a: "Earbuds such as the Soundcore P30i pack smaller and often include ANC at this price. Over-ear models such as the JLab JBuds Lux ANC are usually more comfortable for long listening and can seal better. Pick the shape you will actually wear." },
        { q: "Do the JBL Tune 530BT headphones have ANC?", a: "No. The Tune 530BT listing in this guide is a wireless on-ear model without active noise cancelling. If ANC is the reason you are shopping, buy the JLab JBuds Lux ANC or the Soundcore P30i instead." },
        { q: "Are cheap wireless headphones good for working out?", a: "In-ear models such as the Soundcore P30i are easier to keep in place than on-ear or over-ear cups. Check the listing for water-resistance ratings before you take any pair to a sweaty gym, and do not assume a commute headset is also a workout headset." },
        { q: "Should I spend more than $100 on headphones?", a: "Spend more if you travel often and want stronger noise cancelling, or if you need a wired audiophile or studio pair. Our noise-cancelling headphones guide covers those higher-priced options." },
      ]}
      topics={["audio", "deals"]}
    />
  );
}
