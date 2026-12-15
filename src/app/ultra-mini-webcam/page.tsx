import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/ultra-mini-webcam";
const AMAZON = "https://www.amazon.com/OBSBOT-Lightweight-Microphone-Space-Grey/dp/B0D9W7J9SK?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "OBSBOT Meet 2 4K Webcam: Specs and Tips",
    description: "OBSBOT Meet 2: a 40 g 4K webcam with a 1/2-inch sensor, AI auto framing, PDAF autofocus and dual mics. 4K30 or 1080p60. Who it suits, drawbacks and tips.",
    kind: "webcam",
    ogImage: "https://www.gadgets-finds.com/og/card/ultra-mini-webcam",
    cardTitle: "OBSBOT Meet 2 AI 4K Webcam",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/webcam.svg",
  "category": "Video",
  "name": "OBSBOT Meet 2 AI 4K Webcam",
  "headings": {
    "whoFor": "Who should get it",
    "goodFit": "A fit if you",
    "skipIf": "Not for you if you",
    "specs": "From OBSBOT's spec page",
    "details": "What the numbers do and don't mean",
    "strengths": "Reasons to want it",
    "drawbacks": "Limits to know about",
    "alternatives": "If it's not right",
    "tips": "Better calls with it"
  },
  "intro": "The OBSBOT Meet 2 is a 40.5 g USB webcam with a 1/2-inch sensor, an f/1.8 lens and phase-detection autofocus. It clips onto a monitor or laptop with a magnetic mount, tracks you with AI framing, and offers 4K at 30fps or 1080p at 60fps.",
  "short": "A real step up from a laptop camera, mostly because the sensor is bigger. Just read the numbers carefully: 4K is 30fps only, and 4K runs as compressed MJPEG over USB 2.0. If your calls already look fine, don't bother. If you sit in a dim room, it might be the cheapest improvement you can make.",
  "whoFor": "Remote workers on a laptop with a poor camera, teachers who walk around, and streamers who want a tiny second angle. Not for someone who needs 4K at 60fps or a camera that physically turns to follow them.",
  "goodFit": [
    "Dislike how your laptop camera looks in the evening",
    "Move around while talking and want the frame to follow",
    "Need something that packs flat for travel"
  ],
  "skipIf": [
    "Want 4K at 60fps",
    "Want a motor that pans and tilts",
    "Have a very old computer",
    "Expect good results with a lamp behind you"
  ],
  "specs": [
    [
      "Sensor",
      "1/2-inch CMOS, 48 million effective pixels"
    ],
    [
      "Lens",
      "f/1.8, 79.4° diagonal field of view, 4x digital zoom"
    ],
    [
      "Video",
      "4K at up to 30fps, 1080p up to 60fps, 720p up to 60fps (MJPEG)"
    ],
    [
      "Focus",
      "PDAF autofocus or manual, from 10 cm"
    ],
    [
      "Exposure",
      "ISO 100 to 6400, ±3 EV, HDR"
    ],
    [
      "Audio",
      "Dual omnidirectional mics with noise reduction and auto gain"
    ],
    [
      "Interface",
      "USB-C, USB 2.0 data, 1/4-20 thread"
    ],
    [
      "Size and weight",
      "45 × 36 × 22.2 mm, 40.5 g (67.5 g with mount)"
    ],
    [
      "In the box",
      "USB-C cable, USB-C to USB-A adapter, privacy cover, magnetic mount"
    ],
    [
      "Software",
      "OBSBOT Center"
    ]
  ],
  "specsNote": "From OBSBOT's Meet 2 tech specs page, including its system requirements note. Everything is OBSBOT's claims; I haven't seen independent lab numbers.",
  "details": [
    "Laptop webcams get away with tiny sensors, which is why they get noisy as the light fades. The Meet 2 uses a 1/2-inch sensor, so it should gather noticeably more light. My honest read is that the bigger sensor matters more than the 4K label. Call apps tend to squeeze the video well below 4K anyway, so noise is what people notice.",
    "Notice that every 4K and 1080p mode OBSBOT lists is MJPEG, over a USB 2.0 data port. That's compressed video, and it's the reason the 4K mode stops at 30fps. For calls it's fine. For streaming where you care about colour detail, you might be happier at 1080p60.",
    "One caveat in OBSBOT's own system requirements: at 4K, the Beauty and Background effects need an NVIDIA RTX 2060 or better on Windows, or an Apple M1 or later on Mac. So turn the effects off on an older machine. A privacy cover is in the box, but there's no built-in shutter."
  ],
  "strengths": [
    [
      "A bigger sensor than most webcams",
      "That's the main reason to buy it."
    ],
    [
      "Small and light",
      "40.5 g, smaller than a matchbox, with a magnetic mount."
    ],
    [
      "Standard thread",
      "1/4-20, so it can go on a tripod or a light stand."
    ]
  ],
  "drawbacks": [
    [
      "4K tops out at 30fps",
      "60fps means dropping to 1080p."
    ],
    [
      "MJPEG over USB 2.0",
      "Compressed, and it caps the 4K frame rate."
    ],
    [
      "No pan or tilt motor",
      "Tracking crops the frame."
    ],
    [
      "Effects at 4K need a strong GPU",
      "RTX 2060 or Apple M1 and up."
    ],
    [
      "Cover, not a shutter",
      "You must remember to put it on."
    ]
  ],
  "alternatives": [
    {
      "href": "/portable-phone-tripod",
      "name": "JOBY GripTight ONE Micro Stand",
      "text": "if you'd rather borrow your phone's camera. It usually beats a cheap webcam, but you need a mount and an app."
    },
    {
      "href": "/best-podcast-microphones-2026",
      "name": "Best podcast microphones",
      "text": "the built-in mics are fine for calls, but a real mic will do more for how you sound."
    },
    {
      "href": "/best-laptops-developers-2026",
      "name": "Best laptops for developers",
      "text": "for machines that can run 4K effects."
    },
    {
      "href": "/mini-ssd-enclosure",
      "name": "ACASIS magnetic SSD dock",
      "text": "for creators who record on an iPhone."
    }
  ],
  "tips": [
    "Install OBSBOT Center. It controls exposure, colour and framing, and handles firmware.",
    "Choose 1080p60 for motion, 4K30 for a still talking head.",
    "Put a light in front of you.",
    "Plug directly into the computer if the picture stutters.",
    "Use the cover when the camera isn't on a call."
  ],
  "faq": [
    {
      "q": "Can it do 4K at 60fps?",
      "a": "No. OBSBOT lists 4K at up to 30fps and 1080p or 720p at up to 60fps."
    },
    {
      "q": "Does it work with Zoom and Teams?",
      "a": "It's a standard USB webcam on Windows 10 or later and macOS 11 or later, so yes."
    },
    {
      "q": "How does the auto framing work?",
      "a": "It crops and moves within the frame. The camera doesn't move."
    },
    {
      "q": "Does it have a microphone?",
      "a": "Two omnidirectional mics with noise reduction. Fine for calls."
    },
    {
      "q": "What comes in the box?",
      "a": "OBSBOT lists the camera, a USB-C cable, a USB-C to USB-A adapter, a privacy cover and a magnetic mount."
    }
  ],
  "sources": [
    {
      "label": "OBSBOT: Meet 2 tech specs",
      "url": "https://www.obsbot.com/obsbot-meet-2-4k-webcam/specs"
    },
    {
      "label": "OBSBOT Meet 2 user manual (PDF)",
      "url": "https://resource-cdn.obsbothk.com/download/obsbot-meet-2/manual/OBSBOTMeet2UserManual_ENv1.1.pdf"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
