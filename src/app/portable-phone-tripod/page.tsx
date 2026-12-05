import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/portable-phone-tripod";
const AMAZON = "https://www.amazon.com/dp/B01MRUMUVZ?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "JOBY GripTight ONE Micro Stand: Guide",
    description: "JOBY GripTight ONE Micro Stand: a pocket phone clamp with fold-out mini tripod legs and a standard 1/4-20 thread. Who it suits, key specs, drawbacks and tips.",
    kind: "tripod",
    cardTitle: "JOBY GripTight ONE Micro Stand",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/tripod.svg",
  "category": "Photo",
  "name": "JOBY GripTight ONE Micro Stand",
  "intro": "The JOBY GripTight ONE Micro Stand is a small phone clamp paired with a detachable micro tripod. The spring-loaded clamp grips phones between about 2.2 and 3.6 inches wide, and the fold-out stand turns it into a desk or tabletop tripod for video calls, time-lapses and group photos. The clamp has a standard 1/4-20 thread, so it also fits larger tripods and mounts.",
  "short": "If you want a phone tripod that lives in a pocket or bag and gets out of the way, the GripTight ONE Micro Stand is a long-running, simple design. It is ideal on tables and desks, for calls, recipes and timer shots, but it is too short for standing-height filming and is not built for heavy phones in big cases on uneven ground.",
  "whoFor": "The Micro Stand suits travellers who want group shots with a timer, people who take video calls on their phone, and creators who need a quick tabletop angle. Because the clamp has a standard tripod thread, you can also use it on a full-size tripod, a selfie stick or a flexible GorillaPod later.",
  "goodFit": [
    "want a tripod that fits in a pocket",
    "take video calls or watch videos on a phone at a desk",
    "shoot timer group photos or time-lapses on tables",
    "may later want to put the phone on a bigger tripod"
  ],
  "skipIf": [
    "need eye-level height without a table",
    "use a large phone in a thick case near the clamp's limit",
    "want to wrap legs around poles (look at flexible-leg tripods)",
    "need a mount with built-in Bluetooth remote"
  ],
  "specs": [
    [
      "Phone width",
      "About 56–91 mm (2.2–3.6 in)"
    ],
    [
      "Clamp",
      "Spring-loaded GripTight ONE mount"
    ],
    [
      "Stand",
      "Detachable micro tripod with fold-out legs"
    ],
    [
      "Thread",
      "1/4-20 standard tripod thread on the clamp"
    ],
    [
      "Orientation",
      "Portrait or landscape"
    ],
    [
      "Weight",
      "About 46 g (1.6 oz)"
    ],
    [
      "Model",
      "JOBY JB01493"
    ]
  ],
  "specsNote": "Specs from retailer spec sheets (B&H) for JOBY model JB01493. We could not find a current JOBY product page for this model; check the listing for any revision.",
  "details": [
    "The GripTight ONE clamp is the core of the product. A spring pulls the jaws together, so you stretch it open, drop the phone in, and let go. Width matters more than screen size: most phones without cases sit well within the 2.2 to 3.6-inch range, but large phones in rugged cases can get close to the limit, so measure your phone's width including the case.",
    "The micro stand legs are short, which keeps the whole kit tiny but means the phone sits only a few centimetres above the table. For video calls you can raise it on a book or a stack of boxes. For travel photos, put it on a wall, rock or café table and use the camera timer or a Bluetooth remote.",
    "The standard 1/4-20 thread is what makes it last. Detach the stand and the clamp screws onto almost any camera tripod, monopod, light stand or mount, so it stays useful if you upgrade your tripod later."
  ],
  "strengths": [
    [
      "Pocket-sized",
      "Folds down small enough for a jacket pocket."
    ],
    [
      "Quick to use",
      "Spring clamp grabs the phone in a second, in portrait or landscape."
    ],
    [
      "Standard thread",
      "The 1/4-20 socket fits regular tripods and mounts."
    ],
    [
      "Light",
      "About 46 g, so it adds nothing noticeable to a bag."
    ],
    [
      "Simple design",
      "No batteries or apps to manage."
    ]
  ],
  "drawbacks": [
    [
      "Low height",
      "The stand keeps the phone close to the table."
    ],
    [
      "Not for big rugged cases",
      "Very wide phones in thick cases may be near the clamp's maximum."
    ],
    [
      "Small footprint",
      "Less stable on uneven surfaces or in wind."
    ],
    [
      "No remote",
      "You need the phone's timer or a separate remote."
    ]
  ],
  "alternatives": [
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "a kickstand on the back of a MagSafe iPhone for watching videos, with card storage."
    },
    {
      "href": "/anker-maggo-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "a battery with a built-in stand for long video sessions."
    },
    {
      "href": "/ultra-mini-webcam",
      "name": "OBSBOT Meet 2",
      "text": "a dedicated 4K webcam if you mainly want better video calls on a computer."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "more pocket accessories."
    }
  ],
  "tips": [
    "Measure your phone's width with its case before buying.",
    "Put the phone in the clamp centred, so it does not tip the stand sideways.",
    "Use the camera timer or a cheap Bluetooth remote to avoid shaking the phone when you press the shutter.",
    "For video calls, raise the stand so the camera is near eye level.",
    "Keep the clamp attached to a bigger tripod for steady landscape and night shots."
  ],
  "faq": [
    {
      "q": "Will my phone fit the JOBY GripTight ONE?",
      "a": "The clamp fits phones about 2.2 to 3.6 inches (56–91 mm) wide. Measure your phone with its case, since rugged cases can push wide phones near the limit."
    },
    {
      "q": "Can I use it on a normal tripod?",
      "a": "Yes. The clamp has a standard 1/4-20 thread, so it screws onto most camera tripods, monopods and mounts."
    },
    {
      "q": "Is it tall enough for video calls?",
      "a": "On its own it sits low on a table. For calls, set it on a book or box so the camera is closer to eye level."
    },
    {
      "q": "Does it work in landscape and portrait?",
      "a": "Yes, you can mount the phone either way."
    },
    {
      "q": "Does it include a remote?",
      "a": "No. Use the camera timer or a separate Bluetooth shutter remote."
    }
  ],
  "sources": [
    {
      "label": "B&H: JOBY GripTight ONE Micro Stand (JB01493) specs",
      "url": "https://www.bhphotovideo.com/c/product/1321821-REG/joby_jb01493_griptight_one_micro_stand.html"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
