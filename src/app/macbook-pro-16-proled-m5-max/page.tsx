import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/macbook-pro-16-proled-m5-max";
const URL = "https://link.amazon/B0dGrr3Aj";
const ASIN = "B0HPMGM3QW";
const SEO_TITLE = "MacBook Pro 16 M5 Max 36GB PROLED XDR";
const TITLE = "MacBook Pro 16 M5 Max with PROLED XDR";
const DESCRIPTION =
  "16.3-inch MacBook Pro with a touch PROLED XDR display, M5 Max (18-core CPU, 32-core GPU), 36GB, and 2TB. See how it compares with the 16-inch M5 Pro model.";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: SEO_TITLE,
    description: DESCRIPTION,
    kind: "laptop",
    asin: ASIN,
  });
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="Laptops"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      showSourceNote={false}
      topics={["computing"]}
      answer="This is the 2026 16.3-inch MacBook Pro in Silver: a touch PROLED XDR display, M5 Max with an 18-core CPU and 32-core GPU, 36GB of memory, and a 2TB SSD. Check today's price on the listing."
      image={{ src: illustrationPath("laptop"), alt: "Silver 16.3-inch MacBook Pro with M5 Max", tight: true }}
      cta={{ href: URL, asin: ASIN }}
      bestFor="Video, 3D, and on-device AI on the touchscreen 16.3-inch MacBook Pro"
      glance={[
        ["Chip", "M5 Max, 18-core CPU, 32-core GPU, 460GB/s"],
        ["Memory", "36GB unified. This GPU is sold at 36GB only"],
        ["Storage", "2TB SSD. Not upgradeable later"],
        ["Display", "16.3-inch touch PROLED XDR, 3472 × 2266"],
        ["Brightness", "1,000 nits full screen, 2,000 nits peak"],
        ["Battery", "Up to 22 hours of video. 140W adapter in the box"],
        ["Finish", "Silver. Model with the 32-core GPU"],
      ]}
      why={[
        "Open the listing and confirm it is the Silver 16.3-inch with 36GB and 2TB before you buy. Memory and storage cannot be changed after purchase.",
        "This is the 32-core M5 Max, not the 40-core Max and not the M5 Pro. Apple pairs the 32-core GPU with 36GB of unified memory and starts storage at 2TB. The CPU is 18 cores: 6 super cores and 12 performance cores. Memory bandwidth is 460GB/s.",
      ]}
      skip={[
        "Skip it if you do not need this much power. A 16-inch M5 Pro or a 14-inch model covers email, coding, and most photo and video work for far less money and weight.",
        "Skip it if you might want more than 36GB of memory. The 32-core GPU version is sold with 36GB only, and the memory cannot be upgraded later. Larger memory means the 40-core Max.",
        "Skip it if battery life is your top priority. Tom's Hardware found that a mini-LED MacBook Pro still lasts longer than this OLED model, and that the 14-inch M5 Max ran nearly 18 hours.",
      ]}
      sections={[
        {
          heading: "Who this MacBook Pro is for",
          body: [
            "The 16-inch M5 Max is for people whose work makes a normal laptop wait: video editors cutting high-resolution footage, 3D artists, audio producers with large sessions, developers who build big projects, and anyone running large AI models on the device. The M5 Max has 18 CPU cores, a 32-core GPU, and 460GB/s of memory bandwidth, and that bandwidth is what lets it feed the GPU and Neural Engine without stalling.",
            "It is also the first Mac with a touchscreen. That is a headline feature, but reviewers place it as an extra rather than the reason to buy.",
          ],
        },
        {
          heading: "Which 16-inch PROLED config: M5 Max or M5 Pro?",
          body: [
            <>
              Both 16.3-inch models share the same touch PROLED XDR screen. This listing is the M5 Max with an 18-core CPU, a 32-core GPU, 36GB of memory, and a 2TB SSD. The{" "}
              <a href="/best-macbooks-2026#macbook-pro-proled-xdr" className={link}>M5 Pro model</a>{" "}
              has an 18-core CPU, a 20-core GPU, 24GB, and 1TB. Memory and storage are fixed at purchase on both. Choose the M5 Max if your daily work is GPU-heavy, such as video effects, 3D rendering, or local AI models. Choose the M5 Pro if you code, edit photos, or cut lighter video and do not need the bigger GPU. For the wider Air vs Pro question, see the{" "}
              <a href="/best-macbooks-2026#16-inch-proled-m5-max-vs-m5-pro" className={link}>16-inch PROLED comparison in our MacBook guide</a>.
            </>,
          ],
        },
        {
          heading: "The touch display: how useful is it?",
          body: [
            "The screen is a 16.3-inch tandem OLED, which Apple calls PROLED XDR, at 3472 by 2266, with ProMotion from 10Hz to 120Hz, 1,000 nits sustained full screen, and 2,000 nits peak. The touch sensor is built into the display panel instead of being layered on top, so reviewers did not report an optical penalty or extra thickness.",
            "Tom's Hardware found that touch works for many of the same gestures as the trackpad, such as pinch to zoom, Mission Control swipes, and Notification Center. In Final Cut Pro and Cinema 4D, the reviewer did not find touch better than keyboard and mouse, only another option. Blender sculpting was a favorite use, but the reviewer's arm tired after a few minutes. Fstoppers was more positive about the small uses: dragging selections, signing documents, nudging sliders, tiling windows, and touching an iPhone through iPhone Mirroring. Both agreed the keyboard and trackpad are still where work happens.",
            "The practical takeaway is that touch is a pleasant extra, and the OLED display is the bigger change. If you do not care for either, a mini-LED model gives longer battery life.",
          ],
        },
        {
          heading: "Performance and heat under real load",
          body: [
            "The M5 Max is the fastest chip Apple sells in a laptop. Notebookcheck's verdict on the standard mini-LED 16-inch M5 Max concluded it is the most powerful Apple laptop available, with performance that stays consistent on battery, which is unusual for Windows laptops. Notebookcheck's separate CPU analysis also concluded the M5 Max is not much faster than the M4 Max, so owners of last year's Max have less reason to upgrade.",
            "Under sustained load, the story has two sides. Fstoppers saw all twelve performance cores hold about 98% of their peak clock with package power around 70 watts, and a long compression test that dipped to about 88% before recovering. Tom's Hardware found that the default automatic mode eased off over time, while High Power mode ran the fans harder and louder and held steadier scores. It also measured the keyboard at about 106.6°F and the hottest point on the bottom at about 107°F in a stress test, and suggests heavy workloads go on a desk.",
            "Notebookcheck raised one more point about the 16-inch M5 Max, in its review of the mini-LED model. Its cooling caps the CPU at about 70 watts under sustained load, and the 140W adapter in the box does not fully cover the system's needs at full load, so the battery can drain by about 12% an hour even when plugged in. That only matters for multi-hour all-core work, but it is worth knowing if you render for a living.",
          ],
        },
        {
          heading: "Battery life: what reviewers measured",
          body: [
            "Apple rates the battery at up to 22 hours of video streaming and up to 16 hours of wireless web. Reviewers' figures vary by test: Tom's Hardware measured 15 hours 57 minutes in a mixed test with the screen at 150 nits, Tom's Guide measured 21 hours 24 minutes in a continuous web test, and TechRadar measured 24 hours 21 minutes looping 1080p video at 50% brightness. The difference comes from brightness and workload, so expect more at low brightness with light tasks and less during editing. Some reviews quote Apple's own figures as up to 24 hours of video and 17 hours of web, so check Apple's page for this exact configuration.",
          ],
        },
        {
          heading: "Ports, size, and the box",
          body: [
            "Ports are three Thunderbolt 5 ports with Genlock support, HDMI, an SDXC card slot, MagSafe 3, and a headphone jack. Wireless is Wi-Fi 7 and Bluetooth 6 on Apple's N1 chip, plus Thread. The keyboard has Touch ID and the camera is a 12MP Center Stage camera in a Dynamic Island.",
            "The laptop is 1.84 kg (4.1 pounds) and 1.60 cm thick, with a battery of about 100 watt-hours. The box includes a 140W USB-C power adapter and a 2 m USB-C to MagSafe 3 cable. Notebookcheck notes the usual Apple trade-offs: no upgrade or repair path, and a standard 12-month warranty.",
          ],
        },
        {
          heading: "How it compares with the alternatives",
          sub: [
            {
              heading: "The 16-inch M5 Pro",
              body: [
                <>
                  This is the sensible step down for most people. It keeps the large screen and a lot of speed for less money and less heat. See{" "}
                  <a href="/best-macbooks-2026#macbook-pro-proled-xdr" className={link}>the 16.3-inch M5 Pro</a>.
                </>,
              ],
            },
            {
              heading: "The 14-inch M5 Max or a mini-LED 16-inch",
              body: [
                "Tom's Hardware found the 14-inch M5 Max had the best battery life of the models it tested, at just under 18 hours, and Notebookcheck notes that the 16-inch gets noticeably more performance from its bigger cooling. Pick the 14-inch for travel and the 16-inch for desk work. The non-OLED 16-inch keeps the mini-LED display that Notebookcheck calls state of the art.",
              ],
            },
            {
              heading: "Windows OLED laptops",
              body: [
                "Tom's Hardware compared this model's battery life with the Dell XPS 16 tandem OLED, at 13 hours 3 minutes, and the Lenovo Pro 9n OLED, at 10 hours 30 minutes. The MacBook came out well ahead in that test. If you need Windows software or an Nvidia GPU for specific tools, those remain the alternatives.",
              ],
            },
          ],
        },
        {
          heading: "Setup and use tips",
          bullets: [
            "Use High Power mode only for long exports and renders. Leave it on automatic for everyday work.",
            "Put the laptop on a desk, with its vents clear, for sustained loads such as long exports.",
            "Choose your memory and storage carefully. Neither can be changed after purchase.",
            "Try touch with iPhone Mirroring and tiled windows before judging it.",
            "Keep the 140W adapter and cable for heavy work, and a Thunderbolt 5 dock for the desk.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm the listing says Silver, 16.3-inch PROLED XDR, M5 Max, 18-core CPU, 32-core GPU, 36GB, 2TB, sold new.",
            "36GB is the only memory on the 32-core GPU. More memory means the 40-core Max.",
            "This is not the 16.2-inch Liquid Retina model, and it is not the M5 Pro.",
          ],
        },
        {
          heading: "The verdict",
          body: [
            <>
              Buy this MacBook Pro if you have heavy creative or technical work, want the brightest and most contrasty Mac screen yet, and are comfortable that 36GB and 2TB are fixed. Skip it if you want the longest battery life, or if an M5 Pro covers your work. For the whole lineup, start with the{" "}
              <a href="/best-macbooks-2026" className={link}>best MacBooks of 2026</a>, and for coding specifically see the{" "}
              <a href="/best-laptops-developers-2026" className={link}>best laptops for programming</a>.
            </>,
          ],
        },
        {
          heading: "Where this information comes from",
          body: [
            <>
              This page uses Apple&apos;s specifications and published reviews. We did not test the laptop ourselves. See{" "}
              <a href="/how-we-research" className={link}>how we research</a>. Reviews we read:
            </>,
          ],
          bullets: [
            <><a href="https://www.tomshardware.com/laptops/macbooks/apple-macbook-pro-with-proled-xdr-display-review" className={link} target="_blank" rel="nofollow noopener noreferrer">Tom&apos;s Hardware</a>: touch, thermals, and battery.</>,
            <><a href="https://fstoppers.com/gear/review-macbook-pro-proled-xdr-display-and-m5-max-screen-changes-everything-905426" className={link} target="_blank" rel="nofollow noopener noreferrer">Fstoppers</a>: touch uses and sustained performance.</>,
            <><a href="https://www.techradar.com/computing/macbooks/apple-macbook-pro-with-proled-xdr-display-16-inch-2026-m5-max" className={link} target="_blank" rel="nofollow noopener noreferrer">TechRadar</a>: battery test.</>,
            <><a href="https://www.tomsguide.com/computing/macbooks/we-tested-the-macbook-pro-proleds-battery-life-its-a-windows-laptop-massacre-and-apple-silicon-remains-untouchable" className={link} target="_blank" rel="nofollow noopener noreferrer">Tom&apos;s Guide</a>: web battery test.</>,
            <><a href="https://www.notebookcheck.net/Review-verdict-for-the-Apple-MacBook-Pro-16-2026-Powerful-M5-Max-insufficient-PSU.1383794.0.html" className={link} target="_blank" rel="nofollow noopener noreferrer">Notebookcheck</a>: 16-inch M5 Max verdict, power limit, and warranty.</>,
          ],
        },
      ]}
      faqTitle="16.3-inch M5 Max questions"
      faq={[
        { q: "How do I check today's price?", a: "The current price is shown on this page with an as-of time, taken from the listing. It can change, so confirm it before you buy." },
        { q: "Is this the touchscreen MacBook Pro?", a: "Yes. The 16.3-inch PROLED XDR is a tandem OLED touchscreen. The older 16.2-inch Liquid Retina XDR is not." },
        { q: "Can you add more than 36GB later?", a: "No. Memory and the SSD are fixed. The 32-core M5 Max comes with 36GB. The 40-core M5 Max is the chip sold with 48GB and more." },
        { q: "What charger is in the box?", a: "A 140W USB-C power adapter and a 2 m USB-C to MagSafe 3 cable." },
        { q: "Is the touchscreen worth it?", a: "Reviewers call it well made and handy for small tasks like selecting, signing, and tiling windows, but still secondary to the keyboard and trackpad. Most would not pick the laptop for touch alone." },
        { q: "How long does the battery last?", a: "Apple rates it at up to 22 hours of video and 16 hours of web. Independent tests ranged from about 16 hours in a mixed test to over 21 hours of web browsing and over 24 hours of video, depending on brightness and workload." },
        { q: "Does it get hot or loud?", a: "Under heavy sustained load it can get warm, with one review measuring the keyboard around 106.6°F in a stress test. High Power mode runs the fans harder and louder, and everyday tasks stay cool and quiet." },
        { q: "Is the M5 Max much faster than the M4 Max?", a: "Notebookcheck's CPU analysis concluded the M5 Max is not much faster than the M4 Max, so upgrading from a recent Max model is a weak reason to buy." },
      ]}
      products={["MacBook Pro 16.3-inch PROLED XDR, M5 Max, 36GB, 2TB, Silver"]}
      dealBox={{ productName: "MacBook Pro 16.3-inch M5 Max", href: URL }}
    />
  );
}
