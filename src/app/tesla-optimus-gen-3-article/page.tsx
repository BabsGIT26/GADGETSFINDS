import type { Metadata } from "next";
import Link from "next/link";
import ProductArticle from "@/components/common/ProductArticle";
import { pageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/tesla-optimus-gen-3-article";
const SEO_TITLE = "Tesla Optimus Gen 3: What's Known in 2026";
const TITLE = "Tesla Optimus Gen 3: What Is Confirmed as of December 2026";
const DESCRIPTION =
  "Tesla has not publicly unveiled Optimus Gen 3 as of mid-December 2026. Here is what it has said about production, a demo and sales, and what is still unconfirmed.";

export const metadata: Metadata = { robots: { index: false, follow: true }, ...pageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "gadget",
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
      topics={[]}
      topCta={false}
      labels={{ why: "Why this page is a timeline", skip: "Come back later if", bestFor: "For" }}
      answer="Short answer, as of mid-December 2026: no. Tesla hasn't shown Optimus Gen 3 (also called V3) in public, there's no consumer price, no order page and no official spec sheet. What has happened is a production start at Fremont and a lot of promises. I've kept this page to what Tesla and named news outlets have actually said, and I'll flag where something is only a target."
      image={{ src: illustrationPath("gadget"), alt: "Illustration for a Tesla Optimus Gen 3 status guide", tight: true }}
      bestFor="a dated status check, not a review and not a way to order a robot"
      glance={[
        ["Public Gen 3 unveil", "Not yet, as of mid-December 2026"],
        ["Consumer price or preorder", "None published"],
        ["Fremont production", "Tesla's Q3 letter (Oct. 21, 2026) says production began; Musk called it early"],
        ["Scale goal", "Musk's target, not a commitment: robots at volume around the end of 2027"],
        ["Official Gen 3 spec sheet", "Not published"],
      ]}
      why={[
        "Tesla set its own deadline. In its January 2026 earnings materials it said a third-generation Optimus \"meant for mass production\" would be unveiled in the first quarter. The Verge reported that on January 28, 2026. The quarter ended without an unveil, and that missed date is the most useful thing to remember when you read any new Optimus headline.",
        "I haven't seen an Optimus robot in person, so nothing here is a personal impression. It's a record of public statements.",
      ]}
      skip={[
        "You want to know what it costs or when you can order one. Nobody outside Tesla can answer that yet, and I won't guess a number.",
        "You want a spec comparison against other humanoid robots. Tesla hasn't released Gen 3 specs I can cite.",
      ]}
      sections={[
        {
          heading: "January: the promise",
          body: [
            <>
              The Verge's recap of Tesla's earnings materials says the company described Gen 3 as including &ldquo;major upgrades from version 2.5, including our latest hand design,&rdquo; and said a first production line would start before the end of 2026. Tesla was also planning for eventual capacity of one million robots a year. Here's{" "}
              <a href="https://www.theverge.com/transportation/869746/tesla-optimus-gen-3-q1-2026-earnings" className={link} rel="noopener noreferrer" target="_blank">
                The Verge's January 28, 2026 article
              </a>
              .
            </>,
            "Worth knowing: the same piece notes Musk had earlier predicted 5,000 robots in 2025, which The Verge called unlikely to have been met. Past targets are part of the context here.",
          ],
        },
        {
          heading: "October: production starts, with caveats",
          body: [
            <>
              TechCrunch reported on October 21, 2026 that Tesla had started Optimus production at Fremont, in space once used for cars. Tesla's Q3 shareholder letter called the output &ldquo;the first production-quality bots that we have manufactured,&rdquo; while saying it would keep iterating on the hardware and process. Read{" "}
              <a href="https://techcrunch.com/2026/10/21/tesla-stars-optimus-robot-production-in-california-as-profit-falls-43/" className={link} rel="noopener noreferrer" target="_blank">
                TechCrunch's report
              </a>{" "}
              for the earnings context, and{" "}
              <a href="https://www.theverge.com/tech/1016492/tesla-optimus-robots-production-musk-q3-earnings" className={link} rel="noopener noreferrer" target="_blank">
                The Verge's
              </a>{" "}
              for another angle.
            </>,
            "On the call Musk said he considered it early production and that the ramp would be slow and \"somewhat bumpy.\" He also said there were still design tweaks needed so the robot is safe and doesn't wear out after a month, and that there was a lot of AI work left for open-ended tasks. TechCrunch notes he nonetheless claimed Tesla could build 20,000 a week by the end of 2027.",
            "Those are a CEO's goals. They aren't a published order form. And Tesla's letter didn't tell us how many robots it had built or whether those first units are the final Gen 3 design.",
          ],
        },
        {
          heading: "December: the shareholder meeting came and went",
          body: [
            <>
              Per a Yahoo Finance report dated December 4, 2026, shareholders left Tesla's December 3 annual meeting without seeing V3 or getting a reveal date, roughly eight months after the company's own target. The Tesla News Wire's{" "}
              <a href="https://teslanewswire.com/optimus-tracker" className={link} rel="noopener noreferrer" target="_blank">
                Optimus tracker
              </a>{" "}
              says Tesla posted on X that its Fremont Optimus line is &ldquo;installed &amp; commissioned (1M/year),&rdquo; and notes that this is designed capacity, not output.
            </>,
            "Tesla News Wire's December 11 summary adds that Musk talked about a useful robot made at scale around Q4 2027, said Tesla would probably rent robots rather than sell them, and had answered no in October when asked whether orders would open in December. I'm treating all of that as secondhand reporting of Musk's comments, not as Tesla policy.",
            "My read: Tesla is spending its credibility on the manufacturing story while the product itself stays hidden. Until there's a public demo, I'd treat the dates as aspirations.",
          ],
        },
        {
          heading: "Naming confusion",
          body: [
            "You'll see Optimus 3, Gen 3 and V3 used interchangeably. Older coverage sometimes called earlier hand upgrades on existing bodies \"Gen 3\". If a site shows a spec table or a price, ask whether Tesla published it. So far it hasn't.",
          ],
        },
        {
          heading: "Related reading",
          body: [
            <>
              For other 2026 explainers, see the{" "}
              <Link href="/tech-trends-2026" className={link}>
                tech trends hub
              </Link>
              , the piece on{" "}
              <Link href="/tech-trends-2026/6g-networks-begin-global-rollout" className={link}>
                when 6G may arrive
              </Link>
              , and{" "}
              <Link href="/apple-vision-pro-2-article" className={link}>
                whether Apple has announced a Vision Pro 2
              </Link>
              .
            </>,
          ],
        },
      ]}
      faqTitle="Optimus questions people ask"
      faq={[
        {
          q: "Has Tesla shown Gen 3 yet?",
          a: "Not publicly. The January 2026 plan was a first-quarter unveil, and reporting on the December 3 shareholder meeting says it passed without a reveal or a date.",
        },
        {
          q: "Is Tesla building Optimus now?",
          a: "Its Q3 letter says production started at Fremont. It also said the hardware and process will keep changing, and Musk called the ramp early and slow.",
        },
        {
          q: "Can I buy one?",
          a: "There's no consumer price or order page. Per Tesla News Wire's summary, Musk has said Tesla will probably rent them rather than sell, but that's a comment, not an offer.",
        },
        {
          q: "Are Gen 3, Optimus 3 and V3 the same thing?",
          a: "In current coverage they generally mean the planned redesign. Tesla hasn't published a final spec sheet to confirm the naming.",
        },
      ]}
      products={[]}
    />
  );
}
