import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { LivePrice } from "@/components/common/AmazonMedia";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { CTA } from "@/lib/layout";

const PATH = "/macbook-neo-vs-air-m5";
const SEO_TITLE = "MacBook Neo vs Air M5: Which to Buy";
const TITLE = "MacBook Neo 13 vs MacBook Air 13 (M5): Which Should You Buy?";
const DESCRIPTION =
  "MacBook Neo 13 (A18 Pro, 8GB) versus MacBook Air 13 with M5: compare memory, ports, and display, then see who should buy which. Check today's price on Amazon.";

const NEO_ASIN = "B0GR6BVYS5";
const AIR_ASIN = "B0GR19X8DC";
const NEO_URL = "https://link.amazon/B05zjvyJZ";
const AIR_URL = "https://link.amazon/B07ZLj0pp";

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "laptop",
});
}

function PriceAndLink({ href, asin, label }: { href: string; asin: string; label: string }) {
  return (
    <div className="my-4">
      <LivePrice url={href} asin={asin} className="mb-3" />
      <a href={href} rel="sponsored nofollow noopener" className={CTA}>
        {label}
      </a>
    </div>
  );
}


export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Laptops"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote
      topCta={false}
      labels={{ bestFor: "This page is for", why: "How I'm comparing them", skip: "Neither one, if" }}
      topics={["computing"]}
      answer="If you can afford the Air, buy the Air. The Neo is a good cheap laptop, but 8GB of memory is the thing you'll regret in year three, and the ports on it are thin. If the budget is the whole question, the Neo is a fine school and writing machine and I wouldn't talk anyone out of it."
      image={{
        src: illustrationPath("laptop"),
        alt: "MacBook Neo 13 and MacBook Air 13 comparison",
        tight: true,
        photos: [
          { asin: NEO_ASIN, alt: "Apple MacBook Neo 13" },
          { asin: AIR_ASIN, alt: "Apple MacBook Air 13 with M5" },
        ],
      }}
      bestFor="Anyone stuck between Apple's cheapest 13-inch Mac and the M5 Air"
      glance={[
        ["Neo chip", "A18 Pro, 6-core CPU (2 performance, 4 efficiency), 5-core GPU, 60GB/s"],
        ["Air chip", "M5, 10-core CPU, 8-core GPU, 153GB/s"],
        ["Memory and storage", "Neo 8GB with 256GB or 512GB; Air 16GB with 512GB on the listing I track"],
        ["Screens", "Neo 13.0-inch, 2408 x 1506, sRGB; Air 13.6-inch, 2560 x 1664, P3"],
        ["Ports", "Neo one USB 3, one USB 2; Air two Thunderbolt 4 plus MagSafe"],
        ["Battery", "Neo 36.5 Wh, up to 16 hours video; Air 53.8 Wh, up to 18 hours"],
        ["Weight", "Both 2.7 lb"],
      ]}
      why={[
        "Everything here comes from Apple's spec sheets and the two Amazon listings I link. I haven't had either laptop in my hands, so there are no benchmarks or battery tests, just what the numbers imply.",
        "Live prices come from Amazon and move around, so I've left them off the text.",
      ]}
      skip={[
        "You need HDMI, an SD slot or a bright mini-LED screen. That's a MacBook Pro.",
        "You know you'll want two external monitors and 16GB or more. Skip the Neo's base model and look at an Air or Pro right away.",
      ]}
      sections={[
        {
          heading: "The Neo is not a lighter Air",
          body: [
            "That's what most people assume, so here's the surprise. Apple lists both at 2.7 lb. The Neo is actually thicker, 0.50 inch against the Air's 0.44. What you save with the Neo is money, and the cost shows up in other places.",
            "Its chip is an A18 Pro, the same family as recent iPhones, with two performance cores and four efficiency cores. That's plenty for documents, browsing and video calls. Apple gives it 8GB and 60GB/s of bandwidth, and there's no 16GB option on it. The Air's M5 has 153GB/s of bandwidth and ships with 16GB.",
          ],
        },
        {
          heading: "Where the Air pulls ahead",
          bullets: [
            "Two Thunderbolt 4 ports and MagSafe, against the Neo's single USB 3 port (10Gb/s) plus a USB 2 port that tops out at 480Mb/s.",
            "Two external displays instead of one. The Neo does a single 4K at 60Hz.",
            "A P3 screen at 13.6 inches. The Neo's panel is sRGB only, which matters if you edit photos and not much otherwise.",
            "A 12MP Center Stage camera and four speakers. The Neo has a 1080p camera and two speakers.",
            "A backlit keyboard and a larger haptic trackpad. Rtings points out that the Neo has neither.",
            "Wi-Fi 7, where the Neo has Wi-Fi 6E. You'd notice this only on a very good router.",
            "A bigger battery, 53.8 Wh to 36.5 Wh, and a 40W adapter in the box against the Neo's 20W.",
          ],
        },
        {
          heading: "Where the Neo makes sense",
          body: [
            "Look, it covers more than you'd think. Writing, slides, web research, streaming and Zoom all run fine on 8GB if you don't keep forty tabs and three apps open. For a first laptop, or a spare, the savings are real.",
            "One gotcha: the 256GB Neo has no Touch ID. Apple puts it only on the 512GB model, so the cheapest version logs in by password. That's a small thing until you've typed it fifty times a day.",
            <>
              I wrote more about it separately in the{" "}
              <a href="/macbook-neo-13-article" className={link}>MacBook Neo 13 guide</a>.
            </>,
          ],
        },
        {
          heading: "My call, by buyer",
          sub: [
            {
              heading: "A student",
              body: ["Neo if the budget is tight and the work is essays and slides. Air if you'll also edit video, code or keep many apps open, because you can't add memory later."],
            },
            {
              heading: "A home office",
              body: ["Air. One or two monitors and a hub are normal there, and the Neo's single display output will bother you quickly."],
            },
            {
              heading: "Someone who wants it to last",
              body: [
                <>
                  Air again. The extra memory is the part that keeps a laptop useful. If you're thinking about a Pro, the{" "}
                  <a href="/best-macbooks-2026" className={link}>best MacBooks of 2026</a>{" "}
                  guide lays out the options.
                </>,
              ],
            },
          ],
        },
        {
          heading: "Prices and listings",
          body: [
            "Check the live price for each model below. If a figure is missing, the data is stale, and the button still goes to the listing.",
            <PriceAndLink key="neo" href={NEO_URL} asin={NEO_ASIN} label="Check the MacBook Neo 13 on Amazon" />,
            <PriceAndLink key="air" href={AIR_URL} asin={AIR_ASIN} label="Check the MacBook Air 13 (M5) on Amazon" />,
            "Match chip, memory and storage on the listing, not just the name, and pick a new unit unless you want a renewed one on purpose. Neither laptop can be upgraded later.",
          ],
        },
      ]}
      faqTitle="Neo or Air, the usual questions"
      faq={[
        { q: "Is the Neo basically a cheaper Air?", a: "Not quite. It has a phone-class chip, 8GB of memory and one fast port. The Air has an M5, 16GB on the listing here, two Thunderbolt ports and MagSafe." },
        { q: "Will the Neo run the same apps?", a: "Yes, both run Apple silicon Mac apps. The difference is how much you can have open and how heavy the work can get." },
        { q: "Which one for a student?", a: "I'd say Neo for essays and browsing on a budget, Air for anything creative or technical." },
        { q: "What about a MacBook Pro?", a: "Only if you need HDMI, an SD slot, a brighter screen or long exports. Those are in the MacBook guide." },
      ]}
      products={[
        "Apple MacBook Neo 13-inch (A18 Pro, 8GB, 256GB)",
        "Apple MacBook Air 13-inch (M5, 16GB, 512GB)",
      ]}
    />
  );
}
