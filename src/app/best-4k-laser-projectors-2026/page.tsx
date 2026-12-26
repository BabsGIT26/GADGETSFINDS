import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-4k-laser-projectors-2026";
const SEO_TITLE = "Best 4K Home Theater Projectors in 2026";
const TITLE = "Best 4K Laser Projectors for Home Theater in 2026";
const DESCRIPTION =
  "4K laser projectors in 2026: XGIMI RS30 Ultra, RS30 Ultra Max and X50 Ultra, plus Dangbei S9 Ultra Max, compared by brightness, contrast and lens shift.";
const IMG = illustrationPath("tv");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "tv" });
}

const products: RoundupProduct[] = [
  {
    id: "xgimi-rs30-ultra",
    name: "XGIMI RS30 Ultra",
    label: "Best 4K pick for gaming and movies",
    url: ali("AE-XGIMI-RS30-ULTRA"),
    why: "A native 4K triple-color laser projector from the RS30 series, with low-latency gaming features and wide lens shift.",
    specs: [
      ["Resolution", "Native 4K, RS30 series"],
      ["Brightness", "5,200 CVIA lumens and 6,100 ISO lumens (Gizmochina)"],
      ["Light source", "QuaLas42 triple-color laser"],
      ["Lens", "Optical zoom 1.2-1.5:1, vertical shift +/-130%, horizontal shift +/-50%"],
      ["Gaming", "Up to 240Hz, 1ms response, VRR and AMD FreeSync Premium (Gizmochina)"],
    ],
    body: [
      "The RS30 Ultra is the RS30 model aimed at people who want one projector for films and games. Gizmochina reports that the RS30 series uses native 4K resolution, and that the RS30 Ultra reaches 6,100 ISO lumens and 5,200 CVIA lumens. The AliExpress listing title quotes 7,000 ISO lumens, so treat the listing figure and the launch report as separate claims and compare models in the same brightness standard.",
      "Gizmochina says the RS30 series uses XGIMI's QuaLas42 laser engine with 20 laser diodes and 98% BT.2020 coverage, with a claimed Delta E below 0.8. The optical zoom throw ratio is 1.2-1.5:1, which Gizmochina says gives a 100-inch image from about 2.7 to 3.4 meters. Vertical lens shift is plus or minus 130% and horizontal shift is plus or minus 50%, which helps when the projector cannot sit in the center of the screen.",
      "For games, the series uses a MediaTek MT9681 chip and a dedicated gaming processor, with up to 240Hz, a 1ms response time, VRR and AMD FreeSync Premium. Gizmochina lists dual HDMI 2.1 ports with eARC, Wi-Fi 6, Bluetooth 5.2, 3GB of RAM and 64GB of storage, GMUI 6.0, and dual 12W Harman Kardon speakers. The RS30 series launched in China, and Gizmochina says a global Horizon version was expected later. Check the software language, apps and plug on the listing.",
    ],
    pros: [
      "Native 4K with a triple-color laser",
      "Gaming features including 240Hz, VRR and FreeSync Premium",
      "Optical zoom and wide lens shift",
    ],
    cons: [
      "China launch, so check software and warranty",
      "Listing brightness and launch brightness do not match",
      "3GB of RAM is modest for a flagship",
    ],
    buy: "Buyers who want a native 4K laser projector that also suits console and PC gaming.",
    skip: "you need a confirmed global software version before you order.",
  },
  {
    id: "xgimi-rs30-ultra-max",
    name: "XGIMI RS30 Ultra Max",
    label: "Best RS30 model for contrast",
    url: ali("AE-XGIMI-RS30-ULTRA-MAX"),
    why: "The top RS30 model, with a dual-blade aperture that raises native contrast to 7,000:1.",
    specs: [
      ["Resolution", "Native 4K, RS30 series"],
      ["Brightness", "6,800 ISO lumens (Gizmochina); listing says 5,700 CVIA lumens"],
      ["Contrast", "7,000:1 native, up to 80,000:1 dynamic (Gizmochina)"],
      ["Light source", "QuaLas42 triple-color laser"],
      ["Lens", "Optical zoom 1.2-1.5:1, vertical shift +/-130%, horizontal shift +/-50%"],
    ],
    body: [
      "The RS30 Ultra Max sits above the RS30 Ultra in the same series. Gizmochina reports that it keeps the same core optical system but adds a dual-blade bionic aperture that adjusts up to F/7.0, raising native contrast to 7,000:1. Dynamic contrast is quoted up to 80,000:1, and brightness is quoted at 6,800 ISO lumens.",
      "The AliExpress listing title says 5,700 CVIA lumens and mentions full-link 4K at 120Hz. CVIA and ISO lumens are different standards, so do not compare 5,700 CVIA directly with the 6,800 ISO figure. The useful difference versus the RS30 Ultra is contrast control, not a simple brightness ranking.",
      "Like the rest of the RS30 series, it has optical zoom from 1.2:1 to 1.5:1, lens shift, dual HDMI 2.1, and the gaming features Gizmochina lists for the lineup. It is a China-market flagship. Check language, streaming apps and the plug before ordering.",
    ],
    pros: [
      "Higher native contrast than the RS30 Ultra, per Gizmochina",
      "Dual-blade aperture for dark-scene control",
      "Same flexible lens shift as the RS30 series",
    ],
    cons: [
      "Costs more than the RS30 Ultra at launch",
      "China-market software",
      "Brightness is quoted in mixed standards",
    ],
    buy: "Home theater buyers who care most about contrast and dark scenes in the RS30 lineup.",
    skip: "you mainly want the lower-priced RS30 Ultra for mixed gaming and movies.",
  },
  {
    id: "xgimi-x50-ultra",
    name: "XGIMI X50 Ultra",
    label: "Best bright cinema-style XGIMI",
    url: ali("AE-XGIMI-X50-ULTRA"),
    why: "A native 4K RGB laser projector rated at 6,000 CVIA lumens, with a wider optical zoom than the RS30 series.",
    specs: [
      ["Resolution", "Native 4K, 3840 x 2160"],
      ["Brightness", "6,000 CVIA lumens (Gizmochina)"],
      ["Contrast", "9,000:1 native, 90,000:1 dynamic (Gizmochina)"],
      ["Light source", "RGB pure laser"],
      ["Lens", "Lossless optical zoom, throw ratio 0.98-2.0:1, lens shift"],
      ["Weight", "7.6kg (Gizmochina)"],
    ],
    body: [
      "The X50 Ultra is the step below the X50 Ultra Max, which is covered in our portable and smart projector guide. Gizmochina reports that the X50 Ultra shares the X50 Ultra Max design but is rated at 6,000 CVIA lumens and 9,000:1 native contrast, rising to 90,000:1 with dynamic contrast. The AliExpress listing title says 6,000 ISO lumens, which is a different standard from CVIA.",
      "Gizmochina lists the same MediaTek MT9681 processor, 4GB of RAM and 64GB of storage, GMUI 6, and support for AirPlay, DLNA and the XGIMI app. Both X50 models use an all-metal chassis, vertical lens shift of plus or minus 130% and horizontal shift of plus or minus 50%. The X50 Ultra weighs 7.6kg, and noise is listed at up to 28 dB.",
      "The zoom range of 0.98-2.0:1 is wider than the 1.2-1.5:1 range Gizmochina gives for the RS30 series, so the X50 Ultra is easier to place in rooms of different depths. It launched in China. Check the software version and warranty for your region.",
    ],
    pros: [
      "Native 4K with high CVIA brightness",
      "Wider optical zoom than the RS30 series",
      "Lens shift for off-center placement",
    ],
    cons: [
      "Heavy at 7.6kg",
      "China launch",
      "Less contrast than the X50 Ultra Max, per Gizmochina",
    ],
    buy: "Buyers who want a bright native 4K XGIMI with a wide zoom range and flexible placement.",
    skip: "you want a lighter projector, or the extra contrast of the X50 Ultra Max.",
  },
  {
    id: "dangbei-s9-ultra-max",
    name: "Dangbei S9 Ultra Max",
    label: "Best Dangbei for native contrast",
    url: ali("AE-DANGBEI-S9-ULTRA-MAX"),
    why: "A 4K triple-color laser flagship rated at 5,800 CVIA lumens and 11,000:1 native contrast.",
    specs: [
      ["Resolution", "4K, triple-color laser"],
      ["Brightness", "5,800 CVIA lumens and 6,800 ISO lumens (IT Home)"],
      ["Contrast", "11,000:1 native, 100,000:1 dynamic (IT Home)"],
      ["Light source", "Triple-color laser, ELRS eclipse optical engine 2.0"],
      ["Lens", "Master gold-ring lens, optical zoom listed on AliExpress"],
    ],
    body: [
      "The Dangbei S9 Ultra Max is the Dangbei alternative to the XGIMI flagships. IT Home reports that Dangbei launched it in October 2026 as a professional cinema picture flagship, with 4K triple-color laser projection, 5,800 CVIA lumens and 6,800 ISO lumens. Native contrast is quoted at 11,000:1 and dynamic contrast at 100,000:1, with a manual aperture from F2.0 to F7.0.",
      "IT Home also lists 100% DCI-P3 coverage, a color gamut area of 110% BT.2020, Delta E of 0.8 or lower, Dolby Vision, and algorithms meant to reduce rainbow artifacts and laser speckle. The lens is described as a 61mm master gold-ring lens with 17 elements. The AliExpress listing title mentions optical zoom and 5,800 CVA, which appears to be the same CVIA figure with a shortened label.",
      "It uses a MediaTek MT9681 chip, according to IT Home. Like the XGIMI models here, it is a China launch. Check the interface language, apps and plug on the listing, and compare its CVIA brightness with other CVIA figures rather than with ISO lumens.",
    ],
    pros: [
      "High native contrast, 11,000:1 per IT Home",
      "Triple-color laser with Dolby Vision",
      "Manual aperture for black levels and highlights",
    ],
    cons: [
      "China launch, so check software and warranty",
      "Large home theater projector, not a travel model",
    ],
    buy: "Home theater buyers who want a Dangbei 4K laser projector with strong native contrast.",
    skip: "you want a compact projector or confirmed global apps.",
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
      answer="For a 4K laser projector that also suits gaming, the XGIMI RS30 Ultra is the balanced pick. The RS30 Ultra Max is the RS30 choice for higher native contrast, the XGIMI X50 Ultra is the brighter cinema-style option with a wider zoom, and the Dangbei S9 Ultra Max is the Dangbei flagship with the highest native contrast in this group."
      intro={[
        "A 4K laser projector is a different purchase from a small portable projector. These models are built for a living room or a dedicated theater: native or 4K laser pictures, optical zoom, lens shift and high brightness. They are also large, and several listings on AliExpress are China-market versions.",
        "We have not tested these projectors ourselves. Specifications come from the launch reports named in each section, mainly Gizmochina for the XGIMI models and IT Home for the Dangbei S9 Ultra Max. Every listing linked below appeared in the XGIMI or Dangbei brand section on AliExpress search when we checked in December 2026.",
      ]}
      hero={{ src: IMG, alt: "4K laser projector buying guide illustration" }}
      tableTitle="Four 4K laser projectors compared"
      tableColumns={["Resolution", "Brightness", "Light source"]}
      products={products.map((product) => ({ ...product, image: IMG }))}
      labels={{
        quick: "The short answer",
        why: "Our read",
        skip: "Not for you if",
        verdict: "Which 4K projector to buy",
        method: "Where the details come from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          We only link projectors that appeared in the XGIMI or Dangbei brand zone on AliExpress search, and we left out unbranded 4K projectors and accessory listings. Specifications come from the sources named in each section. All of it is desk research. More on the process is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "brightness",
          heading: "How to compare brightness and contrast",
          body: [
            "These projectors are advertised in CVIA lumens, ISO lumens, or both. The numbers are not interchangeable. A listing that says 7,000 ISO lumens is not automatically brighter than a launch report that says 5,200 CVIA lumens. Compare figures that use the same standard, and treat maker numbers as claims.",
            "Contrast matters in dark scenes. Native contrast is the more useful figure for black levels. Dynamic contrast is measured with the light output changing, so it is usually much higher and less comparable across brands.",
          ],
        },
        {
          id: "placement",
          heading: "Zoom, lens shift and room size",
          body: [
            "Optical zoom changes image size without digital cropping. Lens shift moves the picture up, down or sideways without tilting the projector, which avoids keystone correction. The RS30 series is listed with a 1.2-1.5:1 throw ratio. The X50 Ultra is listed with a wider 0.98-2.0:1 range. Measure the distance from the lens to the screen before you choose.",
            "These are heavy projectors. The X50 Ultra is listed at 7.6kg. Plan a stable shelf, cabinet or ceiling mount, and leave space for airflow.",
          ],
        },
        {
          id: "software",
          heading: "China version or global version?",
          body: [
            "The RS30, X50 and S9 models linked here launched in China. They can ship with Chinese software, different streaming apps and a regional plug. If you need Netflix or other global apps, check the listing language and app list before you buy. Our portable projector guide covers the Dangbei Emotn N2, whose listing names the global version.",
          ],
        },
        {
          id: "related-guides",
          heading: "Related guides",
          body: [
            <>
              For smaller models, see our{" "}
              <Link href="/best-portable-projectors-2026" className={link}>
                portable smart projector guide
              </Link>
              . If you use a mini PC as a media player, see the{" "}
              <Link href="/best-mini-pcs-2026" className={link}>
                mini PC guide
              </Link>
              . For streaming sticks and boxes, see the{" "}
              <Link href="/best-streaming-devices-2026" className={link}>
                streaming devices guide
              </Link>
              , and for a stable connection in the theater room, see the{" "}
              <Link href="/best-mesh-wifi-systems-2026" className={link}>
                mesh Wi-Fi guide
              </Link>
              .
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "4K laser projector buying checklist",
        points: [
          { title: "Resolution", body: "Confirm native 4K if that is the reason you are buying. Some projectors advertise 4K support without a native 4K chip." },
          { title: "Brightness standard", body: "Match CVIA with CVIA, and ISO with ISO. Also match brightness to room light. A bright living room needs more output than a dark theater." },
          { title: "Contrast", body: "Prefer native contrast figures when you compare dark-scene performance. Treat dynamic contrast as a secondary claim." },
          { title: "Lens", body: "Check throw ratio, optical zoom and lens shift so the projector can fill your screen from the place you can actually put it." },
          { title: "Software and plug", body: "Check whether the listing is a China version, which apps it includes, and which plug ships with it." },
          { title: "Gaming", body: "If you game, look for high refresh rates, low latency, VRR and HDMI 2.1. The RS30 series is the gaming-focused lineup in this guide." },
        ],
      }}
      verdict={[
        "The XGIMI RS30 Ultra is our pick if you want one native 4K laser projector for movies and games. Choose the RS30 Ultra Max if contrast in dark scenes matters more.",
        "The XGIMI X50 Ultra suits buyers who want high CVIA brightness and a wider zoom range. The Dangbei S9 Ultra Max is the Dangbei choice when native contrast is the priority.",
      ]}
      faqTitle="4K laser projector questions"
      faq={[
        { q: "Is a 4K laser projector worth it over 1080p?", a: "It is worth it if you sit close to a large screen or want a dedicated home theater. For a bedroom or occasional movie night, a 1080p portable projector is simpler and easier to move." },
        { q: "What is the difference between CVIA and ISO lumens?", a: "They are different brightness standards. A higher number in one standard does not mean the projector is brighter than a lower number in the other. Compare like with like." },
        { q: "Do these projectors support Netflix?", a: "The models in this guide launched in China. App support depends on the software version. Check the listing before you order if specific streaming apps matter." },
        { q: "Do I need lens shift?", a: "Lens shift helps when the projector cannot be centered on the screen. It moves the image without tilting the projector, which keeps the picture rectangular." },
        { q: "Which model is better for gaming?", a: "The XGIMI RS30 series is the one Gizmochina describes with 240Hz, 1ms response, VRR and AMD FreeSync Premium. Check the input lag claims on the listing for the exact model." },
      ]}
      topics={["home", "gaming"]}
    />
  );
}
