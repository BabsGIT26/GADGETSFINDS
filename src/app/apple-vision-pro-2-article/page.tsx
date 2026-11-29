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

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "vr",
});

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Tech explainers"
      title={TITLE}
      description={DESCRIPTION}
      updated="November 29, 2026"
      showSourceNote={false}
      topics={[]}
      answer="Apple has not announced a product called Vision Pro 2. The headset Apple sells now is Apple Vision Pro with the M5 chip, introduced on October 15, 2025, with a new Dual Knit Band and visionOS 26 features at launch. There is no official release date, price, or spec sheet for a Vision Pro 2, because Apple has not introduced one."
      image={{ src: illustrationPath("vr"), alt: "Illustration for an Apple Vision Pro 2 status guide", tight: true }}
      bestFor="People searching for Vision Pro 2 who want a clear official-versus-rumor split"
      glance={[
        ["Has Apple announced Vision Pro 2?", "No, as of November 29, 2026"],
        ["Current official headset", "Apple Vision Pro with M5 (announced October 15, 2025)"],
        ["Official VP2 date or price", "None"],
        ["Where to check the current model", "Apple's store and newsroom, not rumor roundups"],
      ]}
      why={[
        "The Vision Pro 2 search is mostly people trying to learn whether a successor exists or whether they should buy the headset Apple already sells. The useful answer is short: it has not been announced. The rest of this page is context, not a review.",
        "We have not used Vision Pro in a lab, and we do not rate it. Prices change, so this page does not list a dollar amount; check Apple's store for the current figure.",
      ]}
      skip={[
        "You want a hands-on review or a score. We do not test headsets here.",
        "You want us to confirm a rumor about cancellation, a cheaper “Air” model, or smart glasses. Apple has not announced those products either; reports from analysts are labeled as reports below.",
      ]}
      sections={[
        {
          heading: "What Apple has actually announced",
          body: [
            <>
              On October 15, 2025, Apple said it was upgrading Vision Pro with the M5 chip and a Dual Knit Band, and that the headset would be available to pre-order that day, with in-store availability beginning October 22, 2025. Apple's account of the chip, band, battery, display rendering, and visionOS 26 features is in its{" "}
              <a href="https://www.apple.com/newsroom/2025/10/apple-vision-pro-upgraded-with-the-m5-chip-and-dual-knit-band/" className={link} rel="noopener noreferrer" target="_blank">
                October 15, 2025 newsroom post
              </a>
              . Apple kept the Vision Pro name; it did not call this model Vision Pro 2.
            </>,
            <>
              If you are deciding whether to buy a headset today, the official product to evaluate is that M5 Vision Pro. Check{" "}
              <a href="https://www.apple.com/apple-vision-pro/" className={link} rel="noopener noreferrer" target="_blank">
                Apple's Vision Pro pages
              </a>{" "}
              for the current configuration, storage options, and price. We do not hard-code a price here because Apple can change it.
            </>,
          ],
        },
        {
          heading: "What reports say about a successor — and what they are not",
          body: [
            "Apple does not comment on unreleased products. Any date you see for “Vision Pro 2” in 2026 comes from reporters or analysts, not from an Apple keynote or newsroom post.",
            <>
              In mid-2026, analyst Ming-Chi Kuo wrote that plans for a second Vision Pro and a lighter Vision Air had been dropped as Apple shifted work toward smart glasses, a claim summarized by{" "}
              <a href="https://www.macrumors.com/2026/06/03/kuo-vision-pro-successors-nixed/" className={link} rel="noopener noreferrer" target="_blank">
                MacRumors on June 3, 2026
              </a>
              . Bloomberg's Mark Gurman has separately reported that a next enclosed headset is not expected soon, with some coverage placing a possible return in the late 2020s, and that Apple is also working on glasses. These are reports. They can be wrong, incomplete, or overtaken by a later Apple announcement.
            </>,
            "Until Apple holds an event or updates its newsroom, the accurate public fact remains: there is no announced Vision Pro 2.",
          ],
        },
        {
          heading: "Should you wait?",
          body: [
            "Waiting for a product that has not been announced is a gamble. If Vision Pro does the work you need now — developers building spatial apps, or people who already know they want this kind of headset — the M5 model is the current official choice. If you are only curious and do not have a use for it, there is no reason to rush, and there is also no official successor on the calendar to wait for.",
            "If Apple announces a new headset, we will update this page. Until then, do not trust a preorder listing or a leaked “spec sheet” that does not come from Apple.",
          ],
        },
        {
          heading: "Related reading",
          body: [
            <>
              See our{" "}
              <Link href="/tech-trends-2026" className={link}>
                2026 tech trends
              </Link>
              , the{" "}
              <Link href="/tech-trends-2026/6g-networks-begin-global-rollout" className={link}>
                6G timeline explainer
              </Link>
              , and the{" "}
              <Link href="/tesla-optimus-gen-3-article" className={link}>
                Tesla Optimus Gen 3 status page
              </Link>
              . For phones you can buy now, use our{" "}
              <Link href="/best-phones-2026" className={link}>
                2026 phone guide
              </Link>
              .
            </>,
          ],
        },
      ]}
      faqTitle="Vision Pro 2 questions"
      faq={[
        {
          q: "Has Apple announced Vision Pro 2?",
          a: "No, as of November 29, 2026. Apple has not published a Vision Pro 2 name, date, or price.",
        },
        {
          q: "What Vision Pro can I buy now?",
          a: "Apple Vision Pro with the M5 chip, announced on October 15, 2025. Apple did not call that model Vision Pro 2. Check Apple's website for the current price and configurations.",
        },
        {
          q: "Is Vision Pro 2 cancelled?",
          a: "Apple has not said it cancelled a Vision Pro 2, because it has not announced one. Analyst and reporter accounts about a pause or a shift toward glasses are not Apple announcements.",
        },
        {
          q: "Should I wait for a cheaper Apple headset?",
          a: "Apple has not announced a cheaper headset. If you need Vision Pro for work or development now, evaluate the current M5 model. If you do not have a use for it, you can wait without watching for an official successor date, because none exists.",
        },
      ]}
      products={[]}
    />
  );
}
