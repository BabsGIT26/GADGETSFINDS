import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/smart-home-security-systems-article";
const SEO_TITLE = "Best Smart Home Security Cameras in 2026";
const TITLE = "Best Smart Home Security Cameras in 2026: Indoor, Outdoor and Solar";
const DESCRIPTION =
  "Smart home security cameras in 2026: the IMOU Ranger 2C Pro for indoors, the IMOU Cruiser Pano Z for outdoors, and the IMOU AOV Air solar kit. All sold by IMOU's own AliExpress store. Check today's price.";
const IMG = illustrationPath("smart-home");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "smart-home" });
}

const products: RoundupProduct[] = [
  {
    id: "imou-ranger-2c-pro",
    name: "IMOU Ranger 2C Pro (3MP)",
    label: "Best indoor camera",
    asin: "AE-IMOU-RANGER-2C-PRO",
    url: ali("AE-IMOU-RANGER-2C-PRO"),
    why: "An indoor pan-and-tilt camera with a call button, two-way audio and person and pet detection.",
    specs: [
      ["Where it goes", "Indoors"],
      ["Resolution", "3MP, 1296p"],
      ["Power", "Plug-in"],
      ["Store", "IMOU Official Store"],
    ],
    body: [
      "This page used to compare alarm systems such as Ring Alarm Pro, SimpliSafe, Abode, ADT and Vivint. Those are mostly sold direct or through installers, and I found no genuine brand-store listings for them on AliExpress. So the guide now looks at security cameras from IMOU, which sells through its own store there.",
      "Clon Geek describes the Ranger 2C Pro 3MP as a small indoor dome that records at 3MP (1296p), with colour night vision using an LED light up to 10 metres. It connects over 2.4 or 5 GHz Wi-Fi and plugs into the wall.",
      "The feature I'd actually use is the call button. According to the same write-up, pressing it calls a contact you've set in the app, and then you can talk both ways. That's handy for checking on a child, a pet or an older relative. It also lists AI detection of people and pets, automatic tracking, and storage on a microSD card up to 512 GB, an NVR, or IMOU's cloud, which comes with a 30-day trial.",
      "It's indoor only, and isn't waterproof. One buyer quoted there complained that it doesn't tilt down very far, which matters if you mount it high.",
    ],
    skip: "you need an outdoor camera, or you want one that runs without a nearby socket.",
    image: IMG,
  },
  {
    id: "imou-cruiser-pano-z",
    name: "IMOU Cruiser Pano Z",
    label: "Best outdoor camera",
    asin: "AE-IMOU-CRUISER-PANO-Z",
    url: ali("AE-IMOU-CRUISER-PANO-Z"),
    why: "An outdoor camera that IMOU lists with four lenses, a wide panoramic view and 12x zoom.",
    specs: [
      ["Where it goes", "Outdoors"],
      ["Resolution", "13MP total across its lenses (listing title)"],
      ["Connection", "Wi-Fi 6 (listing title)"],
      ["Store", "IMOU Official Store"],
    ],
    body: [
      "The listing title in IMOU's store reads Cruiser Pano Z 13MP, with Wi-Fi 6, 12x mixed zoom, AI tracking and human and vehicle detection. IMOU's own store page describes it as an outdoor camera with four lenses and 12x zoom, and German hands-on videos describe a 158-degree panorama.",
      "I couldn't find a written review of this exact model from a major outlet, so I'm not going to tell you how its night image looks or how reliable its tracking is. What I can say is what the maker claims, and that the listing sits in IMOU's own store.",
      "If you want an outdoor camera with more published testing behind it, NotEnoughTech spent two months with the older Cruiser 4MP. It praised the smooth stream and colour night mode, and complained that insects close to the lens kept triggering detection. That's a different model, but it tells you what to look for in the app settings.",
    ],
    skip: "you only buy products with several independent written reviews, or you have no power near the mounting spot.",
    image: IMG,
  },
  {
    id: "imou-aov-air",
    name: "IMOU AOV Air 5MP Solar Kit",
    label: "Best where there's no socket",
    asin: "AE-IMOU-AOV-AIR-SOLAR",
    url: ali("AE-IMOU-AOV-AIR-SOLAR"),
    why: "A solar camera kit with a 5,000mAh battery, for spots where running a cable is a pain.",
    specs: [
      ["Where it goes", "Outdoors"],
      ["Resolution", "5MP (listing title)"],
      ["Power", "Battery with 3W solar panel (listing title)"],
      ["Store", "IMOU Official Store"],
    ],
    body: [
      "The listing title names a 5MP Wi-Fi 6 solar kit with a 3W solar panel, a 5,000mAh battery, AI human and vehicle detection and colour night vision. It's sold by the IMOU Official Store.",
      "Reviews I found online cover IMOU's AOV PT, which is a related but different model, so I haven't used them here. Check the listing for how the camera connects, whether it records around the clock, and what storage it uses.",
      "Solar cameras depend on sun. If the spot is shaded most of the day, a plug-in camera like the Cruiser is the safer choice.",
    ],
    skip: "the mounting spot gets little sun, or you want confirmed specs from an independent review before buying.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Smart home"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For inside the house, I'd start with the IMOU Ranger 2C Pro, which adds a call button and pet detection to a pan-and-tilt camera. For outside, the IMOU Cruiser Pano Z covers a wide area with several lenses. If there's no socket nearby, the IMOU AOV Air solar kit runs on a battery and a small panel."
      intro={[
        "A camera won't replace an alarm, but for most homes it's the first thing that shows you what's happening at the door, in the garden or with the dog.",
        "These three cover the usual spots: indoors, outdoors with power, and outdoors without a socket. All are sold by IMOU's own AliExpress store.",
      ]}
      hero={{ src: IMG, alt: "Smart home security cameras" }}
      tableTitle="Three cameras for three spots"
      tableColumns={["Where it goes", "Power"]}
      products={products}
      labels={{
        quick: "Picks at a glance",
        why: "What stands out",
        skip: "Look elsewhere if",
        verdict: "My recommendation",
        method: "Sources",
      }}
      howWePicked={
        <p className="text-muted-foreground leading-relaxed mb-4">
          Indoor specs come from Clon Geek's write-up of the Ranger 2C Pro 3MP. For the outdoor models I relied on the
          listing titles and IMOU's own store page, and I say so where independent reviews are missing. I haven't used
          these cameras myself. How the site works is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      buyingGuide={{
        heading: "Before you mount anything",
        points: [
          { title: "Storage", body: "Check whether the camera records to a microSD card, and whether cloud storage needs a subscription after any trial." },
          { title: "Wi-Fi", body: "Walk to the mounting spot with your phone and check the signal. Outdoor walls eat Wi-Fi." },
          { title: "Privacy", body: "Point indoor cameras at entrances rather than living spaces, and use a privacy mode when you're home if the camera has one." },
        ],
      }}
      verdict={[
        "For most homes, start indoors with the Ranger 2C Pro.",
        "Add the Cruiser Pano Z for the garden or driveway if you can get power there, or the AOV Air solar kit if you can't.",
      ]}
      faqTitle="Camera questions"
      faq={[
        { q: "Do these cameras need a subscription?", a: "The Ranger 2C Pro can record to a microSD card, which Clon Geek says is sold separately, and IMOU's cloud comes with a 30-day trial. Check the listing for the outdoor models." },
        { q: "Can the Ranger 2C Pro go outside?", a: "No. Clon Geek notes it isn't waterproof." },
        { q: "Why did this page change from alarm systems?", a: "The earlier version compared alarm systems such as Ring, SimpliSafe and ADT. I couldn't find genuine brand-store listings for those on AliExpress, so the page now covers security cameras from IMOU's own store." },
      ]}
      topics={["home"]}
    />
  );
}
