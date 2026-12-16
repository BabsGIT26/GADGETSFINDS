import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-mesh-wifi-systems-2026";
const SEO_TITLE = "Best Mesh Wi-Fi Systems 2026: Tenda Nova MW6, MX12 and ME3 Pro";
const TITLE = "Best Mesh Wi-Fi Systems in 2026";
const DESCRIPTION =
  "Mesh Wi-Fi systems in 2026 from Tenda: the Nova MW6, the Wi-Fi 6 MX12 and the Wi-Fi 7 ME3 Pro, compared by Wi-Fi generation, coverage claims and ports. Check today's price.";
const IMG = illustrationPath("smart-home");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "smart-home" });
}

const products: RoundupProduct[] = [
  {
    id: "tenda-nova-mw6",
    name: "Tenda Nova MW6",
    label: "Best basic mesh",
    asin: "AE-TENDA-MW6",
    url: ali("AE-TENDA-MW6"),
    why: "A simple Wi-Fi 5 mesh for a small or mid-sized home, with clear limits on speed.",
    specs: [
      ["Wi-Fi", "Wi-Fi 5 (802.11ac), AC1200, dual-band"],
      ["Coverage (Tenda, pair)", "Up to 4,000 sq ft"],
      ["Ports", "1 WAN and 1 LAN, gigabit"],
    ],
    body: [
      "Tom's Guide says the MW6 can fill a small to mid-sized home with Wi-Fi, but its speeds won't set any records. In its test the pair reached 277.1 Mbps at 15 feet, and the two-pack it looked at wasn't enough to fill a 3,500 square foot house, leaving some far corners without a signal.",
      "Digital Citizen found download speeds decent but not the fastest, and criticised bandwidth management that briefly disconnected clients. It also complained that the Tenda WiFi app asked for phone permissions it shouldn't need.",
      "This is an older Wi-Fi 5 system. It makes sense for a modest home with a modest internet plan, and less sense if you pay for fast fibre.",
    ],
    cons: [
      "Wi-Fi 5, slower than newer systems",
      "App permissions criticised by Digital Citizen",
    ],
    skip: "you have a large house or a fast internet plan.",
  },
  {
    id: "tenda-mx12",
    name: "Tenda Nova MX12",
    label: "Best Wi-Fi 6 mesh",
    asin: "AE-TENDA-MX12",
    url: ali("AE-TENDA-MX12"),
    why: "An AX3000 Wi-Fi 6 mesh with a quad-core processor and a large coverage claim for the 3-pack.",
    specs: [
      ["Wi-Fi", "Wi-Fi 6, AX3000, dual-band"],
      ["Coverage (Tenda, 3-pack)", "Up to 7,000 sq ft"],
      ["Processor", "Quad-core 1.7GHz Broadcom"],
    ],
    body: [
      "Tenda describes the Nova MX12 as an AX3000 whole-home mesh Wi-Fi 6 system and claims coverage of up to 7,000 square feet. MiniPCReviewer says the AX3000 radios deliver strong real-world 5GHz throughput and reliable 2.4GHz throughput for streaming and gaming at short to moderate distances, and that the 1.7GHz quad-core processor keeps latency low under load.",
      "The same review says the 3-pack supports 160+ devices. Coverage claims are the maker's estimates, and walls and floors matter more than the number on the box.",
    ],
    cons: [
      "Coverage figures are maker estimates",
    ],
    skip: "you want Wi-Fi 7 features.",
  },
  {
    id: "tenda-me3-pro",
    name: "Tenda ME3 Pro",
    label: "Best Wi-Fi 7 mesh",
    asin: "AE-TENDA-ME3-PRO",
    url: ali("AE-TENDA-ME3-PRO"),
    why: "A dual-band Wi-Fi 7 mesh with MLO, for homes with newer devices.",
    specs: [
      ["Wi-Fi", "Wi-Fi 7, BE3600, dual-band"],
      ["Ports", "3 x 1 Gbps (MiniPCReviewer, 1-pack)"],
      ["Coverage (MiniPCReviewer, 1-pack)", "Up to about 3,800 sq ft"],
      ["Extras", "MLO, 4K-QAM"],
    ],
    body: [
      "MiniPCReviewer describes lively Wi-Fi 7 performance from the ME3 Pro and a compact design. It lists up to 3.6 Gbps aggregate speed, MLO and 4K-QAM, three 1 Gbps ports and support for 160+ devices.",
      "The same review notes that a single unit covers up to about 3,800 square feet only in ideal conditions, and that real homes often need extra units. Check the pack size on the listing before ordering.",
      "Wi-Fi 7 features only help if your devices support them.",
    ],
    cons: [
      "Gigabit ports only, per MiniPCReviewer",
      "Benefits depend on Wi-Fi 7 client devices",
    ],
    skip: "none of your devices support Wi-Fi 7 and your plan is under a gigabit.",
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Networking"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most homes the Tenda Nova MX12 is the mesh to look at: Wi-Fi 6, AX3000 and a large coverage claim for the 3-pack. The ME3 Pro is the Wi-Fi 7 option, and the Nova MW6 is a basic Wi-Fi 5 mesh for a small home."
      intro={[
        "This guide used to compare Amazon eero and TP-Link Deco systems. eero is an Amazon product, and I found no genuine brand-store listing for the Deco BE23 on AliExpress, so it now covers Tenda mesh systems sold by Tenda's own store there.",
        "I haven't used these systems. Details come from Tom's Guide, Digital Citizen, MiniPCReviewer and Tenda, and I name the source where it matters.",
      ]}
      hero={{ src: IMG, alt: "Mesh Wi-Fi buying guide" }}
      tableTitle="Three Tenda mesh systems compared"
      tableColumns={["Wi-Fi"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "The short answer",
        why: "My read",
        skip: "Not for you if",
        verdict: "If I had to choose",
        method: "Where the details come from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          I kept only mesh systems sold by Tenda's own store on AliExpress. Details come from the reviews and maker pages named in each section. All of it is desk research. More on the process is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "wifi-generations",
          heading: "Wi-Fi 5, Wi-Fi 6 or Wi-Fi 7?",
          body: [
            "A typical internet plan, 4K streaming and a normal pile of phones and laptops are fine on Wi-Fi 5 or Wi-Fi 6. Wi-Fi 7 starts to pay off when your plan is faster than 1 Gbps or you own Wi-Fi 7 devices. Coverage numbers on the box are the maker's estimates. Walls, floors and where you put the first unit matter more.",
          ],
        },
        {
          id: "related-guides",
          heading: "If you need internet away from home",
          body: [
            <>
              Wi-Fi that travels, like an RV or a cabin, is a different job. My{" "}
              <Link href="/starlink-mini-kit" className={link}>
                Starlink Mini kit
              </Link>{" "}
              guide covers a portable satellite terminal with a built-in router. It isn't a whole-home mesh.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Choosing by your plan and your house",
        points: [
          { title: "Your internet speed", body: "Around a few hundred Mbps: the MW6 can be enough. Faster plans: look at the Wi-Fi 6 MX12 or the Wi-Fi 7 ME3 Pro." },
          { title: "Pack size", body: "Check whether the listing is a 1-pack, 2-pack or 3-pack. Coverage claims depend on it." },
          { title: "Region and plug", body: "Check the plug type and regional version on the listing before ordering." },
        ],
      }}
      verdict={[
        "The Tenda Nova MX12 is my default for most homes.",
        "Choose the ME3 Pro if you want Wi-Fi 7, and the MW6 only for a small home with a modest plan.",
      ]}
      faqTitle="Mesh Wi-Fi, answered"
      faq={[
        { q: "Mesh or one good router?", a: "Mesh wins in big homes, multi-story homes and anywhere with dead rooms. A small apartment is usually fine with one router." },
        { q: "Do I need Wi-Fi 7 in 2026?", a: "Mostly no. It matters if your plan is faster than about 1 Gbps or you already own Wi-Fi 7 devices." },
        { q: "Is the MW6 still worth buying?", a: "Only for a small or mid-sized home. Tom's Guide found its speeds well behind newer systems." },
      ]}
      topics={["home", "computing"]}
    />
  );
}
