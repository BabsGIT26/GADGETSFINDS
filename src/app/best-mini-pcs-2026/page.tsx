import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-mini-pcs-2026";
const SEO_TITLE = "Best Mini PCs for Work and Gaming in 2026";
const TITLE = "Best High-Ticket Mini PCs in 2026 for Work and Gaming";
const DESCRIPTION =
  "Best mini PCs in 2026 for work and gaming: GMKtec EVO-X2, Beelink GTR9 Pro, FIREBAT A8 and Beelink SER5 Max, compared by chip, memory and ports.";
const IMG = illustrationPath("laptop");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "laptop" });
}

const products: RoundupProduct[] = [
  {
    id: "gmktec-evo-x2",
    name: "GMKtec EVO-X2",
    label: "Best for AI and gaming",
    url: ali("AE-GMKTEC-EVO-X2"),
    why: "A Ryzen AI Max+ 395 mini PC with the 40-core Radeon 8060S and up to 128GB of fast memory.",
    specs: [
      ["Processor", "AMD Ryzen AI Max+ 395, 16 cores, 32 threads, up to 5.1 GHz"],
      ["Graphics", "AMD Radeon 8060S, 40 compute units, RDNA 3.5"],
      ["Memory", "LPDDR5X-8000, soldered, up to 128GB"],
      ["Storage", "PCIe 4.0 M.2, second M.2 2280 slot"],
      ["Networking", "Wi-Fi 7, Bluetooth 5.4, one 2.5GbE port"],
    ],
    body: [
      "The EVO-X2 is built around AMD's Ryzen AI Max+ 395, a 16-core chip paired with the Radeon 8060S integrated graphics. PCWorld called it one of the most powerful mini PCs in its class and described performance at desktop workstation level, with enough graphics power for gaming, AI workloads and content creation.",
      "The memory is the key detail. PCWorld lists 128GB of LPDDR5X-8000 in the configuration it reviewed, soldered to the board. That shared pool is what lets the graphics side handle large local AI models, and it is also why the configuration you pick on the listing matters so much. Memory cannot be added later.",
      "Ports are generous for the size: USB4 on the front and back, HDMI 2.1, DisplayPort 1.4, an SD card reader and several USB-A ports, according to PCWorld. The same review lists only one Ethernet port, at 2.5GbE, and notes front buttons for fan control and performance modes.",
    ],
    pros: [
      "16-core processor and a 40-core integrated GPU",
      "Up to 128GB of fast shared memory for local AI",
      "Wi-Fi 7 and USB4",
    ],
    cons: [
      "Memory is soldered",
      "One Ethernet port, per PCWorld",
      "More machine than office work needs",
    ],
    buy: "People who want one small desktop for gaming, video work and running local AI models, and who are willing to pay for the top configuration.",
    skip: "you mainly browse, write documents and join video calls. A Ryzen 5 or Ryzen 7 mini PC does that for much less.",
  },
  {
    id: "beelink-gtr9-pro",
    name: "Beelink GTR9 Pro",
    label: "Best for networking and storage",
    url: ali("AE-BEELINK-GTR9-PRO"),
    why: "The same Ryzen AI Max+ 395 platform, with a built-in power supply and two M.2 slots.",
    specs: [
      ["Processor", "AMD Ryzen AI Max+ 395, 16 cores, 32 threads, up to 5.1 GHz"],
      ["Graphics", "AMD Radeon 8060S, 40 compute units"],
      ["Memory", "128GB LPDDR5X-8000, soldered"],
      ["Storage", "Two M.2 2280 PCIe 4.0 slots"],
      ["Networking", "Wi-Fi 7, Bluetooth 5.4, dual 10GbE (reviews)"],
    ],
    body: [
      "The GTR9 Pro uses the same Ryzen AI Max+ 395 and Radeon 8060S as the EVO-X2. RetroSpecGame lists 128GB of soldered LPDDR5X-8000 as the only memory option, two M.2 2280 PCIe 4.0 slots, and video output through DisplayPort 2.1, HDMI 2.1 and two USB4 ports, for up to four displays.",
      "Its differences are practical. The power supply is built in, so there is no external brick on the desk. Reviews of the GTR9 Pro also highlight dual 10GbE networking, which matters if you move large files to a NAS or run the machine as a small server.",
      "It is a large, heavy mini PC by category standards, about 2.3kg according to RetroSpecGame. For office work it is far more than needed.",
    ],
    pros: [
      "Same flagship chip and graphics as the EVO-X2",
      "Built-in power supply",
      "Two M.2 slots and fast wired networking",
    ],
    cons: [
      "Only the 128GB memory configuration",
      "Larger and heavier than most mini PCs",
    ],
    buy: "Buyers who want the Ryzen AI Max+ 395 platform with fast wired networking, two SSD slots and no external power brick.",
    skip: "you do not need 10GbE or local AI. The SER5 Max below covers everyday work.",
  },
  {
    id: "firebat-a8",
    name: "FIREBAT A8 (Ryzen AI 9 365)",
    label: "Best for an external GPU later",
    url: ali("AE-FIREBAT-A8-AI9-365"),
    why: "A 10-core Ryzen AI 9 365 mini PC with Radeon 880M graphics, OCuLink and two USB4 ports.",
    specs: [
      ["Processor", "AMD Ryzen AI 9 365, 10 cores"],
      ["Graphics", "AMD Radeon 880M, 12 compute units, RDNA 3.5"],
      ["Memory", "DDR5, support for up to 64GB (Notebookcheck)"],
      ["Storage", "One M.2 2280 slot"],
      ["Networking", "Wi-Fi 6, Bluetooth 5.2, two 2.5G LAN ports"],
    ],
    body: [
      "Notebookcheck reported that the refreshed FIREBAT A8 uses the Ryzen AI 9 365, a 10-core Strix Point chip with Radeon 880M graphics. It describes the 880M as a step up from the older 780M, with playable 1080p gaming when FSR upscaling is turned on.",
      "The useful part for gamers is expansion. Notebookcheck lists an OCuLink port plus two USB4 ports, so an external graphics card can be added later. It also lists dual-fan cooling rated for 65W of performance, two 2.5G LAN ports and support for up to 64GB of DDR5.",
      "Check the configuration on the listing. Some versions are sold as barebones, without memory or storage, and the listing title groups more than one processor option, so confirm that the selected option is the Ryzen AI 9 365.",
    ],
    pros: [
      "OCuLink and USB4 for an external GPU",
      "Two 2.5G LAN ports",
      "DDR5 memory can be upgraded",
    ],
    cons: [
      "One M.2 slot",
      "Listing includes several processor options",
    ],
    buy: "Gamers who want a strong integrated GPU now and the option to plug in an external graphics card later.",
    skip: "you want the simplest listing. Pick a model sold in one clear configuration.",
  },
  {
    id: "gmktec-m6-ultra",
    name: "GMKtec NucBox M6 Ultra",
    label: "Best upgradeable mid-range mini PC",
    url: ali("AE-GMKTEC-M6-ULTRA"),
    why: "A Ryzen 5 7640HS mini PC with two DDR5 SO-DIMM slots, USB4 and dual 2.5GbE.",
    specs: [
      ["Processor", "AMD Ryzen 5 7640HS, 6 cores, 12 threads, up to 5.0 GHz"],
      ["Graphics", "AMD Radeon 760M"],
      ["Memory", "Two DDR5 SO-DIMM slots, up to 128GB advertised"],
      ["Storage", "M.2 2280 slots"],
      ["Networking", "Two 2.5GbE ports, Wi-Fi 6E, Bluetooth 5.2"],
    ],
    body: [
      "The M6 Ultra is the sensible choice for work. The Ryzen 5 7640HS has 6 Zen 4 cores and 12 threads, with Radeon 760M graphics. That is plenty for office apps, many browser tabs, photo work and media playback.",
      "Its strength is upgradeability. Awesome Mini PC lists two DDR5 SO-DIMM slots, USB4 with DisplayPort Alt Mode, HDMI, DisplayPort, two 2.5GbE ports and Wi-Fi 6E. TechBloat notes that the advertised 128GB memory ceiling is an upgrade limit, not the memory included with every configuration, and that barebone, 16GB and 32GB options exist.",
      "It will not match the Radeon 8060S machines for gaming or AI, and that is fine if those are not your workloads.",
    ],
    pros: [
      "Memory and storage can be upgraded",
      "USB4 and dual 2.5GbE",
      "Small, 528g body",
    ],
    cons: [
      "Radeon 760M is a modest gaming GPU",
      "Barebone listings need memory and storage added",
    ],
    buy: "Home offices, developers and anyone who wants a quiet small desktop that can be upgraded later.",
    skip: "you want to play modern games at high settings without an external GPU.",
  },
  {
    id: "beelink-ser5-max",
    name: "Beelink SER5 Max (Ryzen 7 7735HS)",
    label: "Best value Ryzen 7",
    url: ali("AE-BEELINK-SER5-MAX-7735HS"),
    why: "An 8-core Ryzen 7 mini PC with 24GB of memory, dual M.2 slots and 2.5GbE.",
    specs: [
      ["Processor", "AMD Ryzen 7 7735HS, 8 cores, 16 threads, up to 4.75 GHz"],
      ["Graphics", "AMD Radeon 680M"],
      ["Memory", "24GB LPDDR5, soldered"],
      ["Storage", "Two M.2 2280 PCIe 4.0 slots"],
      ["Networking", "2.5GbE, Wi-Fi 6, Bluetooth 5.4"],
    ],
    body: [
      "Starry Hope describes this SER5 MAX as the newer LPDDR5 version built around the 8-core Ryzen 7 7735HS with Radeon 680M graphics, 24GB of soldered dual-channel LPDDR5 and two PCIe 4.0 M.2 slots. It drives three 4K displays and ships with Windows 11 Pro.",
      "The limits are clear. The memory is fixed at 24GB, and the 7735HS is a 2023-era Zen 3+ chip. Starry Hope also notes that Beelink sells related models under similar names, and the AliExpress listing title mentions both the 7735HS and a Ryzen 5 5500U option. Choose the Ryzen 7 7735HS option.",
    ],
    pros: [
      "8 cores and 24GB of memory",
      "Two M.2 slots",
      "Three 4K display support",
    ],
    cons: [
      "Soldered memory",
      "Older processor generation",
      "Similar model names on listings",
    ],
    buy: "Anyone who wants a capable everyday desktop for work, media and light creative tasks without paying for a flagship chip.",
    skip: "you need more than 24GB of memory.",
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Computing"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For the most performance in a small case, the GMKtec EVO-X2 and Beelink GTR9 Pro use AMD's 16-core Ryzen AI Max+ 395 with Radeon 8060S graphics. The FIREBAT A8 is the pick if you may add an external GPU, and the GMKtec M6 Ultra and Beelink SER5 Max cover work and everyday use for less."
      intro={[
        "Mini PCs now cover everything from a quiet office desktop to a compact workstation for gaming and local AI. The hard part is that the same product name can hide very different processors, memory and storage options.",
        "We have not tested these mini PCs ourselves. Specifications come from the maker information and reviews named in each section, including PCWorld, Notebookcheck, Starry Hope, RetroSpecGame and Awesome Mini PC. Every listing linked below appeared in the brand's own store section on AliExpress search when we checked in December 2026.",
      ]}
      hero={{ src: IMG, alt: "Mini PC buying guide illustration" }}
      tableTitle="Five mini PCs compared"
      tableColumns={["Processor", "Graphics", "Memory"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "The short answer",
        why: "Our read",
        skip: "Not for you if",
        verdict: "Which mini PC to buy",
        method: "Where the details come from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          We only link mini PCs that appeared in the brand zone of GMKtec, Beelink or FIREBAT on AliExpress search, and we left out listings from unknown sellers and unbranded machines. Specifications come from the reviews and spec pages named in each section. All of it is desk research. More on the process is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "ryzen-ai-max",
          heading: "What makes the Ryzen AI Max+ 395 different",
          body: [
            "Most mini PCs use laptop-class chips with 6 to 10 cores and modest integrated graphics. The Ryzen AI Max+ 395 has 16 cores and the 40-core Radeon 8060S, and it shares a large pool of fast LPDDR5X memory between the processor and the graphics. That is why these machines can play modern games and run large local AI models without a separate graphics card.",
            "The trade-off is cost, and memory that is soldered. If you do not need that graphics power, the money is better spent on a Ryzen 7 or Ryzen 5 model with enough memory and storage.",
          ],
        },
        {
          id: "related-guides",
          heading: "Pairing a mini PC with the rest of your setup",
          body: [
            <>
              A mini PC needs a keyboard, mouse and display. Our{" "}
              <Link href="/best-budget-gaming-mouse-and-keyboard" className={link}>
                budget mouse and keyboard guide
              </Link>{" "}
              covers Keychron options, and the{" "}
              <Link href="/mini-ssd-enclosure" className={link}>
                UGREEN M.2 SSD enclosure guide
              </Link>{" "}
              is useful if you move an old NVMe drive into external storage. For graphics cards and desktop towers, see our{" "}
              <Link href="/best-graphics-cards-2026" className={link}>
                graphics card guide
              </Link>
              . For a home theater screen, see our{" "}
              <Link href="/best-4k-laser-projectors-2026" className={link}>
                4K laser projector guide
              </Link>
              .
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Mini PC buying checklist",
        points: [
          { title: "Processor option", body: "Many listings sell several processors under one title. Select the exact chip named in this guide before you compare prices." },
          { title: "Memory", body: "Check how much memory is included. Barebone listings ship without memory or storage, and soldered memory cannot be upgraded later." },
          { title: "Storage", body: "Look at the SSD size and how many M.2 slots the model has if you plan to add a second drive." },
          { title: "Ports", body: "Count the display outputs you need. USB4 and OCuLink matter if you may add an external GPU, and 2.5GbE or 10GbE matters for fast file transfers." },
          { title: "Plug and region", body: "Check the plug type, keyboard language and Windows version on the listing, and read the seller's warranty and return terms." },
        ],
      }}
      verdict={[
        "The GMKtec EVO-X2 is our pick for the most performance in a mini PC, with the Beelink GTR9 Pro as the alternative if you want dual 10GbE and a built-in power supply.",
        "Choose the FIREBAT A8 if an external GPU is part of the plan, the GMKtec M6 Ultra if you want an upgradeable work machine, and the Beelink SER5 Max for everyday use.",
      ]}
      faqTitle="Mini PC questions"
      faq={[
        { q: "Can a mini PC replace a desktop for gaming?", a: "The Ryzen AI Max+ 395 models with Radeon 8060S graphics come closest to a desktop gaming PC. Ryzen 5 and Ryzen 7 mini PCs with Radeon 760M or 680M graphics are better for lighter games and older titles." },
        { q: "Is the memory upgradeable?", a: "It depends on the model. The EVO-X2, GTR9 Pro and SER5 Max use soldered memory. The M6 Ultra has two DDR5 SO-DIMM slots, and Notebookcheck lists DDR5 support up to 64GB on the FIREBAT A8." },
        { q: "What does barebone mean?", a: "A barebone mini PC ships without memory, storage or sometimes an operating system. Check the selected option on the listing before ordering." },
        { q: "Do I need Wi-Fi 7?", a: "No. Wi-Fi 6 or 6E is enough for most homes. Wi-Fi 7 helps only if your router and internet plan can use it." },
        { q: "Are these sold by the brands themselves?", a: "Each listing linked here appeared in the brand's own store section on AliExpress search in December 2026. Check the seller name on the listing before you pay." },
      ]}
      topics={["computing", "gaming"]}
    />
  );
}
