import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/msi-aegis-r2-article";
const URL = "https://link.amazon/B0eOaSDlX";
const ASIN = "B0GLLCT2H9";
const SEO_TITLE = "MSI Aegis R2 RTX 5070 Desktop";
const TITLE = "MSI Aegis R2 Gaming Desktop";
const DESCRIPTION =
  "MSI Aegis R2 with a Core Ultra 9 285, GeForce RTX 5070, 32GB of DDR5, and a 2TB SSD. Windows 11 Home. Check today's price on Amazon.";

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
      sections={[
        {
          heading: "What is in this tower",
          body: [
            "The model number on MSI's sheet is AegisRsAIC2NVP92069, sold as C2NVP9-2069US. The case is black. MSI lists it at 19.4 by 9.1 by 19 inches and about 26.9 pounds. The warranty on that sheet is one year.",
            "The processor is the Core Ultra 9 285, the 65-watt version, not the Core Ultra 9 285K. It sits on an Intel B860 board. Cooling is an air cooler with ARGB fans.",
            "The graphics card is a GeForce RTX 5070, not a 5070 Ti. MSI lists one HDMI 2.1 output and three DisplayPort 1.4a outputs on the card.",
          ],
        },
        {
          heading: "Ports and room to add a drive",
          body: [
            "The front panel has one USB-A port and one USB-C port, both at 5Gbps, plus a microphone jack and a headphone jack. On the back, MSI lists four USB 2.0 ports, two USB-A ports at 5Gbps, and two USB-A ports at 10Gbps.",
            "The sheet lists four PCIe x16 slots, three M.2 sockets, and four SATA ports. The PC already has a 2TB SSD. Extra sockets are there if that drive fills up. A monitor is not in the box.",
          ],
        },
        {
          heading: "Where it sits next to a parts build",
          body: [
            <>
              A parts list on our{" "}
              <a href="/black-friday-gaming-pc" className={link}>gaming PC guide</a>
              {" "}is a different purchase. Those boards are for other chips. This Aegis R2 is already assembled, with the RTX 5070 installed. For the graphics card on its own, see{" "}
              <a href="/best-graphics-cards-2026" className={link}>the best graphics cards of 2026</a>.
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
      ]}
      faqTitle="MSI Aegis R2 questions"
      faq={[
        { q: "Which Aegis R2 is this?", a: "C2NVP9-2069US. Core Ultra 9 285, GeForce RTX 5070 with 12GB, 32GB of DDR5, a 2TB SSD, and Windows 11 Home." },
        { q: "Is the graphics card an RTX 5070 Ti?", a: "No. This model is a GeForce RTX 5070. MSI sells other Aegis R2 towers with a 5070 Ti." },
        { q: "Does it include a keyboard and mouse?", a: "Yes. MSI includes a gaming keyboard and mouse. A monitor is not in the box." },
        { q: "What warranty does MSI list?", a: "One year, on the C2NVP9-2069US specification sheet." },
      ]}
      products={["MSI Aegis R2 gaming desktop, Core Ultra 9 285, RTX 5070, 32GB, 2TB"]}
      dealBox={{ productName: "MSI Aegis R2 Gaming Desktop", href: URL }}
    />
  );
}
