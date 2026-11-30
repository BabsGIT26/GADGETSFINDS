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
    why: "A plug-and-play dynamic USB mic that is more forgiving in a normal room.",
    specs: [
      ["Connection", "USB-C, no audio interface required"],
      ["Capsule", "Dynamic, hypercardioid"],
      ["Monitoring", "Headphone jack with zero-latency monitoring, mute button"],
      ["Recording (maker)", "Up to 24-bit / 96 kHz"],
    ],
    body: [
      "This is the microphone most first-time podcasters and gift buyers should open first. The AT2040USB is a dynamic USB mic, so it plugs straight into a computer and tends to pick up less of the room than a condenser. Audio-Technica gives it a hypercardioid pattern, a USB-C connection, a headphone jack for direct monitoring, a mute control, and recording up to 24-bit / 96 kHz. The listing includes a USB-C to USB-A cable and a USB-A to USB-C adapter. This link is the standalone microphone, not a boom-arm bundle.",
      "A dynamic USB mic is the safer gift when you cannot know how quiet the recipient's room is. Keyboards, a hallway, or a window will still be audible if the gain is high, but this style of mic is built to focus on a voice close to the capsule.",
    ],
    skip: "the room is already quiet and you want a more detailed condenser, or you know you will move to XLR later this year. Look at the NT-USB+ or the MV7+.",
    image: IMG,
  },
  {
    id: "rode-nt-usb-plus",
    name: "Rode NT-USB+ with DS2 Arm",
    label: "Best in a quiet room",
    url: amz("B0D59VGYR7"),
    why: "Rode's USB condenser, in the official bundle with the DS2 desk arm, for a quiet room.",
    specs: [
      ["Connection", "USB-C, computer or mobile with a compatible adapter"],
      ["Capsule", "Condenser"],
      ["Monitoring", "Zero-latency headphone monitoring"],
      ["In the box (this listing)", "NT-USB+ microphone and official Rode DS2 desk arm"],
    ],
    body: [
      "The NT-USB+ is Rode's current USB condenser for voice, streaming, and music in a treated or naturally quiet room. Condensers are more sensitive than dynamics, which is why they can sound more open — and why they also pick up fans, traffic, and echo. Rode rates it at 24-bit / 48 kHz and includes zero-latency headphone monitoring so the speaker can hear themselves without a delay.",
      "The link here is Rode's official bundle of that microphone plus the DS2 desktop studio arm, not a third-party kit with a no-name stand. Amazon's product catalog does not currently return a live photo or price for the microphone-only listing, so this official variant is the one we can show. It will usually cost more than the mic alone because the arm is included. Choose it when the desk is in a quiet office, a closet-turned-booth, or a room with soft furnishings.",
    ],
    skip: "you already have a stand and only wanted the microphone, or the room is untreated or noisy. The AT2040USB or the MV7+ will be easier in a live room.",
    image: IMG,
  },
  {
    id: "shure-mv7-plus",
    name: "Shure MV7+",
    label: "Best to grow into",
    url: amz("B0CTJ7PVN1"),
    why: "USB-C and XLR in one dynamic mic, so it still works if you add an interface later.",
    specs: [
      ["Connection", "USB-C and XLR"],
      ["Capsule", "Dynamic, with a built-in pop filter"],
      ["Controls", "LED touch panel, auto level"],
      ["Use", "Podcasting, streaming, and voice recording"],
    ],
    body: [
      "The MV7+ is the step-up gift: a Shure dynamic microphone with both USB-C and XLR. You can plug it into a laptop on day one, then later run the same mic into an audio interface or mixer without buying a second microphone. Shure includes an LED touch panel, an auto-level feature, and a built-in pop filter. This link is the black hardware-only listing, not a bundle that adds a stand.",
      "It usually costs more than the AT2040USB. That extra money is worth it if the person already talks about adding an interface, recording interviews with a second mic, or keeping the same voice sound as the setup grows. For a first USB-only mic in a regular room, the Audio-Technica is the more direct buy.",
    ],
    skip: "you only need a simple USB mic and want to spend less. The AT2040USB covers that job.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Audio"
      title={TITLE}
      updated="November 30, 2026"
      description={DESCRIPTION}
      answer="The best podcast microphone for most people in 2026 is the Audio-Technica AT2040USB: a dynamic USB mic that plugs into a computer and is more forgiving in a normal room. Choose the official Rode NT-USB+ and DS2 arm if the room is already quiet, and the Shure MV7+ if you want USB now and XLR later."
      intro={[
        "Google's 2026 Holiday 100, published November 9, 2026, said searches for “podcast microphone” rose 115% this year. That is a gift-season spike, not a reason to buy a complex XLR studio. The three mics below work over USB on day one. None of them needs an audio interface unless you later choose the Shure and plug it into one.",
      ]}
      hero={{ src: IMG, alt: "USB podcast microphones" }}
      tableTitle="Podcast microphones compared"
      tableColumns={["Connection", "Capsule"]}
      products={products}
      extra={[
        {
          id: "usb-vs-xlr",
          heading: "USB or XLR, and what else you may need",
          body: [
            "A USB microphone is the right starting point for a solo podcast, YouTube voiceover, or calls: one cable, the computer's software, and optional headphones in the mic's headphone jack. An XLR microphone needs a separate audio interface or mixer. The MV7+ is the only pick here that can do both. A boom arm, a shock mount, and a quiet room help any of these mics more than a jump in bit depth.",
            <>
              If you are building a small desk setup, a compact camera can sit next to the mic; see our{" "}
              <Link href="/ultra-mini-webcam" className={link}>
                ultra-mini webcam
              </Link>{" "}
              page. For listening back on a plane or a noisy commute, see our{" "}
              <Link href="/best-noise-cancelling-headphones-2026" className={link}>
                noise-cancelling headphones guide
              </Link>
              .
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "How to choose a podcast microphone",
        intro: "The room and the cable matter more than a marketing sample rate.",
        points: [
          { title: "Dynamic vs condenser", body: "Dynamic mics (AT2040USB, MV7+) are usually kinder in untreated rooms. Condensers (NT-USB+) sound more open in a quiet, soft-furnished space and more harsh in a live one." },
          { title: "USB is enough to start", body: "If the goal is one voice into a laptop, USB is simpler. Choose XLR, or a USB/XLR hybrid, only if you already plan an interface or multiple mics." },
          { title: "Watch the bundles", body: "A third-party listing that adds a no-name arm and a cloth is not always a better deal. The NT-USB+ link on this page is Rode's official microphone and DS2 arm listing, not a third-party kit." },
          { title: "Software", body: "These mics work with common recording apps on a computer. Check the maker's page if you need official mobile app support or a specific phone adapter." },
        ],
      }}
      verdict={[
        "Buy the Audio-Technica AT2040USB for most people and most rooms. Choose the official Rode NT-USB+ and DS2 arm only if the room is already quiet, and the Shure MV7+ if USB today and XLR later is the plan.",
      ]}
      faqTitle="Podcast microphone questions"
      faq={[
        { q: "What is the best podcast microphone in 2026?", a: "The Audio-Technica AT2040USB for most people. It is a dynamic USB microphone that is more forgiving in a normal room. Pick the official Rode NT-USB+ and DS2 arm for a quiet room, or the Shure MV7+ if you want USB and XLR on the same mic." },
        { q: "Do I need an audio interface for a podcast mic?", a: "Not for the USB models on this page. The AT2040USB and the NT-USB+ plug into a computer. The MV7+ also has USB-C; its XLR jack is for a future interface or mixer." },
        { q: "Is a USB or XLR microphone better for podcasting?", a: "USB is better for a first solo setup. XLR is better when you already have an interface, need more than one mic, or want more control over gain and processing." },
        { q: "What is the best podcast microphone for a beginner?", a: "The AT2040USB. It is plug-and-play, dynamic, and less likely to record the whole room than a condenser." },
        { q: "Can I use a podcast microphone for Zoom or streaming?", a: "Yes. Once the computer recognizes the USB mic as the input, it works in common call and streaming apps. Use headphones to avoid echo." },
      ]}
      topics={["audio"]}
      dealBox={{ productName: "Podcast Microphones", href: `https://www.amazon.com/s?k=podcast+microphone&tag=${TAG}` }}
    />
  );
}
