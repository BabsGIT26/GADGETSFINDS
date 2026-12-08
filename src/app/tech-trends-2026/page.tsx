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
      updated="November 29, 2026"
      showSourceNote={false}
      topics={[]}
      answer="This hub collects dated explainers for technology people keep searching in 2026 — especially topics where headlines run ahead of a product you can buy. Each page states what companies and standards bodies have actually announced, labels rumors as rumors, and skips scores, fake ratings, and invented prices."
      image={{ src: illustrationPath("gadget"), alt: "Illustration for 2026 tech trend explainers", tight: true }}
      bestFor="Readers who want a status check before they treat a rumor as a launch"
      sections={[
        {
          heading: "Explainers in this collection",
          body: [
            <>
              <Link href="/tech-trends-2026/6g-networks-begin-global-rollout" className={link}>
                When will the first commercial 6G network arrive?
              </Link>
              {" "}
              — Not in 2026. 3GPP Release 21 is scheduled to freeze in late 2028 and early 2029. First commercial systems are generally discussed for 2029 or 2030.
            </>,
            <>
              <Link href="/tesla-optimus-gen-3-article" className={link}>
                Tesla Optimus Gen 3: what is confirmed
              </Link>
              {" "}
              — Tesla has not publicly unveiled Gen 3. It said in October 2026 that Fremont production had begun, and it has not published a consumer price.
            </>,
            <>
              <Link href="/apple-vision-pro-2-article" className={link}>
                Has Apple announced Vision Pro 2?
              </Link>
              {" "}
              — No. The headset Apple sells now is Vision Pro with the M5 chip, announced in October 2025.
            </>,
          ],
        },
        {
          heading: "Buying guides if you came here to shop",
          body: [
            <>
              If you wanted a product, not a timeline, start with the{" "}
              <Link href="/best-phones-2026" className={link}>
                best phones of 2026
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
              <Link href="/cyber-monday-deals" className={link}>
                holiday tech deals and gifts
              </Link>
              .
            </>,
          ],
        },
      ]}
      faqTitle="About these explainers"
      faq={[
        {
          q: "Are these product reviews?",
          a: "No. They are status pages. We do not give ratings, and we do not invent prices or launch dates.",
        },
        {
          q: "How often are they updated?",
          a: "When a company or standards body makes a public change that affects the answer. Each page shows the date it was last updated.",
        },
      ]}
      products={[]}
    />
  );
}
