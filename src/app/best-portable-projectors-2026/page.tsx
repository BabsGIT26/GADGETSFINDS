import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-portable-projectors-2026";
const SEO_TITLE = "Best Portable Smart Projectors in 2026";
const TITLE = "Best Portable Smart Projectors in 2026: 1080p and 4K";
const DESCRIPTION =
  "Best portable projectors in 2026: XGIMI Z6X Pro, XGIMI Play5 and Dangbei Emotn N2, plus two native 4K models, compared by resolution, brightness and setup.";
const IMG = illustrationPath("tv");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "tv" });
}

const products: RoundupProduct[] = [
  {
    id: "xgimi-z6x-pro",
    name: "XGIMI Z6X Pro (2026, triple laser)",
    label: "Best portable laser projector",
    url: ali("AE-XGIMI-Z6X-PRO"),
    why: "A compact 1080p triple-laser projector with a built-in gimbal and automatic setup.",
    specs: [
      ["Resolution", "Native 1080p, 0.23-inch DMD"],
      ["Brightness", "1,500 CVIA lumens (XGIMI, 2026 version)"],
      ["Light source", "Triple-color laser"],
      ["Design", "1.28kg, built-in gimbal tilting up to 150 degrees"],
      ["Audio", "Single 7W Harman Kardon speaker, Dolby Audio"],
    ],
    body: [
      "The Z6X Pro is the portable pick for people who want laser brightness without a full-size home theater projector. Gizmochina reports that the 2026 version is rated at 1,500 CVIA lumens, up from 910 CVIA on the 2025 version, and uses a native 1080p DLP chip with a 1.2:1 throw ratio.",
      "Gizmochina lists 110% of the BT.2020 color space, 1,600:1 native contrast, 64GB of storage, automatic focus and keystone correction, and MEMC motion smoothing. The base works as a gimbal that tilts up to 150 degrees, so it can point at a ceiling without a separate mount.",
      "It is a China-market model running XGIMI's GMUI software. Check the language, app support and plug on the listing before ordering, especially if you rely on specific streaming apps.",
    ],
    pros: [
      "Triple-laser light source in a 1.28kg body",
      "Built-in gimbal for ceiling projection",
      "Automatic focus and keystone correction",
    ],
    cons: [
      "1080p, not 4K",
      "China-market software and apps",
      "One HDMI port, per Gizmochina",
    ],
    buy: "People who want a bright, portable projector for bedrooms, living rooms and occasional outdoor movie nights.",
    skip: "you need native 4K or confirmed global streaming apps.",
  },
  {
    id: "xgimi-play5",
    name: "XGIMI Play5",
    label: "Best compact 1080p projector",
    url: ali("AE-XGIMI-PLAY5"),
    why: "A small 1080p projector with a hidden built-in stand and USB-C power.",
    specs: [
      ["Resolution", "1080p"],
      ["Brightness", "Up to 500 CVIA lumens (XGIMI)"],
      ["Color", "124% of Rec.709 (XGIMI)"],
      ["Design", "1.1kg, integrated hidden bracket"],
      ["Power", "USB-C, power bank needs PD 65W or higher"],
    ],
    body: [
      "Projector1 reports that the Play5 launched as a compact 1080p projector with 500 CVIA lumens, 124% of the Rec.709 color gamut and an integrated hidden bracket, weighing 1.1kg.",
      "It is powered over USB-C and can run from a power bank that supports PD 65W or higher. XGIMI also offers an optional battery bracket. That makes it easy to move between rooms, but 500 CVIA lumens means it works best in a dark room.",
      "Like the Z6X Pro, the Play5 is sold mainly as a China-market model. Check the software language and streaming apps on the listing.",
    ],
    pros: [
      "Small and light, with a built-in stand",
      "USB-C power, including compatible power banks",
      "Real-time picture correction",
    ],
    cons: [
      "Lower brightness than the laser models",
      "Battery bracket is an accessory",
    ],
    buy: "Anyone who wants a simple 1080p projector to carry between rooms or take on trips, used mostly in the dark.",
    skip: "you watch in a bright room or want laser color.",
  },
  {
    id: "dangbei-emotn-n2",
    name: "Dangbei Emotn N2 (Global Version)",
    label: "Best global-version smart projector",
    url: ali("AE-DANGBEI-EMOTN-N2"),
    why: "A Full HD smart projector whose listing names the global version with Netflix, YouTube and Prime Video.",
    specs: [
      ["Resolution", "Native 1920 x 1080"],
      ["Brightness", "400 ANSI lumens (Alza)"],
      ["Contrast", "2000:1 (Alza)"],
      ["Apps", "Global version listing: Netflix, YouTube, Prime Video"],
      ["Weight", "2.2kg (Alza)"],
    ],
    body: [
      "The Emotn N2 is the easiest model here for buyers outside China, because the AliExpress listing names the global version and lists Netflix, YouTube and Prime Video support.",
      "Alza lists native 1080p resolution, 400 ANSI lumens, 2000:1 contrast, a noise level of 26 dB and a weight of 2.2kg, and says it is best suited to well-darkened rooms. Alza describes the light source as LED, while the AliExpress listing title calls it a laser projector, so check the light source on the listing if that matters to you.",
    ],
    pros: [
      "Global version with major streaming apps named on the listing",
      "Native 1080p",
      "Quiet operation, per Alza",
    ],
    cons: [
      "400 ANSI lumens suits dark rooms",
      "Light source described differently by the listing and Alza",
    ],
    buy: "Buyers who want a Full HD smart projector with global streaming apps and a simple setup.",
    skip: "you need high brightness for daytime viewing.",
  },
  {
    id: "xgimi-x50-ultra-max",
    name: "XGIMI X50 Ultra Max",
    label: "Best premium 4K home theater",
    url: ali("AE-XGIMI-X50-ULTRA-MAX"),
    why: "A native 4K triple-laser projector rated at 7,000 CVIA lumens, with lens shift and optical zoom.",
    specs: [
      ["Resolution", "Native 4K, 3840 x 2160"],
      ["Brightness", "7,000 CVIA lumens (XGIMI)"],
      ["Light source", "RGB triple-color laser"],
      ["Lens", "Optical zoom, throw ratio 0.98-2.0:1, lens shift"],
      ["Audio", "Dual 12W Harman Kardon speakers"],
    ],
    body: [
      "The X50 Ultra Max is not a travel projector. It is a premium home theater model, and it is here for buyers who want 4K and high brightness. Gizmochina reports native 4K resolution, up to 7,000 CVIA lumens, 10,000:1 native contrast and XGIMI's X-Vision image chip.",
      "It has a throw ratio of 0.98-2.0:1 with optical zoom, vertical lens shift of plus or minus 130% and horizontal shift of plus or minus 50%, which makes placement easier. Gizmochina lists dual 12W Harman Kardon speakers, Dolby Vision, IMAX Enhanced, three HDMI ports and a weight of 8.2kg.",
      "It launched in China. Check the software version, language and warranty for your region.",
    ],
    pros: [
      "Native 4K and very high brightness",
      "Optical zoom and lens shift",
      "Strong built-in speakers",
    ],
    cons: [
      "Heavy at 8.2kg",
      "China launch, so check software and warranty",
    ],
    buy: "Home theater buyers who want native 4K, high brightness and flexible placement.",
    skip: "you want something light enough to carry around.",
  },
  {
    id: "dangbei-s7-ultra-pro",
    name: "Dangbei S7 Ultra Pro",
    label: "Best 4K alternative with liquid cooling",
    url: ali("AE-DANGBEI-S7-ULTRA-PRO"),
    why: "A native 4K projector with optical zoom, Dolby Vision and liquid cooling.",
    specs: [
      ["Resolution", "Native 4K"],
      ["Brightness", "4,500 CVIA lumens (Dangbei launch)"],
      ["Contrast", "8000:1 native (Gizmochina)"],
      ["Lens", "Optical zoom, 0.98-1.6:1"],
      ["Cooling", "Liquid cooling, noise down to 24 dB (Dangbei)"],
    ],
    body: [
      "Gizmochina reports that the Dangbei S7 Ultra Pro delivers native 4K resolution and 4,500 CVIA lumens, with an optical zoom range of 0.98-1.6:1 and support for Dolby Vision, HDR10, HDR10+ and HDR Vivid. The AliExpress listing advertises 6,300 ISO lumens, a different brightness standard, so compare like with like.",
      "It uses a MediaTek MT9681 chip with 4GB of RAM and 128GB of storage, runs Dangbei's AI OS, and uses liquid cooling that Dangbei says keeps noise down to 24 dB.",
    ],
    pros: [
      "Native 4K with optical zoom",
      "Wide HDR support",
      "Quiet liquid cooling",
    ],
    cons: [
      "Brightness figures use different standards",
      "Large home theater design, not pocket portable",
    ],
    buy: "Home theater buyers who want a native 4K Dangbei projector with optical zoom.",
    skip: "you need a small projector for travel.",
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Home theater"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For a portable laser projector, the XGIMI Z6X Pro (2026) is the strongest pick, with 1080p, a triple-color laser and a built-in gimbal. The XGIMI Play5 is the compact 1080p option, the Dangbei Emotn N2 is the global-version choice, and the XGIMI X50 Ultra Max and Dangbei S7 Ultra Pro are premium native 4K home theater projectors."
      intro={[
        "Smart projectors range from small 1080p models you can carry between rooms to heavy native 4K laser projectors for a dedicated home theater. Brightness numbers are also quoted in different standards, so a bigger number does not always mean a brighter picture.",
        "We have not tested these projectors ourselves. Specifications come from the launch reports and retailer pages named in each section, including Gizmochina, Projector1 and Alza. Every listing linked below appeared in the XGIMI or Dangbei brand section on AliExpress search when we checked in December 2026.",
      ]}
      hero={{ src: IMG, alt: "Projector buying guide illustration" }}
      tableTitle="Five projectors compared"
      tableColumns={["Resolution", "Brightness", "Light source"]}
      products={products.map((product) => ({
        ...product,
        image: IMG,
        specs: product.specs.some(([k]) => k === "Light source")
          ? product.specs
          : [...product.specs, ["Light source", product.id === "dangbei-emotn-n2" ? "LED per Alza, laser per listing" : product.id === "dangbei-s7-ultra-pro" ? "Triple-color laser (listing)" : "Not stated"]],
      }))}
      labels={{
        quick: "The short answer",
        why: "Our read",
        skip: "Not for you if",
        verdict: "Which projector to buy",
        method: "Where the details come from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          We only link projectors that appeared in the XGIMI or Dangbei brand zone on AliExpress search, and we left out unbranded mini projectors and accessory listings. Specifications come from the sources named in each section. All of it is desk research. More on the process is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "brightness",
          heading: "CVIA, ISO and ANSI lumens",
          body: [
            "Projector brightness is quoted in several standards. CVIA is common on China-market XGIMI and Dangbei models, while ISO and ANSI lumens appear on other listings. These numbers are not interchangeable, so compare models quoted in the same standard, and treat maker figures as claims rather than measurements.",
            "Room light matters as much as brightness. A 400 to 500 lumen projector can look good in a dark bedroom, while a bright living room needs a much brighter laser model.",
          ],
        },
        {
          id: "software",
          heading: "China version or global version?",
          body: [
            "Several XGIMI and Dangbei models on AliExpress are China-market versions. They can ship with Chinese software, different streaming apps and a regional plug. If you need Netflix or other global apps, look for a listing that clearly says global version, like the Dangbei Emotn N2 listing, and check the language options.",
          ],
        },
        {
          id: "related-guides",
          heading: "More for movie nights",
          body: [
            <>
              For native 4K laser models, see our{" "}
              <Link href="/best-4k-laser-projectors-2026" className={link}>
                4K laser projector guide
              </Link>
              . If you stream from a TV instead, see our{" "}
              <Link href="/best-streaming-devices-2026" className={link}>
                streaming devices guide
              </Link>
              . For sound, our{" "}
              <Link href="/best-noise-cancelling-headphones-2026" className={link}>
                noise-cancelling headphones guide
              </Link>{" "}
              covers late-night listening, and the{" "}
              <Link href="/best-mesh-wifi-systems-2026" className={link}>
                mesh Wi-Fi guide
              </Link>{" "}
              helps if streaming buffers in the room where the projector sits.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Projector buying checklist",
        points: [
          { title: "Resolution", body: "Native 1080p is sharp enough for most rooms. Native 4K models cost more and are larger." },
          { title: "Brightness and room", body: "Match brightness to the room. Dark rooms can use smaller projectors, while bright rooms need a brighter laser model." },
          { title: "Throw and placement", body: "Check the throw ratio, optical zoom and lens shift. A built-in gimbal helps if you want to project onto a ceiling." },
          { title: "Software and apps", body: "Check whether the listing is a China version or a global version, and which streaming apps it supports." },
          { title: "Power and plug", body: "Check the plug type and, for USB-C models like the Play5, the power bank output required." },
        ],
      }}
      verdict={[
        "The XGIMI Z6X Pro (2026) is our pick for a portable laser projector, and the XGIMI Play5 is the compact choice for dark rooms.",
        "Choose the Dangbei Emotn N2 if you want a global version with major streaming apps, and the XGIMI X50 Ultra Max or Dangbei S7 Ultra Pro if you want native 4K for a home theater.",
      ]}
      faqTitle="Projector questions"
      faq={[
        { q: "Is 1080p enough for a projector?", a: "For most bedrooms and living rooms, native 1080p looks sharp. Native 4K matters more on very large screens and for home theater buyers." },
        { q: "How many lumens do I need?", a: "It depends on room light and the brightness standard used. Smaller projectors around 400 to 500 lumens suit dark rooms, while bright rooms need a brighter laser model." },
        { q: "Can I use a portable projector outdoors?", a: "Yes, after dark. Portable models like the Z6X Pro and Play5 are easy to move, but ambient light will wash out the picture." },
        { q: "Will Netflix work?", a: "It depends on the software version. The Dangbei Emotn N2 listing names the global version with Netflix, YouTube and Prime Video. China-market models may not include the same apps." },
      ]}
      topics={["home", "gaming"]}
    />
  );
}
