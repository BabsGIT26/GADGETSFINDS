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
  "intro": "The OBSBOT Meet 2 is a tiny 4K webcam, about the size of a matchbox and 40.5 g, built around a relatively large 1/2-inch sensor. It uses AI to keep you framed as you move, has phase-detection autofocus and two noise-reducing microphones, and attaches to a monitor or laptop with a magnetic mount.",
  "short": "If your laptop camera looks grainy on calls, the Meet 2 is a big upgrade in a very small package, with a large sensor for better low-light image quality and automatic framing. Note the real video modes: OBSBOT lists 4K at 30fps and 1080p at 60fps, not 4K60. Some effects at 4K need a strong graphics chip.",
  "whoFor": "The Meet 2 suits remote workers, teachers, streamers who want a clean second angle, and people with small desks who want a webcam that disappears on top of the screen. The 1/2-inch sensor is larger than the sensors in most webcams, which generally means cleaner images in dim rooms. AI framing follows you in single-person mode or widens for a group, so you do not have to sit perfectly still.",
  "goodFit": [
    "want a sharper, cleaner picture than a laptop camera",
    "move around while presenting or teaching",
    "have a small desk or travel with a laptop",
    "use Windows 10 or later, or macOS 11 or later"
  ],
  "skipIf": [
    "need 4K at 60fps",
    "want pan and tilt that physically follows you (look at gimbal webcams)",
    "use a very old computer",
    "need a webcam with a built-in privacy shutter rather than a cover"
  ],
  "specs": [
    [
      "Sensor",
      "1/2-inch CMOS, 48MP effective"
    ],
    [
      "Aperture",
      "f/1.8"
    ],
    [
      "Video",
      "4K at 30fps, 1080p at 60fps, 720p at 60fps"
    ],
    [
      "Field of view",
      "79.4° diagonal, 4× digital zoom"
    ],
    [
      "Focus",
      "PDAF autofocus and manual, from 10 cm"
    ],
    [
      "HDR and ISO",
      "HDR supported, ISO 100–6400"
    ],
    [
      "Audio",
      "Dual omnidirectional mics with noise reduction"
    ],
    [
      "Connection",
      "USB-C (USB 2.0 data), 1/4-20 thread"
    ],
    [
      "Size and weight",
      "45 × 36 × 22.2 mm, 40.5 g (67.5 g with mount)"
    ],
    [
      "System",
      "Windows 10+, macOS 11+; OBSBOT Center app"
    ]
  ],
  "specsNote": "Specs from OBSBOT's Meet 2 tech specs page and user manual. The Amazon listing title mentions 60fps; OBSBOT's own specs list 60fps at 1080p and 720p, with 4K at 30fps.",
  "details": [
    "Most built-in laptop cameras use tiny sensors, which is why they look noisy in normal room light. The Meet 2's 1/2-inch sensor gathers more light, and with an f/1.8 lens and HDR it handles windows behind you and lamps beside you better. Good lighting still matters more than anything; a lamp in front of you does more than any webcam upgrade.",
    "AI Auto Framing is done digitally. The camera captures a wider image and crops in to follow you, which is why it is smooth and silent, but it also means framing works best at 1080p, where there is room to crop from the 4K sensor. Gesture controls let you zoom or start tracking with a hand sign, and the OBSBOT Center app adds manual control over exposure, colour and focus.",
    "The connection is USB 2.0 over USB-C, and 4K is delivered as MJPEG. That works with Zoom, Teams, Meet and OBS, but OBSBOT notes that using Beauty and Background effects at 4K needs an NVIDIA RTX 2060 or better on Windows, or an Apple M1 or later on Mac."
  ],
  "strengths": [
    [
      "Large sensor for a webcam",
      "The 1/2-inch sensor and f/1.8 lens help in dim rooms."
    ],
    [
      "Tiny and light",
      "40.5 g and smaller than a matchbox, it suits laptops and travel."
    ],
    [
      "Smart framing",
      "AI keeps you centred, with group mode for more people."
    ],
    [
      "Fast autofocus",
      "Phase-detection focus keeps up when you hold things up to the camera."
    ],
    [
      "Flexible mounting",
      "Magnetic mount plus a standard 1/4-20 thread for tripods."
    ]
  ],
  "drawbacks": [
    [
      "4K is 30fps",
      "Smooth 60fps needs 1080p or 720p."
    ],
    [
      "Digital framing only",
      "No motor to pan and tilt; tracking works by cropping."
    ],
    [
      "Demanding effects",
      "Beauty and background effects at 4K need a strong GPU or Apple silicon."
    ],
    [
      "USB 2.0",
      "4K is sent as compressed MJPEG over USB 2.0."
    ]
  ],
  "alternatives": [
    {
      "href": "/portable-phone-tripod",
      "name": "JOBY GripTight ONE Micro Stand",
      "text": "if you would rather use your phone as a webcam."
    },
    {
      "href": "/best-podcast-microphones-2026",
      "name": "Best podcast microphones",
      "text": "pair a better mic with the camera for calls and streams."
    },
    {
      "href": "/best-laptops-developers-2026",
      "name": "Best laptops for developers",
      "text": "laptops with the power to run 4K effects."
    },
    {
      "href": "/mini-ssd-enclosure",
      "name": "ACASIS magnetic SSD dock",
      "text": "for creators recording on iPhone as well."
    }
  ],
  "tips": [
    "Install OBSBOT Center to fine-tune exposure, colour and framing, and to update firmware.",
    "Choose 1080p at 60fps for smooth motion, or 4K at 30fps for detail.",
    "Put a light in front of you, not behind, for the best picture.",
    "Use the privacy cover when you are not on a call.",
    "Plug it straight into the computer rather than through a crowded hub if the picture stutters."
  ],
  "faq": [
    {
      "q": "Does the OBSBOT Meet 2 record 4K at 60fps?",
      "a": "No. OBSBOT's specs list 4K at up to 30fps and 1080p or 720p at up to 60fps."
    },
    {
      "q": "Does it work with Zoom, Teams and Google Meet?",
      "a": "Yes. It is a standard USB webcam on Windows 10 or later and macOS 11 or later."
    },
    {
      "q": "How does AI framing work?",
      "a": "It digitally crops and follows you within the camera's field of view, in single-person or group mode. There is no motor; the camera stays still."
    },
    {
      "q": "Does it have a microphone?",
      "a": "Yes, two omnidirectional microphones with noise reduction and auto gain."
    },
    {
      "q": "Can I mount it on a tripod?",
      "a": "Yes. It has a standard 1/4-20 thread as well as the magnetic monitor mount."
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
