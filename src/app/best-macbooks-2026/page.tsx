import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { ali } from "@/lib/aliexpress";

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

const PATH = "/best-macbooks-2026";
const SEO_TITLE = "Best MacBook to Buy in 2026: Air vs Pro";
const TITLE = "Best MacBook to Buy in 2026: Air vs Pro";
const DESCRIPTION =
  "Which MacBook should you buy in 2026? I compare the MacBook Air M5 and the 14- and 16-inch MacBook Pro by screen, ports, battery and power. Check today's price.";
const IMG = illustrationPath("laptop");

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "laptop",
  })), robots: { index: false, follow: true } };
}

const products: RoundupProduct[] = [
  {
    id: "macbook-air-13-m5",
    name: "MacBook Air 13-inch (M5, 16GB, 512GB)",
    label: "Best for most people",
    asin: "B0GR19X8DC",
    url: ali("B0GR19X8DC"),
    why: "Fanless, 2.7 lb, and plenty of Mac for school and office work.",
    specs: [
      ["Chip", "Apple M5"],
      ["Memory / storage", "16GB / 512GB"],
      ["Display", "13.6-inch Liquid Retina, 2560 x 1664, 500 nits"],
      ["Ports", "MagSafe 3, 2x Thunderbolt 4, headphone jack"],
      ["Battery (Apple rating)", "Up to 18 hours video, 53.8Wh"],
    ],
    body: [
      "Start here, and only leave if something below talks you out of it. Apple's spec page puts the Air at 2.7 pounds (1.23 kg) with no fan at all, so the only noise it ever makes comes from your speakers. The M5 inside has a 10-core CPU and the same 153GB/s memory bandwidth as the base chip in the 14-inch Pro. That surprised me when I lined the two spec pages up. For browsing, documents, Zoom, Lightroom edits and a bit of 1080p video work, you aren't buying a slower computer, just a thinner one.",
      "What you give up is easy to list. The panel tops out at 500 nits where the Pro's XDR screen goes to 1000 sustained, there are two Thunderbolt 4 ports and nothing else, and a fanless body will eventually slow down on a long export. Apple says it can drive two external displays. One more thing: the box adapter is 40W (60W max), while fast charging wants a 70W or better USB-C source, so budget for a charger if you care about topping up quickly.",
    ],
    buy: "Students, remote workers, parents, anyone whose heaviest app is a browser with forty tabs. If you can't name a specific job the Air can't do, this is the one.",
    skip: "you need HDMI, an SD slot, or you export 4K video most days. Get the Pro.",
  },
  {
    id: "macbook-pro-14-m5",
    name: "MacBook Pro 14-inch (M5, 16GB, 1TB)",
    label: "Best for creators and developers",
    asin: "B0FWD623D1",
    url: ali("B0FWD623D1"),
    why: "Same chip as the Air, but with the XDR screen, HDMI, SD and a fan.",
    specs: [
      ["Chip", "Apple M5 (10-core CPU, 10-core GPU)"],
      ["Memory / storage", "16GB / 1TB"],
      ["Display", "14.2-inch Liquid Retina XDR, 1000 nits sustained, 1600 nits HDR peak"],
      ["Ports", "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3, headphone jack"],
      ["Battery (Apple rating)", "Up to 24 hours video, 72.4Wh"],
    ],
    body: [
      "This one replaced the 14-inch M4 MacBook Pro. When I looked on Nov 22, 2026, I couldn't find a new M4 version from an authorized seller, so the old model is now a used or leftover-stock question. The M5 keeps the case, display and ports and adds a Neural Accelerator to each GPU core, which mostly helps on-device AI jobs.",
      "Here's my honest take: the base 14-inch Pro is not about speed. The chip is the same family as the Air's. You pay for a better screen (3024 x 1964, 1600 nits peak on HDR video), a 72.4Wh battery instead of 53.8Wh, a fan that lets it run longer, three Thunderbolt ports, HDMI and an SD slot. If a photographer or a video editor asks me which to buy, this is it. If a developer asks, I'd say it depends on whether builds run for minutes at a time.",
      "Don't jump to M5 Pro or M5 Max pricing unless you export big timelines or keep several virtual machines open. And choose storage carefully, because Apple solders it to the board.",
    ],
    buy: "People who plug in cameras, monitors and card readers, and people who run long sustained jobs.",
    skip: "you already have an M4 MacBook Pro. The jump isn't worth the money.",
  },
  {
    id: "macbook-pro-16-m5-max",
    name: "MacBook Pro 16-inch (M5 Max, 36GB, 2TB)",
    label: "Most power",
    asin: "B0GR1F53WV",
    url: ali("B0GR1F53WV"),
    why: "The big-screen workhorse for video, 3D and local AI models.",
    specs: [
      ["Chip", "M5 Max, 18-core CPU, 32-core GPU"],
      ["Memory / storage", "36GB / 2TB"],
      ["Display", "16.2-inch Liquid Retina XDR, 3456 x 2234, up to 120Hz"],
      ["Ports", "3x Thunderbolt 5, HDMI, SDXC, MagSafe 3, headphone jack"],
      ["Battery (Apple rating)", "Up to 22 to 24 hours video (by chip), 100Wh"],
    ],
    body: [
      "Read the listing before you get excited. This is the M5 Max with the 32-core GPU, which Apple rates at 460GB/s of memory bandwidth. The 40-core Max goes to 614GB/s. Memory bandwidth matters for local language models and heavy GPU rendering, so the cheaper Max is a step down for that specific job.",
      "The 36GB of memory is, in my view, the right amount for most professional editing. Go bigger only when you've already seen a Mac run out of memory in your real project. The 16.2-inch panel, with the same 1000 nits sustained and 1600 nits HDR peak as the 14, is why people choose this size. At 100Wh the battery also sits right at the usual airline carry-on limit, which matters if you fly a lot.",
    ],
    buy: "Colorists, 3D artists, and people running large local models who want the laptop to be the whole desk.",
    skip: "you mostly write, browse and code. The Air does that for a fraction of the money, and this thing is heavy to carry.",
  },
  {
    id: "macbook-pro-proled-xdr",
    name: "MacBook Pro 14-inch with PROLED XDR display (2026)",
    label: "Newest display",
    asin: "B0HPM6QTTM",
    url: ali("B0HPM6QTTM"),
    why: "Apple's first OLED MacBook Pro, and it has a touchscreen.",
    specs: [
      ["Chip", "M5 Pro or M5 Max, depending on the listing"],
      ["Memory / storage", "Check the exact listing (Apple starts at 24GB)"],
      ["Display", "14.2-inch tandem OLED, touch, 3024 x 1986, 2000 nits HDR peak"],
      ["Ports", "Check the exact listing"],
      ["Battery (Apple rating)", "Up to 22 hours video"],
    ],
    body: [
      "Apple announced this one in October 2026. It swaps the mini-LED panel for a tandem OLED it calls PROLED XDR, adds touch on the display, and quotes 1000 nits sustained and 2000 nits peak for HDR. It sits next to the mini-LED models and doesn't replace them.",
      "I'm not rushing anyone toward it. It's the first generation of a new panel type on a Mac, listings vary a lot by chip and memory, and Apple's own 14-inch M5 above already covers most real work. If you edit HDR video and want true blacks, or you've been waiting for touch, it's interesting. Otherwise I'd let early owners find the quirks first.",
    ],
    buy: "HDR video people and early adopters who already know they want OLED.",
    skip: "you don't care about OLED or touch. The 14-inch M5 above is the calmer purchase.",
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Laptops"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most people the 13-inch MacBook Air with M5 is the right MacBook to buy in 2026. It's silent, light and fast enough for school, office work and photo edits. Step up to the 14-inch MacBook Pro M5 when you need the brighter XDR screen, HDMI and an SD slot. The 16-inch M5 Max only makes sense if renders or local AI models are your daily job."
      intro={[
        "Four MacBooks, and honestly only two decisions. First, Air or Pro. Second, how much memory and storage to lock in, since Apple doesn't let you add either later. I'll go through the Air, the two mini-LED Pros, and the new OLED model, then the few checks that save people from buying the wrong one.",
      ]}
      hero={{ src: IMG, alt: "MacBook Air and MacBook Pro buying guide" }}
      tableTitle="MacBook Air vs MacBook Pro: specs compared"
      tableColumns={["Chip", "Memory / storage", "Display"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "Short version",
        why: "My read",
        buy: "Who it suits",
        skip: "Who should pass",
        verdict: "What I'd buy",
        method: "How I researched this",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          Everything here comes from Apple's own tech spec pages and owner reports, read side by side. I haven't run benchmarks myself, so where I say something is faster or quieter I'm reasoning from the specs and from published reviews, and I'll name the source when it matters. The method is spelled out on{" "}
          <a href="/how-we-research" className={link}>how we research</a>.
        </p>
      }
      extra={[
        {
          id: "16-inch-proled-m5-max-vs-m5-pro",
          heading: "The 16-inch PROLED: M5 Max or M5 Pro?",
          body: [
            <>
              The 16.3-inch PROLED XDR MacBook Pro comes as two listings. The{" "}
              <a href="/macbook-pro-16-proled-m5-max" className={link}>M5 Max model</a>{" "}
              has an 18-core CPU, a 32-core GPU, 36GB and 2TB. The M5 Pro model has an 18-core CPU, a 20-core GPU, 24GB and 1TB. The screen is identical. I'd pick the Max if the GPU is where your day goes (video effects, 3D, local AI) and the Pro for code, photos and lighter editing. Same warning as everywhere on this page: memory and storage are fixed at purchase.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Four things to settle before you click anything",
        points: [
          { title: "Is the Neo enough?", body: "The MacBook Neo 13 is the cheaper 13-inch Mac, with an A18 Pro chip and 8GB of memory on the common 256GB listing. If it's down to those two, my MacBook Neo vs Air M5 comparison has the details." },
          { title: "Air or Pro", body: "The Air is fanless with two Thunderbolt ports. The Pro adds a fan, the XDR screen, HDMI, an SD slot and a third Thunderbolt port. If you can't say which of those you'd use this month, buy the Air." },
          { title: "Memory and storage", body: "16GB covers browsing, office apps, coding and photo work. Go to 24GB or more if you already run virtual machines, big Xcode or Docker builds, or local models. Storage: 512GB is my floor if you keep photos or projects on the Mac itself." },
          { title: "Charger", body: "Fast charging the Air needs a 70W or bigger USB-C source, and the box adapter is smaller. Read what comes in the box on the listing." },
        ],
      }}
      verdict={[
        "Buy the Air. That's my answer for most people who ask me, and I'd rather spend the saved money on 24GB of memory than on a Pro they don't need.",
        "Pick the 14-inch Pro if your work involves HDMI, SD cards or exports that run past a few minutes. Take the 16-inch M5 Max only when the laptop is a full workstation. And if the OLED model tempts you, I'd wait a few months for owner reports.",
      ]}
      faqTitle="Questions people ask before buying a MacBook"
      plainLabels
      hideDeck
      compactPicks
      titleClassName="text-2xl md:text-5xl font-bold text-foreground leading-tight mb-4"
      faq={[
        { q: "Air or Pro for a student?", a: "Air. It's the lightest Mac on this page, the battery covers a school day, and nothing in a normal course load needs a fan." },
        { q: "Is 16GB enough?", a: "For most people, yes. I'd only pay for 24GB if you run virtual machines, large builds or local models today, since you can't add memory afterwards." },
        { q: "Should I still buy the M4 MacBook Pro?", a: "Only as a clearly discounted leftover from a seller you trust. When I looked on Nov 22, 2026, I couldn't find a new 14-inch M4 from an authorized seller." },
        { q: "Does the Air really match the base Pro for speed?", a: "On paper they share the M5 family and memory bandwidth, so short tasks should feel alike. The Pro's fan and bigger battery show up on long jobs, not in everyday use." },
      ]}
    />
  );
}
