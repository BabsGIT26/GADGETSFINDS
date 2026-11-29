import type { Metadata } from "next";
import Link from "next/link";
import ProductArticle from "@/components/common/ProductArticle";
import { pageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/tesla-optimus-gen-3-article";
const SEO_TITLE = "Tesla Optimus Gen 3: What's Known in 2026";
const TITLE = "Tesla Optimus Gen 3: What Is Confirmed as of November 2026";
const DESCRIPTION =
  "Tesla has not publicly unveiled Optimus Gen 3 as of late 2026. Here is what it has said about production, a demo, and sales — and what is still unconfirmed.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "gadget",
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
      answer="As of November 29, 2026, Tesla has not publicly unveiled Optimus Gen 3 or published a consumer price, preorder, or official spec sheet for that generation. In its third-quarter 2026 update (October 21), Tesla said Optimus production had begun on a high-volume line in Fremont, California, and called the units its first production-quality bots, while also saying the hardware and process would keep changing. Elon Musk has described that ramp as early and uneven, and has talked about selling robots to outside companies around the end of 2027."
      image={{ src: illustrationPath("gadget"), alt: "Illustration for a Tesla Optimus Gen 3 status guide", tight: true }}
      bestFor="Readers who want a dated status check, not a review or a way to order a robot"
      glance={[
        ["Public Gen 3 unveil", "Not yet, as of November 29, 2026"],
        ["Consumer price or preorder", "None published"],
        ["Fremont production", "Tesla said production began; Q3 2026 letter calls it an early ramp"],
        ["Outside-company sales (Musk)", "Discussed around the end of 2027, not guaranteed"],
        ["Official spec sheet for Gen 3", "Not published"],
      ]}
      why={[
        "Tesla first said a production-ready third-generation Optimus, including a new hand design, would be unveiled in the first quarter of 2026. That window passed without a public reveal. Later comments moved the goalposts toward a later demo. This page tracks what the company has actually said, and stops there.",
        "We have not seen, used, or measured an Optimus robot. Nothing here is a hands-on review or a rating.",
      ]}
      skip={[
        "You want to place an order. Tesla has not published a way for consumers to buy Optimus, and we will not invent a price.",
        "You want a full spec comparison versus other humanoid robots. Tesla has not released a Gen 3 spec sheet we can cite.",
      ]}
      sections={[
        {
          heading: "What Tesla said in early 2026",
          body: [
            <>
              In its late-January 2026 earnings materials, Tesla said a third-generation Optimus “meant for mass production” would be unveiled in the first quarter of 2026, with major upgrades from version 2.5, including a new hand design, and that it was preparing a first production line to start before the end of 2026. Contemporary reporting of that call is in{" "}
              <a href="https://www.theverge.com/transportation/869746/tesla-optimus-gen-3-q1-2026-earnings" className={link} rel="noopener noreferrer" target="_blank">
                The Verge's January 28, 2026 recap
              </a>
              .
            </>,
            "The first-quarter unveil did not happen. Later comments from Musk described the robot as still needing finishing work before it was ready to be shown. Treat any photo labeled “Optimus Gen 3” from trade shows or social posts with care: older Optimus hardware has been exhibited while a ground-up redesign was still unshown.",
          ],
        },
        {
          heading: "What the October 2026 production announcement actually said",
          body: [
            <>
              On October 21, 2026, Tesla's third-quarter shareholder letter said Optimus production had begun at Fremont, in space previously used for vehicles, and that the bots coming off the line were the first production-quality units Tesla had manufactured. It also said Tesla would keep iterating on the hardware and the process. Coverage of the letter and the earnings call is in{" "}
              <a href="https://techcrunch.com/2026/10/21/tesla-stars-optimus-robot-production-in-california-as-profit-falls-43/" className={link} rel="noopener noreferrer" target="_blank">
                TechCrunch
              </a>{" "}
              and{" "}
              <a href="https://www.theverge.com/tech/1016492/tesla-optimus-robots-production-musk-q3-earnings" className={link} rel="noopener noreferrer" target="_blank">
                The Verge
              </a>
              .
            </>,
            "On the call, Musk called this early production and said the ramp would be slow and “somewhat bumpy.” He said the design still needed work so a robot would be safe, reliable, and durable, and that a lot of work remained on the AI for open-ended tasks. He has talked about a much higher production rate later and about delivering robots to outside companies around the end of 2027. Those are goals, not a published order form or a contract Tesla has shown the public.",
            "Tesla did not, in that update, publish how many robots it had built, a complete task list they can do without a human in the loop, or a confirmation that the first Fremont units are the final Gen 3 design. Until Tesla says so clearly, it is safer not to assume they are.",
          ],
        },
        {
          heading: "What is still unconfirmed",
          body: [
            "There is still no official Gen 3 reveal event, no Tesla product page with a price, and no consumer preorder. Musk has also talked about releasing a capability video rather than a canned demo; as of this update we are not treating social clips or shareholder-meeting footage as that demo.",
            "Older coverage sometimes used “Gen 3” for earlier hand upgrades on previous Optimus bodies. Since mid-2025, Optimus 3, Optimus Gen 3, and Optimus V3 have generally referred to a fuller redesign. If a site shows a detailed spec table or a price in 2026, ask whether Tesla itself published those numbers.",
          ],
        },
        {
          heading: "Related reading",
          body: [
            <>
              For other 2026 status explainers, see our{" "}
              <Link href="/tech-trends-2026" className={link}>
                tech trends hub
              </Link>
              ,{" "}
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
      faqTitle="Optimus Gen 3 questions"
      faq={[
        {
          q: "Has Tesla unveiled Optimus Gen 3?",
          a: "Not publicly, as of November 29, 2026. Tesla said in January 2026 that a production-ready third generation would be unveiled in the first quarter, but that window passed. Later comments pointed to a later demo or video.",
        },
        {
          q: "Is Tesla already building Optimus robots?",
          a: "Tesla said in its October 21, 2026 shareholder letter that production had begun on a Fremont line and called the units its first production-quality bots. It also said the hardware and manufacturing process would keep changing, and Musk described the ramp as early.",
        },
        {
          q: "Can I buy an Optimus Gen 3?",
          a: "No public consumer price or order page exists as of this update. Musk has talked about selling robots to outside companies around the end of 2027. That is not a confirmed ship date for households.",
        },
        {
          q: "Are Optimus Gen 3, Optimus 3, and Optimus V3 different robots?",
          a: "In current coverage they usually name the same planned redesign. Older articles sometimes used “Gen 3” for earlier hand upgrades. Tesla has not published a final Gen 3 spec sheet that settles the naming.",
        },
      ]}
      products={[]}
    />
  );
}
