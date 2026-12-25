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
  return { ...(await amazonPageMetadata({
  path: PATH,
  title: SEO_TITLE,
  description: DESCRIPTION,
  kind: "gadget",
})), robots: { index: false, follow: true } };
}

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
      labels={{ why: "Why the headlines confuse people", skip: "You're in the wrong place if", bestFor: "For" }}
      answer="Not in 2026, and probably not in 2027 or 2028 either. There's no 6G network you can sign up for. The first 6G standard, 3GPP Release 21, isn't scheduled to freeze until December 2028 (Stage 3), with the last pieces in March 2029. The industry's own target for first commercial systems is 2029 onward, which Qualcomm and a long list of partners put in writing in March 2026."
      image={{
        src: illustrationPath("gadget"),
        alt: "Samsung Galaxy S26 Ultra, a current phone that uses today's 5G networks",
        tight: true,
        asin: "B0G4SWDH8P",
        caption: "A current 5G phone from our 2026 phone guide. Consumer 6G phones are not for sale yet.",
      }}
      bestFor="a dated, sourced answer on when 6G might launch, not a product to buy today"
      glance={[
        ["Commercial 6G in 2026?", "No"],
        ["First normative 6G spec", "3GPP Release 21"],
        ["Release 21 Stage 3 freeze", "December 2028 (timeline agreed June 2026)"],
        ["ASN.1 / OpenAPI freeze", "March 2029"],
        ["ITU framework", "IMT-2030, Recommendation ITU-R M.2160 (Nov. 2023)"],
        ["Industry target", "Commercial systems from 2029 onward (Qualcomm-led coalition)"],
      ]}
      why={[
        "Search 6G and you'll find stories about trials, lab demos and spectrum auctions with the word \"rollout\" stuck on top. Those are research milestones. Nobody is switching on a 6G network for the public this year.",
        "I'm not an engineer and I haven't visited a lab. Everything below comes from 3GPP's own pages, the ITU, Qualcomm's press release and trade coverage, and I link to them. Dates in standards work slip, so treat any single year as a target.",
      ]}
      skip={[
        <>
          You want to buy a phone or plan this week. A current 5G phone is the only kind there is. Start with the{" "}
          <Link href="/best-phones-2026" className={link}>
            2026 phone buying guide
          </Link>
          .
        </>,
        "You're hoping I'll name which country or company wins. I can't, and the standards process hasn't decided either.",
      ]}
      sections={[
        {
          heading: "Where 6G is today",
          body: [
            "It's in the standards phase. The ITU published its IMT-2030 framework (Recommendation M.2160, approved November 2023), which lists the kinds of use it wants 6G to cover: immersive communication, massive communication, hyper-reliable low-latency communication, ubiquitous connectivity, AI and communication, and integrated sensing and communication. Companies in 3GPP are now turning those goals into actual specifications.",
            "5G went through the same stage. Years passed between the first standard and anything most people could use, and the early service was patchy. I'd expect the same here.",
          ],
        },
        {
          heading: "The dates that matter",
          bullets: [
            <>
              3GPP calls Release 21 the first normative 6G release. Per its{" "}
              <a href="https://www.3gpp.org/specifications-technologies/releases/release-21" className={link} rel="noopener noreferrer" target="_blank">
                Release 21 page
              </a>
              , the June 2026 plenary agreed: package approval and Stage 1 freeze in March 2027, Stage 2 in June 2028, Stage 3 in December 2028, ASN.1 and OpenAPI in March 2029.
            </>,
            <>
              The ITU's{" "}
              <a href="https://www.itu.int/rec/R-REC-M.2160" className={link} rel="noopener noreferrer" target="_blank">
                M.2160
              </a>{" "}
              is the framework. An IEEE ComSoc summary of the ITU timeline says technology proposals start with a WP 5D meeting planned for February 2027, with a submission deadline ahead of the February 2029 meeting.
            </>,
            "Qualcomm's March 2, 2026 announcement at MWC Barcelona named a coalition (including Ericsson, Nokia, Samsung, T-Mobile, Google and others) aiming at commercial 6G systems from 2029 onward. Qualcomm CEO Cristiano Amon's post about it mentions pre-commercial demonstrations in 2028.",
          ],
        },
        {
          heading: "So when is the first network?",
          body: [
            "My reading: a first commercial launch is realistic around 2029 to 2030 in a handful of places, with broader coverage after that. A 2029 launch means standards done and equipment ready, and that's very quick by historical standards, so I'd bet on the later end.",
            <>
              Meanwhile the phones you can buy run on today's networks. If you're shopping, the{" "}
              <Link href="/best-phones-2026" className={link}>
                2026 phone buying guide
              </Link>{" "}
              is the right place.
            </>,
          ],
        },
        {
          heading: "Who's ahead?",
          body: [
            "Ignore anyone who says they know. Research is going on in China, South Korea, Japan, the United States and Europe, and testbeds and government funding are real. But the radio interface will be a global standard, and leading a testbed announcement isn't the same as leading a market. Also watch out for stories that mix 5G rollout news into a 6G headline. The 5G build-out is still going.",
          ],
        },
        {
          id: "shop-for-todays-connection",
          heading: "Shop for today's connection",
          body: [
            <>
              No 6G phones or routers exist. For a phone, see the{" "}
              <Link href="/best-phones-2026" className={link}>
                2026 phone buying guide
              </Link>
              , or the{" "}
              <Link href="/best-foldable-phones-2026" className={link}>
                foldable phones guide
              </Link>{" "}
              if you want a folding screen.
            </>,
            <>
              For better Wi-Fi at home, the{" "}
              <Link href="/best-mesh-wifi-systems-2026" className={link}>
                mesh Wi-Fi guide
              </Link>{" "}
              compares eero and TP-Link Deco kits. If you need internet in a van, cabin or as a backup, the{" "}
              <Link href="/starlink-mini-kit" className={link}>
                Starlink Mini kit
              </Link>{" "}
              article covers a portable satellite dish with a built-in router. More status pages live on the{" "}
              <Link href="/tech-trends-2026" className={link}>
                tech trends hub
              </Link>
              , including{" "}
              <Link href="/tesla-optimus-gen-3-article" className={link}>
                Tesla Optimus Gen 3
              </Link>{" "}
              and{" "}
              <Link href="/apple-vision-pro-2-article" className={link}>
                Vision Pro 2
              </Link>
              .
            </>,
          ],
        },
        {
          heading: "Sources",
          body: [
            <>
              3GPP,{" "}
              <a href="https://www.3gpp.org/specifications-technologies/releases/release-21" className={link} rel="noopener noreferrer" target="_blank">
                Release 21
              </a>
              ; ITU-R,{" "}
              <a href="https://www.itu.int/rec/R-REC-M.2160" className={link} rel="noopener noreferrer" target="_blank">
                M.2160
              </a>
              ; Qualcomm's March 2, 2026 press release; IEEE ComSoc Technology Blog's October 2026 summary of the ITU-R WP5D and 3GPP schedules.
            </>,
          ],
        },
      ]}
      faqTitle="6G quick answers"
      faq={[
        {
          q: "Is 6G live anywhere?",
          a: "No. What exists are research programs, testbeds and standards work. A headline that says 6G is rolling out is almost always about one of those.",
        },
        {
          q: "When is it expected to launch commercially?",
          a: "Industry targets say 2029 onward, after 3GPP's Release 21 freezes in late 2028 and early 2029. Plans can slip, and launch years will differ by country and operator.",
        },
        {
          q: "Will my 2026 phone get 6G?",
          a: "No. 6G needs new radios and new network equipment. Today's phones are built for 5G.",
        },
        {
          q: "Will 6G replace 5G overnight?",
          a: "Unlikely. 5G took years to spread after launch, and 3GPP's Release 21 covers both 5G-Advanced and 6G work, so the two will overlap.",
        },
      ]}
      products={[]}
    />
  );
}
