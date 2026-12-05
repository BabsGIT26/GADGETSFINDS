import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const PATH = "/surface-laptop-13-article";
const URL = "https://link.amazon/B0811NQJB";
const ASIN = "B0GWFK9PTD";
const SEO_TITLE = "Surface Laptop 13.8 1TB";
const TITLE = "Surface Laptop 13.8";
const DESCRIPTION =
  "2026 Surface Laptop with a 13.8-inch touchscreen, Snapdragon X2 Elite, 16GB, and 1TB. 42% off right now. Check it on Amazon.";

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
      answer="This is the 2026 13.8-inch Surface Laptop: a touchscreen, Snapdragon X2 Elite, 16GB of RAM, and a 1TB SSD. It is a Windows 11 Copilot+ PC, and the listing is 42% off right now."
      image={{ src: illustrationPath("laptop"), alt: "Microsoft Surface Laptop 13.8-inch", tight: true }}
      cta={{ href: URL, asin: ASIN, hidePrice: true }}
      bestFor="A light Windows laptop with a touchscreen and a day of battery, while this listing is 42% off"
      glance={[
        ["Deal", "42% off on this listing right now"],
        ["Chip", "Snapdragon X2 Elite, 12 cores, Adreno graphics"],
        ["NPU", "Qualcomm Hexagon, up to 80 TOPS"],
        ["Memory", "16GB LPDDR5x"],
        ["Storage", "1TB removable Gen 4 SSD"],
        ["Display", "13.8-inch touch, 2304 × 1536, up to 120Hz"],
        ["Wireless", "Wi-Fi 7 and Bluetooth 5.4"],
        ["Weight", "3.00 lb (1.36 kg)"],
      ]}
      why={[
        "The listing is 42% off right now. Open the page and confirm the cut, the color, and that it still says 16GB and 1TB before you buy.",
        "This configuration is the 12-core Snapdragon X2 Elite, not the 10-core X2 Plus. Microsoft lists 16GB, 32GB, or 64GB of LPDDR5x. The SSD is a removable Gen 4 drive, and this listing is the 1TB one. The NPU is a Qualcomm Hexagon rated at up to 80 TOPS, which is what makes it a Copilot+ PC.",
      ]}
      skip={[
        "Skip it if you game on a laptop or run heavy video, 3D, or GPU work. Reviewers describe the new Adreno graphics as a real step up from the previous 13-inch Surface, but still limited for demanding games and creative work.",
        "Skip it if you depend on older Windows apps, niche hardware drivers, or games with anti-cheat software. This is a Windows on Arm laptop, and those are the places where Arm machines can still need workarounds. Check the tools you use before you buy.",
        "Skip it if you want to add memory later. The RAM is fixed. Only the SSD is removable.",
      ]}
      sections={[
        {
          heading: "Who this Surface Laptop is for",
          body: [
            "This is a thin Windows laptop for people who spend the day in a browser, Office, email, video calls, and note-taking, and want it quiet, cool, and light enough to forget in a bag. At 3.00 pounds with a 3:2 touchscreen, it suits students, consultants, writers, and anyone who moves between desk, couch, and train.",
            "It is also a good match for people who like to sketch, mark up PDFs, or tap through apps on the screen. The 13.8-inch panel is 2304 by 1536 in a 3:2 shape, which shows more of a page or spreadsheet than a 16:9 laptop of the same width.",
          ],
        },
        {
          heading: "Performance: what the Snapdragon X2 Elite is good at",
          body: [
            "Reviews of the 12-core Snapdragon X2 Elite in this laptop agree on the broad picture. Single-core speed is strong. Frandroid measured about 503 points in Cinebench 2026 single-thread and about 2,921 multi-thread, and ITmedia PC USER recorded around 507 and 3,206 on its unit. Les Numériques found it roughly level with an Intel Core Ultra X7 358H laptop, and well ahead of the previous Snapdragon X generation. It also found Apple's M5 faster.",
            "The shape of the Surface is a balanced one. Galaxus noted that graphics performance roughly doubled in several benchmarks compared with the older 13-inch Surface Laptop, but is still about half of the Intel-powered business Surface. Les Numériques measured about 27 frames per second in Shadow of the Tomb Raider at full HD and very high settings, and said the Adreno GPU runs out of steam quickly. Both Frandroid and Les Numériques described the machine as tuned for quiet and low heat rather than for peak numbers.",
            "That quiet tuning is a strength for everyday use. Frandroid called silence and cool operation the standout, with no noise or notable heat.",
          ],
        },
        {
          heading: "Battery life: why the numbers disagree",
          body: [
            "Microsoft rates the 13.8-inch at up to 20 hours of local video and up to 16 hours of web use, from a battery of about 54Wh. Independent tests land all over that range, and the reason is the test, not the laptop.",
          ],
          bullets: [
            "Video loops at low brightness give the highest figures: Galaxus measured 19 hours 28 minutes, and ITmedia PC USER measured 22 hours 42 minutes at 200 nits.",
            "Frandroid reported 18 to 19 hours in office use.",
            "A mixed test that includes heavier tasks is lower. Les Numériques reported 6 hours 32 minutes and put the Surface behind the MacBook Air M5 and a Dell XPS 14 on that test.",
          ],
        },
        {
          heading: "Software and app compatibility",
          body: [
            "Windows 11 on Arm runs most mainstream apps natively or through emulation. ITmedia PC USER found the Snapdragon X2 Elite ahead in app launching and file operations, and in multi-core tasks that are written for Arm. In Excel and PowerPoint tests an Intel laptop was clearly faster, which the reviewer linked to Office not yet being fully tuned for Arm. For everyday documents the gap is unlikely to matter. For giant spreadsheets it might.",
            "The practical advice is simple. List the five apps you cannot live without, check that each has an Arm version or runs well through emulation, and check that any printer, scanner, or dock driver you rely on supports Windows on Arm.",
          ],
        },
        {
          heading: "The touchscreen, ports, and build",
          body: [
            "The PixelSense Flow panel is 201 pixels per inch, up to 120Hz, with 600 nits for SDR and 600 nits peak for HDR on Microsoft's sheet, Dolby Vision IQ, 10-point touch, and an anti-reflective coating. The front camera is 1080p with Windows Hello face sign-in, and the speakers are Omnisonic with Dolby Atmos.",
            "There are two USB-C ports with USB4, one USB-A 3.2 port, a headphone jack, and the Surface Connect port, plus Wi-Fi 7 and Bluetooth 5.4. DisplayPort 1.4 can run up to three 4K monitors at 60Hz. Frandroid recommends a USB-C charger of about 65 watts. There is no microSD slot on this size. The laptop measures 11.85 by 8.67 by 0.69 inches. Warranty on the spec sheet is one year limited.",
            "On storage, reviewers saw different results. Frandroid felt its 512GB sample behaved more like PCIe Gen 3 than Gen 4, while Les Numériques measured about 6,400 MB/s read and 5,500 MB/s write sequentially. The drive is removable and this listing is the 1TB version.",
          ],
        },
        {
          heading: "How it compares with the alternatives",
          sub: [
            {
              heading: "MacBook Air M5",
              body: [
                <>
                  Les Numériques found the Apple M5 faster than this Snapdragon, and its mixed battery test favored the MacBook Air. If you do not need Windows or a touchscreen, see the{" "}
                  <a href="/best-macbooks-2026" className={link}>best MacBooks of 2026</a>{" "}
                  and the{" "}
                  <a href="/macbook-neo-vs-air-m5" className={link}>MacBook Neo vs Air M5</a>{" "}
                  comparison.
                </>,
              ],
            },
            {
              heading: "Intel Panther Lake ultrabooks such as the Dell XPS 14",
              body: [
                "These run every Windows app natively and often handle graphics better. On battery, Les Numériques put the XPS 14 ahead of the Surface in its mixed test, so it is not a clear loss for Intel there. Where the Surface wins is quiet, cool running under load. Pick Intel if app compatibility or gaming matters more than silence.",
              ],
            },
            {
              heading: "The lower-priced X2 Plus Surface",
              body: [
                "Microsoft also sells the 13.8-inch with the 10-core Snapdragon X2 Plus. Microsoft's own battery claim was measured on a Plus configuration. If you mostly browse and write, check whether the Plus covers you, and spend on the Elite only if you edit video or run heavier multitasking.",
              ],
            },
          ],
        },
        {
          heading: "Setup and use tips",
          bullets: [
            "Run Windows Update until it stops offering driver and firmware updates, so the laptop has the latest fixes.",
            "Set the power mode to balanced for battery life and to best performance only when plugged in.",
            "Open your key apps on day one and install the Arm version wherever one exists.",
            "Use a 65W USB-C charger for travel, and a USB4 or Thunderbolt dock at the desk.",
            "Turn on Windows Hello face sign-in and back up with a PIN.",
            "The drive is removable, but not a user-friendly swap. Plan for the 1TB you buy.",
          ],
        },
        {
          heading: "Check these before you buy",
          bullets: [
            "Confirm 13.8-inch, Snapdragon X2 Elite, 16GB, 1TB, sold new, and that the discount on the page is still there.",
            "Confirm the color. Microsoft sells more than one finish.",
            "The SSD is removable. The RAM is not a slot you add later.",
            "This is the 13.8-inch. The 15-inch is a different, heavier laptop and it has a card slot.",
            "Confirm Windows 11 Home or Pro on the listing. Microsoft's business sheet lists Pro on the commercial model.",
          ],
        },
        {
          heading: "The verdict",
          body: [
            "This Surface Laptop is the right pick for a quiet, cool, long-lasting Windows machine for office work, study, and travel, with a good touchscreen and strong everyday speed. Buy it if your apps run on Arm and you value silence over raw graphics.",
            <>
              Look elsewhere if you game, need niche drivers, or want to upgrade memory. For a developer-focused comparison, see the{" "}
              <a href="/best-laptops-developers-2026" className={link}>best laptops for programming</a>, and for tighter budgets the{" "}
              <a href="/best-laptops-under-500" className={link}>best laptops under $500</a>.
            </>,
          ],
        },
        {
          heading: "Where this information comes from",
          body: [
            <>
              This page uses Microsoft&apos;s specifications and published reviews. We did not test the laptop ourselves. Our approach is on the{" "}
              <a href="/how-we-research" className={link}>how we research</a> page. Reviews we read:
            </>,
          ],
          bullets: [
            <><a href="https://www.frandroid.com/marques/microsoft/3210415_test-du-microsoft-surface-laptop-138-2026-sublime-fluide-et-couteux" className={link} target="_blank" rel="nofollow noopener noreferrer">Frandroid</a> (French): benchmarks, noise, and battery.</>,
            <><a href="https://www.lesnumeriques.com/ordinateur-portable/microsoft-surface-laptop-13-8-pouces-x2-elite-p78436/test.html" className={link} target="_blank" rel="nofollow noopener noreferrer">Les Numériques</a> (French): performance, gaming, and mixed battery test.</>,
            <><a href="https://www.galaxus.at/en/page/surface-laptop-8-138-inch-review-better-graphics-and-faster-ram-43822" className={link} target="_blank" rel="nofollow noopener noreferrer">Galaxus</a>: graphics improvement and battery.</>,
            <><a href="https://www.itmedia.co.jp/pcuser/articles/2608/18/news093_2.html" className={link} target="_blank" rel="nofollow noopener noreferrer">ITmedia PC USER</a> (Japanese): benchmarks, app compatibility, and video battery test.</>,
          ],
        },
      ]}
      faqTitle="Surface Laptop questions"
      faq={[
        { q: "How much is off right now?", a: "This listing is 42% off. Check the Amazon page, because the cut can change." },
        { q: "Is the 1TB drive replaceable?", a: "Microsoft lists the storage as a removable Gen 4 SSD, in 256GB, 512GB, 1TB, or 2TB. This listing is the 1TB drive. The memory is fixed at 16GB on this configuration." },
        { q: "Does the screen touch, and is it 120Hz?", a: "Yes. It is a 13.8-inch touchscreen, 2304 by 1536, with a dynamic refresh rate up to 120Hz." },
        { q: "Which chip is this?", a: "Snapdragon X2 Elite, 12 cores, with Adreno graphics and a Hexagon NPU rated at up to 80 TOPS. The X2 Plus is the 10-core chip." },
        { q: "How long does the battery last?", a: "Microsoft rates it at up to 20 hours of video and up to 16 hours of web use. Independent tests range widely: about 18 to 22 hours in video or office tests, and about 6.5 hours in one mixed test with heavier tasks. Your result depends on brightness and what you run." },
        { q: "Can it play games?", a: "Light and older games can run, but reviewers describe the graphics as limited for demanding games, and some games with anti-cheat software do not work well on Windows on Arm. Check the games you play first." },
        { q: "Will my Windows apps work?", a: "Most mainstream apps run natively or through emulation on Windows 11 on Arm. Older apps, niche drivers, and some specialized software can be the exception, so check the ones you depend on." },
        { q: "Does it have a microSD slot?", a: "No. The 15-inch Surface Laptop adds a microSD slot. This 13.8-inch has two USB-C ports with USB4, one USB-A, a headphone jack, and Surface Connect." },
      ]}
      products={["Microsoft Surface Laptop 13.8-inch, Snapdragon X2 Elite, 16GB, 1TB"]}
      dealBox={{ productName: "Surface Laptop 13.8-inch", href: URL }}
    />
  );
}
