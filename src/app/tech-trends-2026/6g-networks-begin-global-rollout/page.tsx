import type { Metadata } from "next";
import Link from "next/link";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/tech-trends-2026/6g-networks-begin-global-rollout";
const SEO_TITLE = "When Will 6G Arrive? What's Known in 2026";
const TITLE = "When Will the First Commercial 6G Network Arrive?";
const DESCRIPTION =
  "6G is not a commercial service in 2026. This explainer covers the 3GPP Release 21 and ITU IMT-2030 timeline, trials, and when the first networks are expected.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "gadget",
});
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Tech explainers"
      title={TITLE}
      description={DESCRIPTION}
      updated="November 30, 2026"
      showSourceNote={false}
      topics={[]}
      answer="You cannot subscribe to a commercial 6G network in 2026. The standards are still being written. 3GPP's first normative 6G release (Release 21) is scheduled to freeze in late 2028, with code and API freeze in March 2029. The ITU's IMT-2030 process aims to finish initial standardization by 2030, and operators and vendors generally point to the first commercial systems around 2029 or 2030."
      image={{
        src: illustrationPath("gadget"),
        alt: "Samsung Galaxy S26 Ultra, a current phone that uses today's 5G networks",
        tight: true,
        asin: "B0G4SWDH8P",
        caption: "A current 5G phone from our 2026 phone guide. Consumer 6G phones are not for sale yet.",
      }}
      bestFor="Readers who want a dated, sourced answer to when 6G might launch, not a product to buy today"
      glance={[
        ["Commercial 6G in 2026?", "No"],
        ["First normative 6G spec", "3GPP Release 21"],
        ["Rel-21 Stage 3 freeze", "December 2028 (agreed June 2026)"],
        ["Rel-21 ASN.1 / OpenAPI freeze", "March 2029"],
        ["ITU framework", "IMT-2030 (Recommendation ITU-R M.2160)"],
        ["Typical commercial window", "From 2029, broader deployments around 2030"],
      ]}
      why={[
        "Search results still treat 6G as if it were rolling out now. Most of those headlines describe research programs, testbeds, or spectrum work, not a public network you can join. This page separates official timelines from marketing language.",
        "We did not test radios or visit labs. Dates and requirements below come from 3GPP, the ITU, and public industry statements, with links in the sources section. Timelines can slip.",
      ]}
      skip={[
        <>
          You want a phone, hotspot, or plan to buy this week. Shop for a current 5G device instead — start with our{" "}
          <Link href="/best-phones-2026" className={link}>
            2026 phone buying guide
          </Link>
          . 6G handsets are not a consumer product yet.
        </>,
        "You need a predicted winner among countries or vendors. That is not something the standards process has decided, and we will not invent one.",
      ]}
      sections={[
        {
          heading: "What people mean by a 6G rollout",
          body: [
            "A global rollout is not one switch that flips. In mobile networks, research, radio trials, standard freezes, early operator launches, and mass coverage happen years apart. 5G followed the same pattern: early launches in a few cities, then years of densification.",
            "In 2026, 6G is in the standards and research phase. ITU-R has published the IMT-2030 framework, including usage scenarios such as immersive communication, hyper-reliable low-latency communication, massive communication, ubiquitous connectivity, AI and communication, and integrated sensing and communication. 3GPP is turning those high-level goals into an implementable system. That is progress, but it is not a consumer network.",
          ],
        },
        {
          heading: "The official standards timeline",
          body: [
            <>
              3GPP describes Release 21 as the first normative 6G release, while Release 20 remains a study phase for foundational 6G work. At the June 2026 plenaries (TSGs#112), 3GPP agreed this Release 21 timetable: package approval and Stage 1 freeze in March 2027, Stage 2 freeze in June 2028, Stage 3 freeze in December 2028, and ASN.1/OpenAPI freeze in March 2029. See{" "}
              <a href="https://www.3gpp.org/specifications-technologies/releases/release-21" className={link} rel="noopener noreferrer" target="_blank">
                3GPP's Release 21 page
              </a>
              .
            </>,
            <>
              The ITU's Recommendation ITU-R M.2160 (November 2023) sets the IMT-2030 framework. ITU plans to complete its initial IMT-2030 standardization process no later than 2030, so that member countries can begin deployments from 2030 onward. Candidate radio-interface submissions are expected in a later window (industry coverage places that work between 2027 and 2029). The recommendation is published on the{" "}
              <a href="https://www.itu.int/rec/R-REC-M.2160" className={link} rel="noopener noreferrer" target="_blank">
                ITU site
              </a>
              .
            </>,
            <>
              In March 2026, Qualcomm and other industry participants publicly committed to a trajectory toward commercialization starting from 2029. That is a vendor and industry target, not a guarantee that your city will have coverage that year. Ericsson and other vendors have similarly talked about initial deployments around 2030.
            </>,
          ],
        },
        {
          heading: "When will we see the first commercial 6G network?",
          body: [
            "If “commercial” means a carrier selling a 6G service to customers, the honest answer as of November 29, 2026 is: not this year, and not in the official standards until Release 21 is finished in early 2029. First commercial systems are widely discussed for 2029 or 2030, with broader coverage later.",
            "Trials can happen earlier. Coverage of the standards process has noted that the 2028 Summer Olympics in Los Angeles (July 14–30) may be used as a high-profile trial window. A trial at an event is not the same as a nationwide or even city-wide commercial launch.",
            <>
              How 6G will evolve from 5G, in practical terms, is still being specified. The industry case often cited for the first years is not only new consumer features, but carrying more traffic at a lower cost per bit, reusing 5G standalone and core investments, and adding capabilities such as sensing only where they are ready. Many early 6G radios, if the historical pattern holds, will appear first as upgrades in existing 5G markets rather than as a brand-new network in places that still lack good 5G. Until then, the phones you can actually buy run on today's networks; we compare current models in our{" "}
              <Link href="/best-phones-2026" className={link}>
                2026 phone buying guide
              </Link>
              .
            </>,
          ],
        },
        {
          heading: "Who will lead 6G?",
          body: [
            "Nobody can honestly name a winner in 2026. The radio interface will be a global standard through 3GPP and the ITU, and research programs exist in many places, including China, South Korea, Japan, the United States, and Europe. Testbeds and government funding announcements are real, but they are not the same as a commercial lead.",
            "Be careful with search queries that append site: operators or mix 5G rollout stories into a 6G headline. A worldwide 5G rollout is still underway. That progress does not mean 6G is in public service.",
          ],
        },
        {
          id: "shop-for-todays-connection",
          heading: "Shop for today's connection",
          body: [
            <>
              There is no consumer 6G phone or 6G home router to buy in 2026. If you need a phone that works on the networks that exist now, start with our{" "}
              <Link href="/best-phones-2026" className={link}>
                2026 phone buying guide
              </Link>
              , which compares current iPhone and Android models. Foldable phones are covered separately in our{" "}
              <Link href="/best-foldable-phones-2026" className={link}>
                foldable phones guide
              </Link>
              .
            </>,
            <>
              For a whole-home Wi-Fi upgrade on the connection you already have, see our{" "}
              <Link href="/best-mesh-wifi-systems-2026" className={link}>
                mesh Wi-Fi systems guide
              </Link>
              , which compares eero and TP-Link Deco kits. If you need internet that travels — an RV, a cabin, or backup when the home connection fails — see the{" "}
              <Link href="/starlink-mini-kit" className={link}>
                Starlink Mini kit
              </Link>{" "}
              article, about a portable satellite terminal with a built-in Wi-Fi router, not a home mesh system. For other 2026 technology status checks, see the{" "}
              <Link href="/tech-trends-2026" className={link}>
                tech trends hub
              </Link>
              .
            </>,
          ],
        },
        {
          heading: "Sources and related reading",
          body: [
            <>
              Primary sources:{" "}
              <a href="https://www.3gpp.org/specifications-technologies/releases/release-21" className={link} rel="noopener noreferrer" target="_blank">
                3GPP Release 21
              </a>
              ,{" "}
              <a href="https://www.itu.int/rec/R-REC-M.2160" className={link} rel="noopener noreferrer" target="_blank">
                ITU-R M.2160
              </a>
              , and Qualcomm's March 2026 note on a commercialization trajectory from 2029. Industry explainers such as RCR Wireless (August 31, 2026) summarize the same dates; we used them to cross-check, not as a substitute for the standards pages.
            </>,
            <>
              This article sits in our{" "}
              <Link href="/tech-trends-2026" className={link}>
                2026 tech trends
              </Link>{" "}
              collection, alongside status pages for{" "}
              <Link href="/tesla-optimus-gen-3-article" className={link}>
                Tesla Optimus Gen 3
              </Link>{" "}
              and{" "}
              <Link href="/apple-vision-pro-2-article" className={link}>
                Vision Pro 2
              </Link>
              . For phones, a related connection page, and the trends hub, see{" "}
              <Link href="#shop-for-todays-connection" className={link}>
                Shop for today's connection
              </Link>
              {" "}
              above.
            </>,
          ],
        },
      ]}
      faqTitle="6G questions"
      faq={[
        {
          q: "When will we see the first commercial 6G network?",
          a: "Not in 2026. 3GPP's first normative 6G specifications (Release 21) are scheduled to freeze in December 2028, with code and API freeze in March 2029. Industry statements generally point to initial commercial systems from 2029, with broader deployments around 2030.",
        },
        {
          q: "When will 6G be commercialized?",
          a: "The working window is 2029 to 2030 for early commercial systems, after the Release 21 freeze. Exact launch years will vary by country and operator, and they can slip.",
        },
        {
          q: "Is there a 6G network anywhere in the world in 2026?",
          a: "There is no commercial 6G service for the public in 2026. What exists are research programs, testbeds, and standards work. Headlines about a “rollout” this year almost always mean that research or spectrum work, not a network you can join.",
        },
        {
          q: "How will 6G evolve from 5G?",
          a: "The ITU IMT-2030 framework describes new usage scenarios, including tighter ties to AI and integrated sensing, on top of faster and more efficient connectivity. The exact radio design is still in 3GPP studies and then Release 21. Early deployments are expected to build on 5G standalone networks rather than replace them overnight.",
        },
        {
          q: "Who will be the leader in 6G?",
          a: "That is not decided. 6G is being specified as a global standard. Many countries and vendors are funding research. Naming a leader from testbed announcements would be speculation.",
        },
      ]}
      products={[]}
    />
  );
}
