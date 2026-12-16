import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-podcast-microphones-2026";
const SEO_TITLE = "Best Podcast Microphones (2026)";
const TITLE = "Best Podcast Microphones in 2026: USB Mics to Buy";
const DESCRIPTION =
  "The best podcast microphones in 2026: the FIFINE AmpliGame AM8, the metal FIFINE K688 and the Maono PD200X. All three are dynamic mics with USB and XLR, sold by each brand's own AliExpress store. Check today's price.";
const IMG = illustrationPath("headphones");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "headphones" });
}

const products: RoundupProduct[] = [
  {
    id: "fifine-am8",
    name: "FIFINE AmpliGame AM8",
    label: "Best first mic",
    asin: "AE-FIFINE-AM8",
    url: ali("AE-FIFINE-AM8"),
    why: "A dynamic USB/XLR mic with a tap mute, a headphone jack and an RGB ring, sold by FIFINE's own store.",
    specs: [
      ["Connection", "USB-C and XLR"],
      ["Capsule", "Dynamic, cardioid"],
      ["Recording (maker)", "16-bit, 44.1 to 48 kHz"],
      ["Store", "FIFINE Official Store"],
    ],
    body: [
      "This page used to feature Audio-Technica, Rode and Shure mics. I found no genuine brand-store listings for those on AliExpress, so the guide now covers three dynamic microphones that FIFINE and Maono sell through their own stores there.",
      "The AM8 is the one I'd hand to a beginner. Tech4Gamers lists it as a dynamic cardioid mic with USB-C and XLR, a frequency response of 50 Hz to 16 kHz, and 16-bit recording at 44.1 or 48 kHz. It also notes the touch mute button, the headphone port and the RGB lighting.",
      "The same review is honest about the downsides. The body is partly plastic, the reviewer found the knobs loose, the mic can't be tilted while mounted, and there is no companion software. None of that ruins a voice recording, but it's why I'd treat the AM8 as a starter mic rather than a forever one.",
      "Its listing in the FIFINE Official Store showed more than 40,000 sales when I checked, which is a lot for any microphone.",
    ],
    skip: "you want a metal body, or you like adjusting a mic's tone from an app.",
    image: IMG,
  },
  {
    id: "fifine-k688",
    name: "FIFINE K688",
    label: "Best for a noisy room",
    asin: "AE-FIFINE-K688",
    url: ali("AE-FIFINE-K688"),
    why: "A solid metal dynamic mic with USB and XLR, separate knobs for gain and headphone volume, and a tight pickup pattern.",
    specs: [
      ["Connection", "USB and XLR"],
      ["Capsule", "Dynamic, cardioid"],
      ["Recording (maker)", "16-bit, 44.1 to 48 kHz"],
      ["Store", "FIFINE Official Store"],
    ],
    body: [
      "Soundphile Review calls the K688 well built, with a solid metal body and a semi-matte finish, and puts its weight at 323 g including the shock mount. It lists a dynamic cardioid capsule, 70 Hz to 15 kHz, and both USB and XLR. Over USB it records at 16-bit, 44.1 to 48 kHz.",
      "The layout is practical. There's a touch mute on top, and on the back sit the USB-C and XLR ports, a headphone output and two knobs, one for mic gain and one for headphone volume. Soundphile liked that the knobs have some resistance, which makes small adjustments easier.",
      "For a home room, the useful part is how it handles noise. Soundphile played music behind the mic at roughly the volume of the voice and found it barely audible in the recording at normal levels. Digital Reviews Network made a similar point: speak into it from about 2 to 6 inches, and a chatty child or a loud film in the same room only just came through.",
      "The catch is the flip side of that. Digital Reviews Network says it isn't a mic for ambient sound or two people facing each other, and notes that no stand comes in the box. The shock mount takes 5/8-inch threads, so plan on an arm.",
    ],
    skip: "you need a stand included, or you record more than one person on one mic.",
    image: IMG,
  },
  {
    id: "maono-pd200x",
    name: "Maono PD200X",
    label: "Best to grow into",
    asin: "AE-MAONO-PD200X",
    url: ali("AE-MAONO-PD200X"),
    why: "A metal dynamic mic with USB and XLR, 24-bit recording over USB, and Maono's own software for EQ and compression.",
    specs: [
      ["Connection", "USB-C and XLR"],
      ["Capsule", "Dynamic, cardioid"],
      ["Recording (maker)", "24-bit / 48 kHz"],
      ["Store", "maono Official Store"],
    ],
    body: [
      "The PD200X is the one with room to grow. Alitu lists it as a dynamic cardioid mic that works over USB or XLR, recording at 24-bit / 48 kHz with a 40 Hz to 16 kHz response. RadioKing describes an all-metal body and says it feels solid.",
      "Alitu, which is part of The Podcast Host, found the voice came through well and without reverb in a normal room, and said it would use the mic for podcasting without a doubt. Its one small complaint was the single dial that switches between gain and headphone volume, with only a green or blue light to show which one you're changing.",
      "RadioKing liked the free Maono Link software, which adds EQ presets, a limiter and compression, and noted that it only works in USB mode. It also listed the downsides: a plastic shock mount, levels shown only by the brightness of a light, and no XLR cable in the box.",
    ],
    skip: "you never plan to use software or an interface, and want the simplest controls. The K688 has separate knobs.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Audio"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="I'd start most people on the FIFINE AmpliGame AM8, a simple dynamic USB/XLR mic. If your room is noisy or echoey, the metal FIFINE K688 holds back background sound well when you talk close to it. And if you want software control and 24-bit recording, the Maono PD200X is the one to grow into."
      intro={[
        "Your room matters more than the microphone. A modest dynamic in a carpeted bedroom will usually sound better than a pricey condenser in a kitchen.",
        "All three picks below are dynamic cardioid mics with both USB and XLR, so no interface is needed on day one. Each is sold by the brand's own AliExpress store.",
      ]}
      hero={{ src: IMG, alt: "USB podcast microphones" }}
      tableTitle="Three dynamic mics, three reasons to pick one"
      tableColumns={["Connection", "Capsule"]}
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
          Specs here come from the reviews I name in each section: Tech4Gamers for the AM8, Soundphile Review and Digital
          Reviews Network for the K688, and Alitu and RadioKing for the PD200X. Store names and sales counts come from
          AliExpress search results. I haven't recorded with any of these myself. How the site works is on the{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>{" "}
          page.
        </p>
      }
      extra={[
        {
          id: "usb-vs-xlr",
          heading: "USB or XLR, in plain terms",
          body: [
            "USB gets you from the mic to the computer on one cable. XLR needs an audio interface or mixer, but lets you add more mics and swap gear piece by piece. For a solo show, USB is the easier first step. All three mics here have both.",
            "Over XLR, the onboard mute, headphone jack and lights generally stop working, because those features run through the USB connection. Soundphile Review notes that the K688's mute and knobs need USB power even when you use XLR.",
            <>
              Setting up a small desk? There's a short piece on the{" "}
              <Link href="/ultra-mini-webcam" className={link}>
                ultra-mini webcam
              </Link>
              , and the{" "}
              <Link href="/best-noise-cancelling-headphones-2026" className={link}>
                noise-cancelling headphones guide
              </Link>{" "}
              covers something to listen back on.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Pick by room, not by spec sheet",
        points: [
          { title: "Noisy or echoey room", body: "Talk close to a dynamic mic. The K688's tight pattern kept loud background sound low in the reviews I read." },
          { title: "Quiet, soft room", body: "Any of these will do. A rug, curtains and a couch do more than any acoustic foam you can buy." },
          { title: "Stands and arms", body: "None of the reviews I read mentions a desk stand in the K688 or PD200X box. Budget for a boom arm." },
        ],
      }}
      verdict={[
        "For most people, the AM8. It's easy, widely bought from FIFINE's own store, and fine for a first show.",
        "The K688 if background noise is your problem and you want a metal body. The PD200X if you want 24-bit recording and software you can shape the sound with.",
      ]}
      faqTitle="Before you buy"
      faq={[
        { q: "Do I need an audio interface?", a: "Not to start. All three plug straight into a computer over USB. The XLR output is for an interface you might buy later." },
        { q: "Dynamic or condenser for a first mic?", a: "Dynamic, unless your room is genuinely quiet. Condensers hear more of everything, including the room." },
        { q: "Will these work for Zoom or streaming?", a: "Yes. Once your computer sees the USB mic as an input, call and streaming apps will use it. Wear headphones to avoid echo." },
        { q: "Why did the picks change?", a: "The earlier picks were Audio-Technica, Rode and Shure mics. I couldn't find them sold by a genuine brand store on AliExpress, so this guide now uses mics from FIFINE's and Maono's own stores." },
      ]}
      topics={["audio"]}
    />
  );
}
