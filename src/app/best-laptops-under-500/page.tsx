import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-laptops-under-500";
const SEO_TITLE = "Best Laptops Under $500 in 2026";
const TITLE = "Best Laptops Under $500 in 2026";
const DESCRIPTION =
  "The best laptops under $500 in 2026: Lenovo IdeaPad Slim 3i for everyday Windows work, the IdeaPad Slim 3 with Ryzen 5 and 256GB storage, and the HP Chromebook 14 if ChromeOS is enough. Check today's price.";
const IMG = illustrationPath("laptop");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "laptop" });
}

const products: RoundupProduct[] = [
  {
    id: "ideapad-slim-3i",
    name: "Lenovo IdeaPad Slim 3i 15.6\"",
    label: "Best overall",
    url: amz("B0GV5CHGD6"),
    why: "A 15.6-inch Windows laptop with an Intel N150, 8GB of RAM, and a live price under $500.",
    specs: [
      ["Operating system", "Windows 11"],
      ["Processor", "Intel N150"],
      ["Memory / storage", "8GB RAM, 128GB SSD"],
      ["Display", "15.6-inch FHD"],
    ],
    body: [
      "The IdeaPad Slim 3i is the everyday Windows laptop in this guide. The listing is a 15.6-inch full-HD model with an Intel N150 processor, 8GB of RAM, and a 128GB SSD. It also mentions Microsoft 365 in the title; check the listing for what is actually included and for how long, because those terms are set by the seller, not by us.",
      "128GB of local storage fills up quickly once Windows and a few apps are installed. Plan on cloud storage or an external drive if you keep photos or schoolwork on the machine. 8GB of memory is enough for browsing, office documents, and video calls, but it is a poor choice for heavy photo editing, virtual machines, or modern AAA games.",
    ],
    buy: "Students and home users who need Windows 11 for office apps, browsing, and Zoom, and who can live with 128GB of local storage.",
    pros: [
      "Windows 11 on a 15.6-inch FHD screen",
      "Typically the lowest live price of the Windows options here",
      "Intel N150 is a current budget chip, not an anonymous generic CPU",
    ],
    cons: [
      "128GB SSD fills up quickly",
      "8GB of RAM limits heavier work",
      "Stock can be scarce; always check today's live price stays under $500",
    ],
    skip: "you need more local storage, or you only use web apps and would be happier on a Chromebook. Look at the Ryzen 5 IdeaPad or the HP Chromebook below.",
    image: IMG,
  },
  {
    id: "ideapad-slim-3-ryzen",
    name: "Lenovo IdeaPad Slim 3 (Ryzen 5)",
    label: "Best Windows storage",
    url: amz("B0H8BQYWCM"),
    why: "A Ryzen 5 IdeaPad with 256GB of storage, still listed under $500.",
    specs: [
      ["Operating system", "Windows 11"],
      ["Processor", "AMD Ryzen 5"],
      ["Memory / storage", "8GB DDR5 RAM, 256GB SSD"],
      ["Display", "15.6-inch FHD"],
    ],
    body: [
      "This IdeaPad Slim 3 listing is the better Windows machine if you can spend closer to the $500 cap. It pairs an AMD Ryzen 5 processor with 8GB of DDR5 memory and a 256GB SSD, which is a more comfortable amount of local storage than the 128GB Slim 3i. The exact Ryzen 5 model name is best confirmed on the product listing, because seller titles sometimes stay generic.",
      "You still only get 8GB of RAM, so this is not a programming workstation or a gaming laptop. It is the pick for someone who installs Windows apps, keeps files locally, and wants a little more processor headroom than the N150 model. If the live price has climbed past $500, do not treat it as a current pick — wait or choose another model in this guide.",
    ],
    buy: "Windows users who want 256GB of storage and a Ryzen 5 chip, and whose live price is still under $500.",
    pros: [
      "256GB SSD is more practical than 128GB",
      "AMD Ryzen 5 and DDR5 memory on a 15.6-inch FHD screen",
      "Windows 11 for software that a Chromebook cannot run",
    ],
    cons: [
      "Still only 8GB of RAM",
      "Usually costs more than the N150 IdeaPad",
      "Not a substitute for a developer or gaming laptop",
    ],
    skip: "you only need the cheaper Windows laptop for light work, or the live price is no longer under $500.",
    image: IMG,
  },
  {
    id: "hp-chromebook-14",
    name: "HP Chromebook 14",
    label: "Best Chromebook",
    url: amz("B0HD8B5P2Y"),
    why: "An 8GB Chromebook for school and web apps, when you do not need Windows.",
    specs: [
      ["Operating system", "ChromeOS"],
      ["Processor", "MediaTek Kompanio 540"],
      ["Memory / storage", "8GB RAM, 128GB UFS"],
      ["Display", "14-inch HD"],
    ],
    body: [
      "Choose the HP Chromebook 14 when your work lives in the browser: Google Docs, Gmail, Classroom, and streaming. This listing is a 14-inch model with 8GB of RAM, 128GB of UFS storage, and a MediaTek Kompanio 540 chip. 8GB is a more comfortable Chromebook memory size than the 4GB machines still sold in this price band.",
      "Two honest limits: the display on this listing is HD, not full HD, so text is less sharp than on the 15.6-inch IdeaPads, and the MediaTek chip is an Arm processor. ChromeOS handles that well for web and Android apps, but it is not Windows and will not run typical .exe software. If you need Microsoft Office desktop apps, Photoshop, or a specific Windows program, buy one of the IdeaPads instead.",
    ],
    buy: "Students and households that already live in Google apps and do not need to run Windows programs.",
    pros: [
      "8GB of RAM is generous for a Chromebook at this budget",
      "128GB UFS storage and a known HP chassis",
      "ChromeOS is simple for school and web work",
    ],
    cons: [
      "HD display, not full HD",
      "Arm MediaTek chip; no Windows software",
      "128GB is still tight if you download a lot of media",
    ],
    skip: "you need Windows applications, a sharper full-HD screen, or a 15-inch keyboard. Buy one of the IdeaPads.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Laptops"
      title={TITLE}
      updated="December 1, 2026"
      description={DESCRIPTION}
      answer="The best laptop under $500 for most people is the Lenovo IdeaPad Slim 3i: a 15.6-inch Windows 11 laptop with an Intel N150 and 8GB of RAM. Choose the IdeaPad Slim 3 with Ryzen 5 if you want 256GB of storage, and the HP Chromebook 14 if ChromeOS and web apps are enough. Always confirm today's live price is still under $500."
      intro={[
        "A laptop under $500 is a writing, browsing, and video-call machine. It is not a gaming PC and it is not a substitute for a 16GB developer laptop. Storage is the first compromise: several Windows listings at this price still ship with only 128GB. Prices move, so a model stays in this guide only while the live figure is under $500.",
      ]}
      hero={{ src: IMG, alt: "Laptops under $500" }}
      tableTitle="Laptops under $500 compared"
      tableColumns={["Operating system", "Processor", "Memory / storage"]}
      products={products}
      extra={[
        {
          id: "related-laptops",
          heading: "When you should spend more",
          body: [
            <p key="related" className="text-muted-foreground leading-relaxed mb-4">
              If you write code, run virtual machines, or need 16GB of memory, see{" "}
              <Link href="/best-laptops-developers-2026" className={link}>
                the best laptops for programming
              </Link>
              . For Apple machines, start with{" "}
              <Link href="/best-macbooks-2026" className={link}>
                the best MacBooks of 2026
              </Link>
              . None of those guides is a $500 cap.
            </p>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "How to choose a laptop under $500",
        points: [
          { title: "Windows or ChromeOS", body: "Buy Windows if you need desktop apps, a specific .exe program, or school software that is not a website. Buy a Chromebook if you already work in Google Docs, Classroom, and the browser." },
          { title: "Memory and storage", body: "8GB of RAM is the practical minimum for Windows in this guide. 128GB of storage fills up fast; 256GB is more comfortable. Plan on cloud storage or an external drive either way." },
          { title: "Screen", body: "The IdeaPads here use a 15.6-inch full-HD panel. The HP Chromebook 14 listing is a 14-inch HD display, which is smaller and less sharp." },
          { title: "Check the live price", body: "Listings in this price band often drift above $500 after a promotion ends. If today's price is over $500, it is no longer a current pick in this guide." },
        ],
      }}
      verdict={[
        "Buy the Lenovo IdeaPad Slim 3i for everyday Windows work, the IdeaPad Slim 3 with Ryzen 5 when you want 256GB of storage, and the HP Chromebook 14 when web apps are enough. Confirm the live price is still under $500 before you buy.",
      ]}
      faqTitle="Laptop under $500 questions"
      faq={[
        { q: "What is the best laptop under $500?", a: "The Lenovo IdeaPad Slim 3i is the best overall laptop under $500 for most people: Windows 11, a 15.6-inch FHD screen, an Intel N150, and 8GB of RAM. Choose the IdeaPad Slim 3 with Ryzen 5 for 256GB of storage, or the HP Chromebook 14 if you only need ChromeOS. Check today's live price." },
        { q: "Can I get a good Windows laptop under $500?", a: "Yes, for writing, browsing, and video calls. The IdeaPad Slim 3i and the Ryzen 5 IdeaPad Slim 3 in this guide are Windows 11 machines with 8GB of RAM. Expect compromises: 128GB or 256GB of storage, no dedicated graphics card, and not enough memory for heavy creative work or most modern games." },
        { q: "Is a Chromebook a better buy under $500?", a: "It can be, if your work is already in the browser. The HP Chromebook 14 in this guide has 8GB of RAM, which is comfortable for ChromeOS, but its display is HD rather than full HD, and it will not run Windows programs." },
        { q: "Is 8GB of RAM enough on a laptop under $500?", a: "It is enough for browsing, documents, and calls. It is not enough for comfortable virtual machines, serious photo or video editing, or many modern games. If you already know you need 16GB, you will usually have to spend more than $500." },
        { q: "Is 128GB of storage enough?", a: "Only if you keep most files in the cloud or on an external drive. Windows itself uses a large share of 128GB. The Ryzen 5 IdeaPad in this guide has 256GB, which is the more practical size if you install desktop apps and keep documents locally." },
        { q: "Are these laptops good for gaming or programming?", a: "No, not as a primary machine. Integrated graphics and 8GB of RAM are a poor match for modern games, and developers who use Docker, Android emulators, or large IDEs will want more memory. See our programming laptop guide if that is the job." },
      ]}
      topics={["computing", "deals"]}
    />
  );
}
