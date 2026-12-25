import type { Metadata } from "next";
import Link from "next/link";
import ProductArticle from "@/components/common/ProductArticle";
import { pageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/apple-vision-pro-2-article";
const SEO_TITLE = "Vision Pro 2: Has Apple Announced It?";
const TITLE = "Apple Vision Pro 2: Has Apple Announced It?";
const DESCRIPTION =
  "Apple has not announced a Vision Pro 2. The current model is Vision Pro with the M5 chip. What is official, what is rumor, and what that means if you buy.";

export const metadata: Metadata = { robots: { index: false, follow: true }, ...pageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "vr",
}) };

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Tech explainers"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topCta={false}
      labels={{ bestFor: "Written for", why: "Why I wrote this", skip: "Skip this page if" }}
      topics={[]}
      answer="No. As of mid-December 2026, Apple hasn't announced a Vision Pro 2. The headset it sells is Apple Vision Pro with the M5 chip, which it introduced on October 15, 2025, and Apple kept the plain name. If you've seen a date or a spec sheet for a Vision Pro 2, it came from a rumor, not from Apple."
      image={{ src: illustrationPath("vr"), alt: "Illustration for an Apple Vision Pro 2 status guide", tight: true }}
      bestFor="Anyone who searched for Vision Pro 2 and wants to know what's real"
      glance={[
        ["Vision Pro 2 announced?", "No"],
        ["What Apple sells now", "Vision Pro with M5 and the Dual Knit Band, introduced October 15, 2025"],
        ["Battery per Apple", "Up to 2.5 hours general use, up to 3 hours video"],
        ["Reported next headset", "Not before late 2028 or early 2029, per Bloomberg's Mark Gurman"],
        ["Best place to check", "Apple's store and newsroom"],
      ]}
      why={[
        "People keep searching for Vision Pro 2, and the results are a mess of rumor posts written like product pages. I'd rather give you the short, boring answer and show where each claim comes from.",
        "This isn't a review, and I don't score or rate the headset. I haven't left a price on the page, since Apple adjusts it. Check Apple's store for the current figure.",
      ]}
      skip={[
        "You want a review of the headset itself. This is a status explainer.",
        "You're hoping I can confirm a leak. I can only tell you who reported what, and when.",
      ]}
      sections={[
        {
          heading: "What you can actually buy today",
          body: [
            <>
              On October 15, 2025, Apple said it was updating Vision Pro with the M5 chip and a new Dual Knit Band, with in-store availability starting October 22. According to the{" "}
              <a href="https://www.apple.com/newsroom/2025/10/apple-vision-pro-upgraded-with-the-m5-chip-and-dual-knit-band/" className={link} rel="noopener noreferrer" target="_blank">
                company's announcement
              </a>
              , the M5 renders about 10 percent more pixels on the micro-OLED displays, can raise the refresh rate to 120Hz, and gives up to two and a half hours of general use or three hours of video per charge.
            </>,
            <>
              That's the current product. Apple didn't call it Vision Pro 2, and its own{" "}
              <a href="https://www.apple.com/apple-vision-pro/" className={link} rel="noopener noreferrer" target="_blank">
                Vision Pro page
              </a>{" "}
              still just says Apple Vision Pro with the M5 chip.
            </>,
          ],
        },
        {
          heading: "What the reports say, in order",
          bullets: [
            <>
              June 3, 2026: analyst Ming-Chi Kuo wrote that a second Vision Pro and the lighter Vision Air had been dropped as Apple pivots to smart glasses.{" "}
              <a href="https://www.macrumors.com/2026/06/03/kuo-vision-pro-successors-nixed/" className={link} rel="noopener noreferrer" target="_blank">
                MacRumors summarized it
              </a>
              , and also noted that Mark Gurman disagreed, saying a Vision Pro 2 was in testing but the category was on ice.
            </>,
            <>
              September 28, 2026: per{" "}
              <a href="https://www.macrumors.com/2026/09/28/apple-working-on-four-new-vision-pro-concepts/" className={link} rel="noopener noreferrer" target="_blank">
                MacRumors
              </a>
              , Gurman reported Apple is exploring four concepts for a revamped headset, codenamed N224, that probably won't arrive before late 2028 or early 2029. He said the work was on "life support" while Apple focuses on smart glasses, with no guarantee a new headset ships at all.
            </>,
          ],
        },
        {
          heading: "My read",
          body: [
            "Two respected sources, two different answers, and neither one is Apple. That tells me the plan is unsettled, even inside the company. I'd treat any specific date as a guess.",
            "What I take from it: the earliest anyone is claiming is more than two years out, and the likeliest products in between are glasses, not another headset. So waiting for 'the next one' means waiting a long time for something that may not exist.",
          ],
        },
        {
          heading: "Buy now or skip?",
          body: [
            "If you have a real use for it today, such as building spatial apps or wanting a private giant screen, the M5 headset is the current product and nothing official is coming to replace it soon. If you're only curious, there's no deadline. Don't buy on a fear of missing a launch that Apple hasn't announced.",
            "And don't trust a pre-order page or a spec sheet that isn't on apple.com. If Apple does announce a new headset, I'll update this page.",
          ],
        },
        {
          heading: "Related reading",
          body: [
            <>
              More explainers on the site: the{" "}
              <Link href="/tech-trends-2026" className={link}>2026 tech trends</Link>{" "}
              page, the{" "}
              <Link href="/tech-trends-2026/6g-networks-begin-global-rollout" className={link}>6G timeline</Link>, and the{" "}
              <Link href="/tesla-optimus-gen-3-article" className={link}>Tesla Optimus Gen 3 status page</Link>. For phones you can buy today, there's the{" "}
              <Link href="/best-phones-2026" className={link}>2026 phone guide</Link>.
            </>,
          ],
        },
      ]}
      faqTitle="Vision Pro 2, quick answers"
      faq={[
        { q: "Is there a Vision Pro 2?", a: "Not officially. Apple hasn't announced one. The M5 model from October 2025 is what it sells." },
        { q: "Is it cancelled?", a: "Apple hasn't said so. Kuo reported in June that successors were dropped; Gurman says work continues but is on 'life support'. Both are reports, not announcements." },
        { q: "When might a new headset arrive?", a: "Gurman's reporting points to late 2028 or early 2029 at the soonest, and he adds there's no guarantee." },
        { q: "Should I wait for a cheaper one?", a: "Apple hasn't announced a cheaper headset. If the current model solves a problem for you now, I wouldn't wait on a rumor." },
      ]}
      products={[]}
    />
  );
}
