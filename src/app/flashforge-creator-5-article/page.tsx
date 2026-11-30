import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/flashforge-creator-5-article";
const URL = "https://link.amazon/B07MEFAFt";
const ASIN = "B0GST9NRL4";
const SEO_TITLE = "Flashforge Creator 5 3D Printer";
const TITLE = "Flashforge Creator 5 3D Printer";
const DESCRIPTION =
  "Flashforge Creator 5 with four toolheads, a 256 mm build volume, and travel up to 600 mm/s. Open-frame CoreXY. Check today's price on Amazon.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "gadget",
    asin: ASIN,
  });
}

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="3D printers"
      title={TITLE}
      description={DESCRIPTION}
      showSourceNote={false}
      topics={["computing"]}
      answer="The Flashforge Creator 5 is an open-frame CoreXY printer with four independent toolheads, a 256 mm build volume, and a listed travel speed of 600 mm/s."
      image={{ src: illustrationPath("gadget"), alt: "Flashforge Creator 5 3D printer", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="Multi-color and multi-material prints on an open-frame printer, without a purge tower on every color change"
      glance={[
        ["Toolheads", "Four independent heads. Flashforge lists a 7-second FlashSwap"],
        ["Build volume", "256 × 256 × 256 mm"],
        ["Speed", "Print up to 300 mm/s. Travel up to 600 mm/s"],
        ["Acceleration", "Up to 30,000 mm/s². Flow up to 32 mm³/s"],
        ["Nozzle", "0.4 mm, removable, up to 320°C"],
        ["Bed", "Textured PEI steel, up to 120°C, automatic leveling"],
        ["Frame", "Open frame. Not a heated chamber"],
        ["Connection", "USB and Wi-Fi, 2.4 GHz and 5 GHz"],
      ]}
      why={[
        "Each of the four heads is its own direct-drive extruder. A color or material change swaps the head instead of purging filament through one nozzle. Flashforge calls that near-zero waste, and the spec page says zero purge waste during a material switch. The listing puts the swap at 7 seconds.",
        "The 600 mm/s figure is travel speed. Flashforge's own table lists print speed at up to 300 mm/s, acceleration at up to 30,000 mm/s², and a maximum flow of 32 mm³/s. Flashforge also says multicolor printing is up to 500% faster, without naming the machine that comparison uses.",
      ]}
      sections={[
        {
          heading: "The four toolheads",
          body: [
            "The build volume is 256 by 256 by 256 mm. Layer height is 0.1 to 0.4 mm. The standard nozzle is 0.4 mm and can be removed. Flashforge also lists 0.25 mm, 0.6 mm, and 0.8 mm nozzles. The hotend is rated to 320°C.",
            "Recommended materials on the open frame are PLA, PETG, silk, PLA-CF, PETG-CF, and TPU, including TPU 90A on the top external mount, plus PVA and BVOH. Those last two are soluble support materials, so one head can print the part and another can print supports that wash off.",
            "ABS, ASA, nylon, and the higher-temperature filled materials are listed only with an enclosure. Flashforge says they can be printed, and that a heated chamber is what they need for best results. This Creator 5 is the open-frame model. It does not have a heated chamber.",
          ],
        },
        {
          heading: "Calibration, the camera, and the software",
          body: [
            "Leveling is automatic. Flow calibration is automatic pressure-advance calibration. There is a filament run-out sensor and power-loss recovery. The screen is a 4-inch color touchscreen at 800 by 480.",
            "A camera is built in. Flashforge lists it at 1280 by 720 and 30 frames per second. The light in the frame is a lamp, not a heated box. Wi-Fi is 2.4 GHz and 5 GHz, and there is a USB port. Slicing and the app are Flash Studio.",
          ],
        },
        {
          heading: "Size and power",
          body: [
            "With the filament tube and holders fitted, Flashforge lists the printer at 520 by 425 by 710 mm. Without them, the listed size is 436 by 408 by 710 mm. Net weight is 14 kg. The packed weight on the same sheet is 18.9 kg.",
            "Power input is 100 to 120 V or 200 to 240 V, 50/60 Hz, rated at 700 W.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says Creator 5, four toolheads, sold new. The enclosed Creator 5 Pro is a different machine.",
            "600 mm/s is the travel speed. The listed print speed is 300 mm/s.",
            "The frame is open. ABS and ASA are listed for an enclosure, not for this open model at its best.",
            "The footprint with holders is about 520 by 425 mm, and the machine is 710 mm tall.",
          ],
        },
      ]}
      faqTitle="Creator 5 questions"
      faq={[
        { q: "Is the Creator 5 a four-color printer?", a: "It has four independent toolheads, so it can print up to four filaments in one job, including a different material on one of the heads." },
        { q: "Does 600 mm/s mean it prints at 600 mm/s?", a: "No. Flashforge lists 600 mm/s as the maximum travel speed and 300 mm/s as the maximum print speed." },
        { q: "Does it have a heated chamber?", a: "No. This model is an open frame. The Creator 5 Pro is the enclosed version." },
        { q: "How big is the build area?", a: "256 by 256 by 256 mm. The bed is a textured PEI steel plate, rated to 120°C, with automatic leveling." },
      ]}
      products={["Flashforge Creator 5 3D printer, four toolheads"]}
      dealBox={{ productName: "Flashforge Creator 5 3D Printer", href: URL }}
    />
  );
}
