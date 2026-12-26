import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/mini-ssd-enclosure";
const ASIN = "AE-UGREEN-NVME-ENCLOSURE-20G";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "UGREEN 20Gbps M.2 SSD Enclosure: Guide",
    description: "UGREEN M.2 NVMe/SATA SSD enclosure 20Gbps: which drives fit, supported sizes, real-world speed limits and who it suits. Check today's price on AliExpress.",
    kind: "ssd",
    ogImage: "https://www.gadgets-finds.com/og/card/mini-ssd-enclosure",
    cardTitle: "UGREEN M.2 SSD Enclosure 20Gbps",
  });
}

const DATA: ProductGuideData = {
  "asin": "AE-UGREEN-NVME-ENCLOSURE-20G",
  "fallback": "/assets/illustrations/ssd.svg",
  "category": "Storage",
  "name": "UGREEN M.2 NVMe/SATA SSD Enclosure 20Gbps",
  "headings": {
    "whoFor": "Who this is for",
    "goodFit": "A good fit if you",
    "skipIf": "Skip it if you",
    "specs": "What the reviews list",
    "details": "Speed and compatibility",
    "strengths": "The good",
    "drawbacks": "The catch list",
    "alternatives": "Neighbouring picks",
    "tips": "Getting full speed"
  },
  "intro": "This page used to be about the ACASIS magnetic SSD enclosure and dock for iPhone. The ACASIS listing I found in ACASIS's own store was a different model, a USB4 enclosure, so this guide now covers an SSD enclosure that UGREEN sells through its own store: the UGREEN M.2 NVMe/SATA SSD enclosure rated at 20Gbps.",
  "short": "A simple way to turn a spare M.2 SSD into an external drive. It takes both NVMe and SATA M.2 drives, and the listing is in UGREEN's own store with more than 10,000 sales. Check that your SSD is an M.2 drive and note whether it is NVMe or SATA.",
  "whoFor": "People with a spare M.2 SSD who want portable storage, or who want to move files between computers. Also useful for backing up a laptop.",
  "goodFit": [
    "Have a spare M.2 SSD, NVMe or SATA",
    "Want fast portable storage",
    "Use USB-C devices"
  ],
  "skipIf": [
    "Have a 2.5-inch SATA drive, which needs a different enclosure",
    "Need a magnetic dock that attaches to a phone"
  ],
  "specs": [
    [
      "Interface",
      "USB 3.2 Gen 2x2, 20Gbps"
    ],
    [
      "Drive types",
      "M.2 NVMe and SATA"
    ],
    [
      "Drive sizes",
      "2230, 2242, 2260, 2280"
    ],
    [
      "Capacity",
      "Up to 8TB (listing title)"
    ]
  ],
  "specsNote": "Drive sizes and compatibility are from GPCB's review of UGREEN's M.2 NVMe/SATA enclosure and from UGREEN's listing title. Check the listing for the exact model.",
  "details": [
    "GPCB explains that M.2 drives come in NVMe and SATA versions, and that UGREEN's enclosure supports both. NVMe drives are far more common and are needed to use the full bandwidth.",
    "SSD-Tester tested the UGREEN 20Gbps NVMe enclosure and lists manufacturer speeds of 2000 MB/s for reads and writes. Real results depend on the SSD, the cable and whether your computer has a 20Gbps USB port.",
    "If your computer only has 10Gbps USB ports, the enclosure will run at the slower speed."
  ],
  "strengths": [
    [
      "NVMe and SATA support",
      "Works with both kinds of M.2 drive."
    ],
    [
      "Several drive sizes",
      "2230 to 2280."
    ],
    [
      "Brand store",
      "Sold by UGREEN's own store."
    ]
  ],
  "drawbacks": [
    [
      "Speed depends on the port",
      "A 10Gbps port limits it."
    ],
    [
      "Not a phone dock",
      "It is not the magnetic iPhone dock the old guide covered."
    ]
  ],
  "alternatives": [
    {
      "href": "/usb-c-cable-organizer",
      "name": "UGREEN magnetic cable clips",
      "text": "keep the cable tidy on a desk."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets",
      "text": "small chargers, hubs and cables."
    }
  ],
  "tips": [
    "Check whether your SSD is NVMe or SATA.",
    "Use a 20Gbps USB-C port for full speed.",
    "Eject the drive before unplugging it."
  ],
  "faq": [
    {
      "q": "Does it work with SATA M.2 drives?",
      "a": "GPCB says UGREEN's M.2 NVMe/SATA enclosure supports both NVMe and SATA M.2 drives."
    },
    {
      "q": "Which drive sizes fit?",
      "a": "2230, 2242, 2260 and 2280, according to GPCB."
    },
    {
      "q": "Will it reach 20Gbps on any computer?",
      "a": "Only if the computer has a 20Gbps USB port. Otherwise it runs at the port's speed."
    }
  ],
  "sources": [
    {
      "label": "GPCB: Ugreen M.2 NVMe/SATA SSD enclosure review",
      "url": "https://www.gamingpcbuilder.com/ugreen-m-2-nvme-sata-ssd-enclosure-review/"
    },
    {
      "label": "SSD-Tester: UGREEN 20Gbps SSD enclosure test",
      "url": "https://ssd-tester.com/ugreen_20gbps_enclosure.html"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
