import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-podcast-microphones-2026";
const SEO_TITLE = "Best Podcast Microphones (2026)";
const TITLE = "Best Podcast Microphones in 2026: USB Mics to Buy";
const DESCRIPTION =
  "The best podcast microphones in 2026: Audio-Technica AT2040USB for most home rooms, the official Rode NT-USB+ and DS2 arm for quieter spaces, and the Shure MV7+ if you may add an interface later. Check today's price.";
const IMG = illustrationPath("headphones");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "headphones" });
}

const products: RoundupProduct[] = [
  {
    id: "at2040usb",
    name: "Audio-Technica AT2040USB",
    label: "Best overall",
    url: amz("B0C2G4PGYS"),
    why: "A dynamic USB mic with a mute button and a headphone jack, and it doesn't hear the whole room.",
    specs: [
      ["Connection", "USB-C, no audio interface required"],
      ["Capsule", "Dynamic, hypercardioid"],
      ["Monitoring", "Headphone jack with zero-latency monitoring, mute button"],
      ["Recording (maker)", "Up to 24-bit / 96 kHz"],
    ],
    body: [
      "Start here if you've never recorded anything before. Audio-Technica built the AT2040USB as a dynamic mic with a hypercardioid pattern, which means it rejects more sound from the sides and back than a typical condenser. In a bedroom with a laptop fan and a street outside, that's worth more than any spec.",
      "The practical bits are good too. There's a headphone jack with volume and a mix knob for blending your voice with computer audio, a capacitive mute button with a blue/red LED ring, and an integrated shock mount. A USB-C to USB-A cable and a USB-A to USB-C adapter come in the box, per Audio-Technica. Mind that this link is the mic alone, with no arm.",
      "Dynamic mics reward close talking. Keep your mouth a few fingers from the windscreen and don't expect it to sound open from two feet away. I think that's a fair trade for most home rooms.",
    ],
    skip: "you already know you'll move to XLR, or you want the airy, detailed sound a condenser gives in a quiet room.",
    image: IMG,
  },
  {
    id: "rode-nt-usb-plus",
    name: "Rode NT-USB+ with DS2 Arm",
    label: "Best in a quiet room",
    url: amz("B0D59VGYR7"),
    why: "A USB condenser that rewards a quiet, soft room, sold here with Rode's own DS2 arm.",
    specs: [
      ["Connection", "USB-C, computer or mobile with a compatible adapter"],
      ["Capsule", "Condenser"],
      ["Monitoring", "Zero-latency headphone monitoring"],
      ["In the box (this listing)", "NT-USB+ microphone and official Rode DS2 desk arm"],
    ],
    body: [
      "This is a different animal. Rode describes a studio-grade condenser capsule with a tight cardioid pattern, a high-gain preamp, USB-C, a detachable pop filter, and a desktop stand in the box. The DS2 arm in this listing replaces that stand with something that holds the mic at your mouth instead of in front of the keyboard.",
      "Condensers hear more. That's what makes voices sound open, and it's also why they pick up the neighbor's mower. I wouldn't put one in a hard-walled room without rugs, curtains or a bookshelf behind you. If your space is already quiet, it's the one I'd choose for sound.",
      "Rode says it works with phones and tablets too, over USB-C or with the right adapter. That's handy for recording on the road.",
    ],
    skip: "you don't want to spend on an arm you may not need, or the room echoes. The AT2040USB is easier in a live room.",
    image: IMG,
  },
  {
    id: "shure-mv7-plus",
    name: "Shure MV7+",
    label: "Best to grow into",
    url: amz("B0CTJ7PVN1"),
    why: "One dynamic mic with both USB-C and XLR, plus a lot of onboard processing, if you'll tolerate the software.",
    specs: [
      ["Connection", "USB-C and XLR"],
      ["Capsule", "Dynamic, foam windscreen"],
      ["Controls", "Touch mute with level display"],
      ["Use", "Podcasting, streaming, and voice recording"],
    ],
    body: [
      "On sound, reviewers are positive. MusicTech called the raw capture smoother than the original MV7 and said the new denoiser works well on hiss and room noise, though it also wrote that the control software was incomplete and that it noticed some latency when headphone volume was low. Those are the things I'd weigh before paying the extra.",
      "The Podcast Host, which reviewed it for podcasting, found that the DSP features need Shure's desktop software and only work over USB. It also ran into trouble using a USB-A adapter or a hub, which is worth knowing if your laptop has no USB-C port. The XLR output skips the processing, so if you move to an interface, you'd be relying on that interface's preamp and your own settings.",
      "None of that makes it a bad purchase. The pitch is that one microphone covers both worlds, and I'd lean toward it if you already talk about adding a mixer or a second guest mic.",
    ],
    skip: "you want plug-in-and-forget simplicity. The AT2040USB has fewer settings to worry about.",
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
      answer="I'd start most people on the Audio-Technica AT2040USB, a dynamic USB mic that copes with ordinary rooms. If your room is already quiet, the Rode NT-USB+ with the DS2 arm sounds more open. And if XLR is in your future, the Shure MV7+ covers both connections."
      intro={[
        "Your room matters more than the microphone. A modest dynamic in a carpeted bedroom will usually sound better than a pricey condenser in a kitchen.",
        "That's the lens for all three picks below. They're all USB, so no interface is needed on day one, and I've picked them to cover three different rooms and plans, not three versions of the same mic.",
      ]}
      hero={{ src: IMG, alt: "USB podcast microphones" }}
      tableTitle="Three mics, three kinds of room"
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
          Specs here come from Audio-Technica's and Rode's product pages. The Shure remarks come from the MusicTech and
          The Podcast Host reviews, which I name where I quote them. I haven't recorded with any of these myself. How
          the site works is on the{" "}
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
            "USB gets you from the mic to the computer on one cable. XLR needs an audio interface or mixer, but lets you add more mics and swap gear piece by piece. For a solo show, USB is the easier first step. The MV7+ is the only one here with both.",
            "A boom arm, a shock mount and a quiet room help more than a bigger sample rate.",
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
          { title: "Noisy or echoey room", body: "Go dynamic. The AT2040USB and MV7+ pick up less of the room if you talk close to them." },
          { title: "Quiet, soft room", body: "A condenser like the NT-USB+ will sound more open. A rug, curtains and a couch do more than any acoustic foam you can buy." },
          { title: "Bundles", body: "The Rode link is Rode's own mic and DS2 arm combo. If a listing swaps in a no-name arm, check the reviews on the arm separately." },
        ],
      }}
      verdict={[
        "For most people, the AT2040USB. I like that it's forgiving and plugs in without fuss.",
        "The NT-USB+ if your room is already quiet and you want a sound closer to a studio. The MV7+ if you know XLR is coming, and you're okay spending time in the software.",
      ]}
      faqTitle="Before you buy"
      faq={[
        { q: "Do I need an audio interface?", a: "Not for the AT2040USB or the NT-USB+, which plug straight into a computer. The Shure also works over USB. Its XLR output is for the interface you might buy later." },
        { q: "Dynamic or condenser for a first mic?", a: "Dynamic, unless your room is genuinely quiet. Condensers hear more of everything, including the room." },
        { q: "Will these work for Zoom or streaming?", a: "Yes. Once your computer sees the USB mic as an input, call and streaming apps will use it. Wear headphones to avoid echo." },
        { q: "Is the Shure MV7+ worth the extra?", a: "Only if you want XLR down the line or the onboard processing. Reviewers praise the sound but note software and latency quirks, so it's not the simplest option." },
      ]}
      topics={["audio"]}
      dealBox={{ productName: "Podcast Microphones", href: `https://www.amazon.com/s?k=podcast+microphone&tag=${TAG}` }}
    />
  );
}
