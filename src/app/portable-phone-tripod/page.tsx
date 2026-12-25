import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/portable-phone-tripod";
const ASIN = "B01MRUMUVZ";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: "JOBY GripTight ONE Micro Stand: Guide",
    description: "JOBY GripTight ONE Micro Stand: a pocket phone clamp with fold-out mini tripod legs and a standard 1/4-20 thread. Who it suits, key specs, drawbacks and tips.",
    kind: "tripod",
    cardTitle: "JOBY GripTight ONE Micro Stand",
  })), robots: { index: false, follow: true } };
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/tripod.svg",
  "category": "Photo",
  "name": "JOBY GripTight ONE Micro Stand",
  "headings": {
    "whoFor": "What it's for",
    "goodFit": "Why you'd carry it",
    "skipIf": "Why you might not",
    "specs": "Measurements",
    "details": "Clamp, legs and height",
    "strengths": "Where it helps",
    "drawbacks": "Where it stops being enough",
    "alternatives": "Other ways to prop a phone",
    "tips": "A few habits that help"
  },
  "intro": "The JOBY GripTight ONE Micro Stand is two things in one: a spring clamp that holds phones between 2.2 and 3.6 inches wide, and a detachable metal mini tripod with folding legs and a small ball head. Folded, it's about 8.5 cm tall, so it goes in a coat pocket.",
  "short": "A good tabletop tripod, and an honest one: it's small, light, and cheap, and it's not going to give you eye-level shots on its own. I like it mostly because it uses the standard 1/4-20 connector, so you aren't locked into JOBY's own legs. If you want height or a remote, look elsewhere.",
  "whoFor": "Anyone who wants something to prop the phone for a call, a recipe video, a timer group shot or a time-lapse on a table, and who values a thing they'll actually bring with them over one that's more capable. Not for people who film while walking or want a flexible-leg tripod to wrap around a pole.",
  "goodFit": [
    "Want a tripod you'll actually carry",
    "Take timer photos on walls, tables and café chairs",
    "Shoot calls or recipe videos at a desk"
  ],
  "skipIf": [
    "Need eye-level height without a table",
    "Want legs that wrap around a branch or railing",
    "Have a very wide phone in a thick case",
    "Want a remote shutter included"
  ],
  "specs": [
    [
      "Phone width",
      "56 to 91 mm (2.2 to 3.6 in), including the case"
    ],
    [
      "Clamp",
      "Spring-loaded with TPE rubber grip pads"
    ],
    [
      "Stand",
      "Detachable metal tripod, ball head, folding legs"
    ],
    [
      "Connector",
      "1/4-20"
    ],
    [
      "Materials",
      "ABS plastic, TPE, stainless steel"
    ],
    [
      "Size",
      "3.4 × 1.8 × 8.5 cm (about 1.34 × 0.71 × 3.35 in)"
    ],
    [
      "Weight",
      "46 g (1.6 oz)"
    ],
    [
      "Warranty",
      "Limited 1-year (B&H listing)"
    ],
    [
      "Model",
      "JB01493, white/silver per B&H"
    ]
  ],
  "specsNote": "From B&H's spec sheet and JOBY's printed quick guide. B&H lists the white/silver model I checked as no longer available, so the colour you get may be a sibling version (JB01492 is the black one) with the same dimensions.",
  "details": [
    "The clamp is a spring jaw. You pull it open, drop the phone in, and let go. JOBY and B&H both say the 56 to 91 mm range includes the case, which matters, because most buyers measure the phone alone and then it won't fit. A rugged case on a big phone is the thing to check.",
    "B&H describes a detachable metal tripod with grippy feet and legs that fold in for storage. There's a ball head to aim the phone, which is more useful than it sounds. A fixed-angle stand makes you stack books under it.",
    "The standard 1/4-20 connector is the reason I like it. Nothing ties you to one accessory. JOBY's printed guide also shows a 325 g figure. I read that as the maximum phone weight, but the icon doesn't say so, so I can't state it as fact. Fine for any normal phone either way."
  ],
  "strengths": [
    [
      "Properly small",
      "About 46 g and under 9 cm folded."
    ],
    [
      "Metal stand with ball head",
      "You can aim the phone instead of propping it."
    ],
    [
      "Fits cases",
      "The 56 to 91 mm range includes a case."
    ],
    [
      "Standard thread",
      "Works with other 1/4-20 gear."
    ]
  ],
  "drawbacks": [
    [
      "Low",
      "Barely lifts the phone off the table."
    ],
    [
      "No remote",
      "Use the timer or buy a Bluetooth shutter."
    ],
    [
      "Wide cases are a problem",
      "The upper limit is 91 mm."
    ],
    [
      "Colour availability",
      "B&H lists the model I checked as discontinued."
    ],
    [
      "Light on feet",
      "In wind or on a slope, a 46 g stand could easily go over."
    ]
  ],
  "alternatives": [
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "a kickstand and card slot on the back of a MagSafe iPhone, with nothing else to carry."
    },
    {
      "href": "/ultra-slim-magnetic-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "a battery with a stand built in, for watching video."
    },
    {
      "href": "/ultra-mini-webcam",
      "name": "OBSBOT Meet 2",
      "text": "if the real goal is better video calls on a computer."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "more pocket tools."
    }
  ],
  "tips": [
    "Measure the phone with its case on. The limit is 91 mm.",
    "Centre the phone in the clamp so the weight doesn't tip the legs.",
    "Use the timer to avoid shake.",
    "Raise it on a book for calls so the camera's closer to eye level.",
    "If you buy a bigger tripod later, try the clamp on it first."
  ],
  "faq": [
    {
      "q": "Does the width limit include the case?",
      "a": "Yes. JOBY and B&H both give 2.2 to 3.6 inches including the case."
    },
    {
      "q": "Can I put it on a regular tripod?",
      "a": "JOBY lists a 1/4-20 connector, the standard camera thread, so it should mate with ordinary tripod gear. Check which end carries it on the version you get."
    },
    {
      "q": "Can I use it for video calls?",
      "a": "Yes, but it sits low. Put it on a book."
    },
    {
      "q": "Does it come with a remote?",
      "a": "No. Use the phone's timer or buy a separate shutter."
    }
  ],
  "sources": [
    {
      "label": "B&H: JOBY GripTight ONE Micro Stand (JB01493) specs",
      "url": "https://www.bhphotovideo.com/c/product/1321821-REG/joby_jb01493_griptight_one_micro_stand.html"
    },
    {
      "label": "JOBY: GripTight ONE Micro Stand quick guide (PDF via B&H)",
      "url": "https://www.bhphotovideo.com/lit_files/920247.pdf"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
