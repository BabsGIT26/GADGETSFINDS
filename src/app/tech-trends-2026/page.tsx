import type { Metadata } from "next";
import Link from "next/link";
import ProductArticle from "@/components/common/ProductArticle";
import { pageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/tech-trends-2026";
const SEO_TITLE = "Tech Trends 2026: 6G, Robots and Headsets";
const TITLE = "Tech Trends 2026: What Is Actually Happening";
const DESCRIPTION =
  "Clear explainers for 2026 tech people search for: when 6G might arrive, the status of Tesla Optimus Gen 3, and whether Apple has announced a Vision Pro 2.";

export const metadata: Metadata = {
  ...pageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "gadget",
  }),
  robots: { index: false, follow: true },
};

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
      topics={[]}
      topCta={false}
      labels={{ bestFor: "For" }}
      answer="Some tech stories get far ahead of anything you can actually buy. 6G, Tesla's humanoid robot and a second Apple Vision Pro are three of the ones people ask me about most. This page is the short version of where each stands in December 2026, with links to the longer write-ups."
      image={{ src: illustrationPath("gadget"), alt: "Illustration for 2026 tech trend explainers", tight: true }}
      bestFor="a quick status check before you take a rumor for a launch"
      sections={[
        {
          heading: "Where things stand",
          body: [
            <>
              <Link href="/tech-trends-2026/6g-networks-begin-global-rollout" className={link}>
                6G
              </Link>
              : not available, not close. 3GPP's first 6G release (Release 21) isn't due to freeze until December 2028, and Qualcomm's industry coalition is aiming at commercial systems from 2029.
            </>,
            <>
              <Link href="/tesla-optimus-gen-3-article" className={link}>
                Tesla Optimus Gen 3
              </Link>
              : Tesla said in October that Optimus production had begun at Fremont. It hasn't shown Gen 3 in public, and reporting on the December 3 shareholder meeting says there was no reveal and no date. No consumer price exists.
            </>,
            <>
              <Link href="/apple-vision-pro-2-article" className={link}>
                Vision Pro 2
              </Link>
              : Apple hasn't announced one. The current headset is the Vision Pro with the M5 chip, announced October 15, 2025. Bloomberg's Mark Gurman reported in May 2026 (via MacRumors) that a successor is at least two years away.
            </>,
          ],
        },
        {
          heading: "If you came to shop instead",
          body: [
            <>
              Skip the timelines and go straight to the guides:{" "}
              <Link href="/best-phones-2026" className={link}>
                phones
              </Link>
              ,{" "}
              <Link href="/best-laptops-developers-2026" className={link}>
                laptops for programming
              </Link>
              ,{" "}
              <Link href="/best-graphics-cards-2026" className={link}>
                graphics cards
              </Link>
              , or{" "}
              <Link href="/tech-gift-guide" className={link}>
                holiday tech gifts
              </Link>
              .
            </>,
          ],
        },
      ]}
      faqTitle="About this page"
      faq={[
        {
          q: "Are these reviews?",
          a: "No. They're status checks built from company statements and named news outlets. There are no ratings and no prices.",
        },
        {
          q: "How current are they?",
          a: "Each page shows its update date. I revise them when a company or standards body announces something that changes the answer.",
        },
      ]}
      products={[]}
    />
  );
}
