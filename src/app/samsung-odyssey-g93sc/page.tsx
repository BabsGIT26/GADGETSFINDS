import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/samsung-odyssey-g93sc";
const URL = "https://link.amazon/B03n01Kny";
const ASIN = "B0CDQMQQS2";
const SEO_TITLE = "Samsung Odyssey G93SC: 49-Inch QD-OLED 240Hz";
const TITLE = "Samsung 49-inch Odyssey G93SC";
const DESCRIPTION =
  "Samsung 49-inch Odyssey G93SC QD-OLED monitor: 5120 by 1440, 240Hz, 0.03 ms, 1800R curve. See what GPU it needs, how much desk it takes, and who should skip it.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "tv",
    asin: ASIN,
  });
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Monitors"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topics={["gaming", "computing"]}
      answer="The Samsung Odyssey G93SC is a 49-inch curved QD-OLED gaming monitor, model LS49CG932SNXZA, at 5120 by 1440, 240Hz, and 0.03 ms."
      image={{ src: illustrationPath("tv"), alt: "Samsung 49-inch Odyssey G93SC QD-OLED monitor", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="A single 32:9 screen for games and a wide desktop, on a desk that can take a 47-inch-wide monitor"
      glance={[
        ["Screen", "49-inch QD-OLED, 1800R curve, 32:9"],
        ["Resolution", "5120 × 1440, Dual QHD"],
        ["Speed", "240Hz, 0.03 ms gray to gray"],
        ["HDR", "DisplayHDR True Black 400, HDR10+ Gaming"],
        ["Sync", "FreeSync Premium Pro, G-Sync Compatible"],
        ["Picture", "Picture in picture and picture by picture"],
        ["Stand", "Height and tilt. VESA 100 × 100"],
        ["Color", "Silver. Model LS49CG932SNXZA"],
      ]}
      why={[
        "The panel is OLED with quantum-dot color. Samsung lists 5120 by 1440, a 32:9 shape, and an 1800R curve. The active area is about 47.1 inches wide by 13.6 inches tall. Refresh is 240Hz and the gray-to-gray time is 0.03 ms. Contrast is listed at 1,000,000:1.",
        "Variable refresh covers AMD FreeSync Premium Pro, NVIDIA G-Sync Compatible, and VESA Adaptive-Sync. HDR is VESA DisplayHDR True Black 400, plus HDR10+ Gaming. Samsung also lists OLED Safeguard, which is its heat and burn-in reduction feature.",
      ]}
      skip={[
        "Skip it if the monitor will mostly show static windows all day, such as spreadsheets, code editors, and docked toolbars. Like all OLED screens, it can suffer burn-in from static content, Samsung's manual warns about it, and reviewers note that Samsung does not publish specific burn-in coverage in its US warranty.",
        "Skip it if you are sensitive to text fringing or work in a very bright room. The triangular subpixel layout can put faint pink and green edges on text, and the glossy panel reflects light sources in front of it.",
        "Skip it if you want one cable to dock a laptop. This monitor has no USB-C input with power delivery and no built-in KVM switch. Its video inputs are HDMI, Micro HDMI, and DisplayPort.",
      ]}
      sections={[
        {
          heading: "Who the Odyssey G93SC is for",
          body: [
            "This is a monitor for players of racing, flight, strategy, and open-world games, and for people who want the width of two screens without a bezel in the middle. At 5120 by 1440, it is two 2560 by 1440 screens joined together, and the 1800R curve wraps the edges toward you. The active area is about 47.1 inches wide and 13.6 inches tall, so it is a big piece of desk hardware.",
            "A useful way to think about the load on your graphics card is pixel count. 5120 by 1440 is about 7.4 million pixels, roughly 11% fewer than 4K. Your GPU works almost as hard as it would for a 4K monitor, so plan your graphics card accordingly.",
          ],
        },
        {
          heading: "Picture quality: where it shines",
          body: [
            "Reviewers agree the picture is the reason to buy it. T3 described vivid, well-balanced color, very deep blacks, and hardly any blur or ghosting at full resolution. TechSpot noted that the second-generation QD-OLED panel improved the subpixel layout, which reduces text fringing compared with first-generation QD-OLED monitors. Tom's Hardware found small type clear and clean, with strong contrast from the background.",
            "Response time is 0.03 ms gray to gray at up to 240Hz, with FreeSync Premium Pro and G-Sync Compatible support. Samsung lists DisplayHDR True Black 400 and HDR10+ Gaming. That True Black badge describes OLED-style contrast, not a high-peak-brightness LCD figure.",
          ],
        },
        {
          heading: "Where reviewers found compromises",
          bullets: [
            "Brightness. SDR full-screen brightness measures around 245 to 250 nits, about what Samsung lists as typical. That is fine in a dim room and weaker in a sunny one.",
            "Reflections. TechSpot says the panel is glossy and reflects ambient light when a light source sits in front of it, which lifts the black level in a bright room.",
            "Text. TechSpot and DisplayNinja found the fringing at the top and bottom of text less noticeable than on older QD-OLED panels. Tweakers, in its comparison with the Asus PG49WCD, says it shows most on white text on a dark background. T3 added that for spreadsheets and email it lacks some clarity, but is not a bad experience.",
            "HDR depends on your graphics card. TechSpot reported that on an Nvidia card the monitor needed calibration changes to reach around 1,000 nits accurately, while on an AMD card it was accurate out of the box but could not reach 1,000 nits.",
            "Minimum brightness is about 65 nits, higher than some other OLED monitors, according to Tweakers and TechSpot.",
            "Burn-in care. Samsung includes Pixel Shift, Pixel Refresh, and logo brightness controls. Tweakers noted that Samsung's screensaver dimming after a few minutes of inactivity cannot be turned off.",
          ],
        },
        {
          heading: "Ports, stand, and the box",
          body: [
            "Samsung lists one HDMI 2.1 port, one Micro HDMI 2.1 port, and one DisplayPort 1.4 port. There are three USB ports on a USB 3 hub and two 5W speakers. The box includes a power cable, a DisplayPort cable, and an HDMI to Micro HDMI cable. Power is an external adapter rated up to 220 W. A full-size HDMI cable is not in that list.",
            "With the stand, Samsung lists 47.0 by 20.8 by 11.2 inches and 27.8 pounds. Without it, 47.0 by 14.4 by 7.1 inches and 19.4 pounds. The stand moves up and down about 4.7 inches and tilts from about −2 degrees to 15 degrees. The sheet lists no swivel. The VESA pattern is 100 by 100 mm if you want an arm rated for a 47-inch-wide, 19-pound panel.",
          ],
        },
        {
          heading: "How it compares with the alternatives",
          sub: [
            {
              heading: "Asus ROG Swift OLED PG49WCD",
              body: [
                "This is the closest rival, also a 49-inch 5120 by 1440 QD-OLED. Tweakers, Reviewed, and TechSpot point out that the Asus tops out at 144Hz instead of 240Hz, but has better factory calibration, lower measured input lag, and more practical connectivity: USB-C with power delivery, a built-in KVM, and extra USB and audio ports. Tweakers also measured a much lower minimum brightness on the Asus. Pick the Samsung for refresh rate, the Asus if you want a one-cable laptop and desktop setup.",
              ],
            },
            {
              heading: "A 34-inch ultrawide OLED",
              body: [
                "A 34-inch ultrawide is a better fit for small desks and cheaper graphics cards. You give up the extra width and some of the immersion. Pick it if 47 inches of monitor will not fit.",
              ],
            },
            {
              heading: "Two ordinary monitors",
              body: [
                "Two monitors give you more usable space for work and a bezel in the middle. For gaming and a continuous view, the wide curved panel is better.",
              ],
            },
          ],
        },
        {
          heading: "What has to drive it",
          body: [
            <>
              5120 by 1440 at 240Hz needs the HDMI 2.1 port or the DisplayPort 1.4 port. The Micro HDMI port is the second video input, and it is also HDMI 2.1. For a graphics card that can feed this panel, see{" "}
              <a href="/best-graphics-cards-2026" className={link}>the best graphics cards of 2026</a>. A finished PC is on the{" "}
              <a href="/best-graphics-cards-2026" className={link}>gaming PC guide</a>, and one prebuilt option is our{" "}
              <a href="/msi-aegis-r2" className={link}>MSI Aegis R2 gaming desktop</a>.
            </>,
          ],
        },
        {
          heading: "Setup and burn-in care tips",
          bullets: [
            "Turn on Pixel Shift and logo brightness reduction, and run Pixel Refresh when the monitor prompts you.",
            "Hide the taskbar and use a dark theme for desktop work. Avoid leaving bright static windows open for hours.",
            "Measure your desk first. The panel is about 47 inches wide, and the stand is about 11.2 inches deep.",
            "Keep bright lights behind or beside the monitor, not in front of it, because the panel is glossy.",
            "Use DisplayPort for the full 240Hz on a PC, and set the monitor's resolution to 5120 by 1440 before you play.",
            "If you use a console, check which resolutions your console supports on the HDMI 2.1 port.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says LS49CG932SNXZA, 49-inch, G93SC, 5120 by 1440, 240Hz, sold new.",
            "The panel is about 47 inches wide. Measure the desk before it ships.",
            "One video port is Micro HDMI. The included HDMI cable plugs into that port.",
            "Typical brightness is 250 cd/m². HDR is DisplayHDR True Black 400.",
            "The stand tilts and changes height. It does not swivel.",
          ],
        },
        {
          heading: "The verdict",
          body: [
            "The Odyssey G93SC is a great monitor for immersive games and entertainment in a controlled lighting environment, with a graphics card that can drive a 5120 by 1440 screen. Buy it if you play more than you work, want 240Hz, and are willing to take basic burn-in precautions.",
            "Look at the Asus PG49WCD if you need USB-C docking, a KVM, or lower input lag, and at a conventional LCD if you mostly work in static windows or in a bright room.",
          ],
        },
        {
          heading: "Where this information comes from",
          body: [
            <>
              This page uses Samsung&apos;s specification sheet and published reviews. We did not test the monitor ourselves. See{" "}
              <a href="/how-we-research" className={link}>how we research</a>. Reviews we read:
            </>,
          ],
          bullets: [
            <><a href="https://www.techspot.com/review/2795-samsung-odyssey-oled-g9/" className={link} target="_blank" rel="nofollow noopener noreferrer">TechSpot</a>: text, reflections, HDR, and burn-in.</>,
            <><a href="https://tweakers.net/reviews/11630/meterbreed-speelplezier-asus-rog-pg49wcd-versus-samsung-odyssey-g9-g93sc.html" className={link} target="_blank" rel="nofollow noopener noreferrer">Tweakers</a> (Dutch): a comparison with the Asus PG49WCD.</>,
            <><a href="https://www.displayninja.com/samsung-odyssey-oled-g9-review/" className={link} target="_blank" rel="nofollow noopener noreferrer">DisplayNinja</a>: text fringing and Panel Care.</>,
            <><a href="https://www.t3.com/reviews/samsung-odyssey-oled-g93sc-review" className={link} target="_blank" rel="nofollow noopener noreferrer">T3</a>: picture quality and everyday use.</>,
            <><a href="https://www.tomshardware.com/reviews/samsung-odyssey-oled-g9" className={link} target="_blank" rel="nofollow noopener noreferrer">Tom&apos;s Hardware</a>: text clarity and productivity.</>,
          ],
        },
      ]}
      faqTitle="Odyssey G93SC questions"
      faq={[
        { q: "What resolution is the 49-inch G93SC?", a: "5120 by 1440, which Samsung calls Dual QHD. The aspect ratio is 32:9 and the curve is 1800R." },
        { q: "Is it 240Hz?", a: "Yes. Samsung lists a maximum of 240Hz and a 0.03 ms gray-to-gray response time. FreeSync Premium Pro and G-Sync Compatible are both listed." },
        { q: "Does the stand move?", a: "Height, by about 4.7 inches, and tilt from about −2 degrees to 15 degrees. Samsung's sheet does not list swivel. The VESA mount is 100 by 100 mm." },
        { q: "Which cables are in the box?", a: "A 1.5 m power cable, a DisplayPort cable, and an HDMI to Micro HDMI cable. The power supply is an external adapter." },
        { q: "Is burn-in a risk on this monitor?", a: "Yes, as with any OLED. Static content such as taskbars and toolbars is the risk, while games and video are low risk. Samsung includes Pixel Shift, Pixel Refresh, and logo brightness reduction, and reviewers note that Samsung does not publish specific burn-in coverage in its US warranty." },
        { q: "Is it good for work and text?", a: "It is usable. Reviewers found text clearer than on first-generation QD-OLED and sharper than on LG's WOLED, but with some faint color fringing, especially white text on dark backgrounds. It is not as sharp as an LCD with a standard RGB layout." },
        { q: "Does it support USB-C or a KVM switch?", a: "No. Video inputs are HDMI 2.1, Micro HDMI 2.1, and DisplayPort 1.4, plus a USB 3 hub. The Asus PG49WCD is the one that adds USB-C power delivery and a KVM." },
        { q: "What graphics card do I need?", a: "5120 by 1440 is about 7.4 million pixels, roughly 11% fewer than 4K, so aim for a card that is comfortable at 4K. Frame generation and upscaling help in demanding games." },
      ]}
      products={["Samsung 49-inch Odyssey G93SC QD-OLED monitor, LS49CG932SNXZA"]}
      dealBox={{ productName: "Samsung 49-inch Odyssey G93SC", href: URL }}
    />
  );
}
