import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/msi-aegis-r2";
const URL = "https://link.amazon/B0eOaSDlX";
const ASIN = "B0GLLCT2H9";
const SEO_TITLE = "MSI Aegis R2: RTX 5070, Core Ultra 9 Desktop";
const TITLE = "MSI Aegis R2 Gaming Desktop";
const DESCRIPTION =
  "MSI Aegis R2 prebuilt gaming desktop with a Core Ultra 9 285, GeForce RTX 5070, 32GB of DDR5, and a 2TB SSD. See who it suits and what to compare it with.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "gpu",
    asin: ASIN,
  });
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Gaming PCs"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topics={["computing", "gaming"]}
      answer="The MSI Aegis R2 is a prebuilt Windows 11 desktop with a Core Ultra 9 285, a GeForce RTX 5070, 32GB of DDR5, and a 2TB SSD."
      image={{ src: illustrationPath("gpu"), alt: "MSI Aegis R2 gaming desktop", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="A finished gaming PC with an RTX 5070, 32GB of memory, and a 2TB drive already installed"
      glance={[
        ["Model", "Aegis R2 AI, C2NVP9-2069US"],
        ["Processor", "Intel Core Ultra 9 285, Intel B860, air cooler"],
        ["Graphics", "NVIDIA GeForce RTX 5070, 12GB"],
        ["Memory", "32GB DDR5"],
        ["Storage", "2TB M.2 NVMe Gen4 SSD"],
        ["Power", "750W, 80 Plus Gold"],
        ["Network", "Wi-Fi 6E and 5Gbps Ethernet"],
        ["System", "Windows 11 Home. Keyboard and mouse included"],
      ]}
      why={[
        "This is a complete tower, not a pile of parts. MSI's sheet for C2NVP9-2069US pairs the Core Ultra 9 285 with a B860 motherboard and an air cooler. The graphics card is a GeForce RTX 5070 with 12GB of memory. Memory is 32GB of DDR5, and the drive is a 2TB M.2 NVMe Gen4 SSD.",
        "The power supply is 750W, 80 Plus Gold. Networking is Wi-Fi 6E plus a Realtek 5Gbps Ethernet port. The box includes an MSI gaming keyboard and mouse, and Windows 11 Home is installed.",
      ]}
      skip={[
        "Skip it if you plan to run a large graphics card later. The 750W, 80 Plus Gold power supply fits this RTX 5070, and a future high-end card may need a bigger one, so check connectors and cable compatibility before you swap anything.",
        "Skip it if you want the best possible gaming speed for the money. Reviews of the Core Ultra 9 285K, the closest sibling to this chip, find AMD's Ryzen 7 9800X3D clearly ahead in games. This 285 is a strong all-round chip, not the top gaming pick.",
        "Skip it if you want Wi-Fi 7 or a liquid cooler. This model has Wi-Fi 6E and an air cooler. Other Aegis R2 models list Wi-Fi 7 and bigger cooling.",
      ]}
      sections={[
        {
          heading: "Who the Aegis R2 is for",
          body: [
            "The Aegis R2 is for someone who wants to turn on a gaming PC and play, without picking parts or building anything. It arrives with Windows 11 Home installed, a gaming keyboard and mouse in the box, 32GB of DDR5 memory, a 2TB NVMe drive, and an RTX 5070. A monitor is the one thing you still need.",
            "It is also a reasonable fit for people who split time between gaming and heavier work. The Core Ultra 9 285 has 24 cores, a mix of performance and efficiency cores, which helps with video encoding, compiling, and many apps open at once.",
          ],
        },
        {
          heading: "Gaming performance: what to expect",
          body: [
            "The graphics card decides most of what you will see on screen. The GeForce RTX 5070 has 12GB of memory and is generally positioned as a 1440p card, with 4K possible at lower settings or with upscaling and frame generation. Pair it with a 1440p monitor, or a 4K monitor if you accept some compromises.",
            "The processor is an unusual one. Tom's Hardware, Notebookcheck, and Digital Trends compared the Core Ultra 9 285K, the unlocked sibling of this chip, with AMD's Ryzen 7 9800X3D, and all found the AMD chip faster for gaming, by roughly a quarter to a third in some tests and with better 1% lows. The 285K is better at multi-core work. At 1440p with an RTX 5070, the graphics card limits you more than the processor does, so the gap shrinks, but it does not go away in CPU-heavy games. This 285 is the 65-watt version, not the 285K.",
          ],
        },
        {
          heading: "What is in this tower",
          body: [
            "MSI's sheet for C2NVP9-2069US pairs the Core Ultra 9 285 with an Intel B860 motherboard and an air cooler with ARGB fans. The model number is AegisRsAIC2NVP92069. The case is black and measures 19.4 by 9.1 by 19 inches, about 26.9 pounds. The warranty on the sheet is one year.",
            "The graphics card is a GeForce RTX 5070, not a 5070 Ti, with one HDMI 2.1 and three DisplayPort 1.4a outputs. The power supply is 750W 80 Plus Gold. Networking is Wi-Fi 6E and a Realtek 5Gbps Ethernet port. Other models in MSI's Aegis R2 table list Wi-Fi 7, so check the wireless line if that matters to you.",
          ],
        },
        {
          heading: "Ports and room to upgrade",
          body: [
            "The front panel has one USB-A port and one USB-C port, both at 5Gbps, plus microphone and headphone jacks. On the back, MSI lists four USB 2.0 ports, two USB-A ports at 5Gbps, and two at 10Gbps.",
            "MSI lists four PCIe x16 slots, three M.2 sockets, and four SATA ports. Slot count and speed are not the same thing, so confirm what each slot runs at before planning a card, but there is clearly room for extra storage. The PC already has a 2TB SSD, so the extra sockets are there if that fills up. The board is a standard Intel B860 platform on MSI's sheet.",
          ],
        },
        {
          heading: "Prebuilt or build your own?",
          body: [
            "Build-your-own guides from Kingston, MSI, and Intel agree on the trade-offs. A custom build gives you full control, standard parts, and a separate warranty for each component, but you diagnose faults and handle each return yourself. A prebuilt gives you one system, Windows already installed, and a single support contact.",
            "The one thing to check in any prebuilt is whether it uses standard parts. Guides recommend a standard-size motherboard, a named power supply with an 80 Plus rating, dual-channel memory, and free memory and drive slots. MSI's sheet for this model lists a B860 board, a 750W 80 Plus Gold supply, 32GB of DDR5, and extra M.2 and SATA connections, which is a reasonable sign.",
          ],
        },
        {
          heading: "How it compares with the alternatives",
          sub: [
            {
              heading: "Building the same PC from parts",
              body: [
                <>
                  A parts build can pair an AMD X3D chip with an RTX 5070 for faster gaming, if you are happy to build. See our{" "}
                  <a href="/best-graphics-cards-2026" className={link}>gaming PC guide</a>{" "}
                  and the{" "}
                  <a href="/best-graphics-cards-2026" className={link}>best graphics cards of 2026</a>.
                </>,
              ],
            },
            {
              heading: "The Aegis R2 with an RTX 5070 Ti",
              body: [
                "MSI sells Aegis R2 towers with an RTX 5070 Ti, and some list Wi-Fi 7 and three PCIe x16 slots plus a Gen 5 M.2 slot. If you play at 4K, step up to the 5070 Ti or higher.",
              ],
            },
            {
              heading: "Other prebuilts",
              body: [
                "Compare the same specs on other brands: processor, graphics card, memory, SSD size, power supply, warranty, and whether a keyboard and mouse are included. A cheaper tower may use a smaller power supply or a single drive.",
              ],
            },
          ],
        },
        {
          heading: "Setup and use tips",
          bullets: [
            "Plug your monitor into the graphics card, not the motherboard, or the screen will stay on the processor's graphics.",
            "Run Windows Update and the Nvidia driver update on day one.",
            "Check Windows Settings to confirm that the monitor is set to its full refresh rate.",
            "Remove any trial software you do not want, and add a second drive later using the free M.2 sockets.",
            <>
              Pair it with a high-refresh monitor such as the{" "}
              <a href="/samsung-odyssey-g93sc" className={link}>Samsung Odyssey G93SC</a>{" "}
              only if you are ready for its 5120 by 1440 load.
            </>,
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says C2NVP9-2069US, Core Ultra 9 285, RTX 5070, 32GB, 2TB, Windows 11 Home, sold new.",
            "This is not the RTX 5070 Ti Aegis R2, and it is not a Core Ultra 9 285K build.",
            "Wi-Fi is 6E. The wired port is 5Gbps.",
            "MSI lists the case at 19.4 by 9.1 by 19 inches. Measure the floor space before it ships.",
            "A keyboard and mouse are included. A monitor is not.",
          ],
        },
        {
          heading: "The verdict",
          body: [
            <>
              The Aegis R2 is a good choice for someone who wants a complete, ready-to-play PC with a strong graphics card, plenty of memory and storage, and standard parts for later upgrades. It is not the top pick for pure gaming speed, and its power supply is a limit for a future flagship graphics card. For accessories to go with it, see the{" "}
              <a href="/best-budget-gaming-mouse-and-keyboard" className={link}>best budget gaming mouse and keyboard</a>, and for a monitor see the{" "}
              <a href="/samsung-odyssey-g93sc" className={link}>Samsung Odyssey G93SC</a>.
            </>,
          ],
        },
        {
          heading: "Where this information comes from",
          body: [
            <>
              This page uses MSI&apos;s specification sheet and published guides. We did not test the PC ourselves. See{" "}
              <a href="/how-we-research" className={link}>how we research</a>. Sources we read:
            </>,
          ],
          bullets: [
            <><a href="https://us.msi.com/Desktop/AEGIS-R2-AI-2nd/Specification" className={link} target="_blank" rel="nofollow noopener noreferrer">MSI Aegis R2 AI specification page</a>.</>,
            <><a href="https://www.tomshardware.com/pc-components/cpus/intel-core-ultra-9-285k-vs-amd-ryzen-7-9800x3d-faceoff-battle-of-the-gaming-flagships" className={link} target="_blank" rel="nofollow noopener noreferrer">Tom&apos;s Hardware</a>: Core Ultra 9 285K vs Ryzen 7 9800X3D.</>,
            <><a href="https://www.kingston.com/en/blog/gaming/build-or-buy-a-gaming-pc" className={link} target="_blank" rel="nofollow noopener noreferrer">Kingston</a> and{" "}
              <a href="https://www.intel.com/content/www/us/en/gaming/resources/how-to-choose-pre-built-vs-custom-pc.html" className={link} target="_blank" rel="nofollow noopener noreferrer">Intel</a>: build or buy guides.</>,
          ],
        },
      ]}
      faqTitle="MSI Aegis R2 questions"
      faq={[
        { q: "Which Aegis R2 is this?", a: "C2NVP9-2069US. Core Ultra 9 285, GeForce RTX 5070 with 12GB, 32GB of DDR5, a 2TB SSD, and Windows 11 Home." },
        { q: "Is the graphics card an RTX 5070 Ti?", a: "No. This model is a GeForce RTX 5070. MSI sells other Aegis R2 towers with a 5070 Ti." },
        { q: "Does it include a keyboard and mouse?", a: "Yes. MSI includes a gaming keyboard and mouse. A monitor is not in the box." },
        { q: "What warranty does MSI list?", a: "One year, on the C2NVP9-2069US specification sheet." },
        { q: "Can I upgrade it later?", a: "MSI lists four PCIe x16 slots, three M.2 sockets, and four SATA ports on this model, so adding storage is straightforward. The 750W power supply is the main limit if you want a much larger graphics card later." },
        { q: "What resolution is it best for?", a: "The RTX 5070 is generally positioned as a 1440p card. It can run 4K with lower settings or upscaling and frame generation." },
        { q: "Is it good for gaming compared with an AMD X3D build?", a: "Reviews of the closest sibling, the Core Ultra 9 285K, find AMD's Ryzen 7 9800X3D faster in games, while the Intel chip is better at heavy multi-core work. At 1440p with this graphics card, the gap is smaller." },
        { q: "Does it have Wi-Fi 7?", a: "No. This model lists Wi-Fi 6E and a 5Gbps Ethernet port. Other Aegis R2 models list Wi-Fi 7." },
      ]}
      products={["MSI Aegis R2 gaming desktop, Core Ultra 9 285, RTX 5070, 32GB, 2TB"]}
      dealBox={{ productName: "MSI Aegis R2 Gaming Desktop", href: URL }}
    />
  );
}
