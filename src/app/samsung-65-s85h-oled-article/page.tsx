import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import CommentSection from "@/components/comments/CommentSection";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/samsung-65-s85h-oled-article";
const ASIN = "B0GQ6YWP33";
const URL = ali(ASIN);
const SEO_TITLE = "Samsung S85H 65-Inch OLED TV: Worth It?";
const TITLE = "Samsung S85H 65-Inch OLED TV (2026): Is It Worth Buying?";
const DESCRIPTION =
  "Samsung S85H 65-inch OLED TV (2026): Samsung's entry OLED with 4K 120Hz gaming, NQ4 AI Gen2 processor and HDR10+. Who it suits, who should skip it. See price.";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "tv" })), robots: { index: false, follow: true } };
}

const link = "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border my-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-card">
            {head.map((h) => (
              <th key={h} scope="col" className="text-left font-semibold text-foreground p-3 align-top">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-border last:border-0">
              {r.map((c, i) => (
                <td key={i} className={i === 0 ? "p-3 align-top font-semibold text-foreground" : "p-3 align-top text-foreground/80"}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <ProductArticle
      path={PATH}
      eyebrow="TVs"
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      topCta={false}
      labels={{ bestFor: "Best in", why: "Why it's good", skip: "Where it falls short" }}
      topics={["gaming", "home"]}
      answer="Yes, with a condition: your room can't be a bright one. The S85H is Samsung's entry OLED for 2026, and in a dim or moderately lit room it gives you perfect blacks, four HDMI 2.1 ports and very low input lag. In a sunny room it struggles, and there's no Dolby Vision. If you watch mostly in the evening, it's an easy recommendation."
      image={{ src: illustrationPath("tv"), alt: "Samsung S85H 65-inch OLED TV" }}
      cta={{ href: URL, asin: ASIN, note: "Model QN65S85HAEXZA. Check that the listing says 65-inch S85H (2026); price and stock change." }}
      bestFor="Movies and console gaming in a dim or average room"
      glance={[
        ["Panel", "WOLED, 4K (3840 x 2160), glossy finish, 120Hz native"],
        ["Processor", "NQ4 AI Gen2"],
        ["HDR", "HDR10+; no Dolby Vision"],
        ["Gaming", "4 HDMI 2.1 ports, VRR, FreeSync Premium, G-Sync compatible"],
        ["Measured", "Tom's Guide: 770 nits HDR (10% window), 470 nits SDR, 9.2 ms input lag"],
        ["Mounting", "300 x 200 mm VESA"],
      ]}
      why={[
        "OLED pixels switch off completely, so a starfield or a dark movie scene has no glow around subtitles or bright objects. Rtings puts it plainly: perfect blacks, with no haloing around bright details.",
        "Gaming is the other strong point. Tom's Guide calls the Game Mode a highlight and measured 9.2 ms of input lag, and Rtings calls it an excellent gaming TV. A PS5 or Xbox Series X is well served by it, since the four HDMI 2.1 ports mean you don't have to juggle one 120Hz port.",
        "Viewing angles are wide, too. If the sofa is wide, the picture at the ends won't fall apart.",
      ]}
      skip={[
        "Brightness. Tom's Guide measured it dimmer than last year's S85F, and Rtings says it can't overcome glare from windows or lamps facing the screen. Its glossy finish does little against reflections.",
        "No Dolby Vision, which matters if your streaming apps or discs lean on it.",
        "Rtings notes noticeable stutter in slow pans and wide shots, a side effect of OLED's near-instant response. Some people never notice it. Some can't stop seeing it.",
        "Sound. Tom's Guide calls it lackluster, so budget for a soundbar.",
      ]}
      sections={[
        {
          heading: "Who this TV is for",
          body: [
            "Think of the room first. A living room with the blinds drawn after dinner, or a basement media space? That's where this TV pays off. A bright apartment with a south-facing window across from the screen? Look elsewhere.",
            "Rtings sums it up as best suited to a moderately lit room. I agree with that, and I'd go further: if you watch most of your TV during the day, a brighter LCD will make you happier even though the blacks are worse.",
          ],
        },
        {
          heading: "S85H, S85F or something pricier?",
          body: [
            "The S85H replaces the 2025 S85F, and Tom's Guide describes the upgrade as incremental: a better-performing OS, more AI features and Wi-Fi 6E in place of Wi-Fi 5. Oddly, the S85H measured dimmer than the S85F in their tests. If you find a good deal on the older set, Tom's Guide says you'd get a similar experience, and I think that's worth a look.",
            "Above this model, Samsung's site lists the S90H as 'OLED HDR+ with Glare Free' and the S95H as 'OLED HDR Pro with Glare Free', so the glare handling is what you pay extra for. That's the gap that matters most for a lit room.",
            <Table
              key="tiers"
              head={["", "S85H", "S90H", "S95H"]}
              rows={[
                ["Samsung's label", "OLED HDR", "OLED HDR+ with Glare Free", "OLED HDR Pro with Glare Free"],
                ["Glare Free coating", "No", "Yes", "Yes"],
                ["Room it suits", "Dim to moderate light", "Brighter rooms", "Brighter rooms"],
              ]}
            />,
          ],
        },
        {
          heading: "Gaming",
          body: [
            <>
              The Premium Gaming Pack means 4K at up to 120Hz, FreeSync Premium and G-Sync compatibility, and auto low-latency mode. Connect the console to an HDMI port, enable 120Hz in the console's video settings, and turn on Game Mode if it doesn't switch on itself. Our{" "}
              <a href="/best-gaming-consoles-2026" className={link}>best gaming consoles</a>{" "}
              and{" "}
              <a href="/best-ps5-accessories-2026" className={link}>best PS5 accessories</a>{" "}
              guides cover what to plug into it.
            </>,
            <>
              If you'd rather have a bright Mini-LED instead, the{" "}
              <a href="/hisense-75-u6-pro" className={link}>Hisense 75-inch U6 Pro</a>{" "}
              guide is the alternative I cover, at a bigger screen size.
            </>,
          ],
        },
        {
          heading: "Burn-in, honestly",
          body: [
            "OLED can retain static images permanently if you leave them up for a long time. Rtings flags it as a risk with cumulative exposure to things like a game HUD or a news ticker, though they don't expect it to be an issue with varied use.",
          ],
          bullets: [
            "Varied content: no worries.",
            "Same game HUD or a news channel for hours every day: think twice.",
            "PC desktop use: this isn't the best choice for that.",
            "Leave the TV's pixel-refresh and screen-protection features switched on.",
          ],
        },
        {
          heading: "Size, distance and fit",
          body: [
            "A 65-inch 16:9 screen is about 56.7 inches wide and 31.9 inches tall, before the frame and stand. Measure the TV unit, because the stand feet need to sit on it. Tom's Guide found the dual legs fine but not very sturdy, and the set is only about 1.3 inches deep and feels fragile to carry, so get a second person.",
            "For 4K, sitting 1 to 1.5 times the diagonal away is a common rule of thumb. For 65 inches that's roughly 5.4 to 8.1 feet.",
          ],
        },
        {
          heading: "A video from another reviewer",
          body: [
            "This embedded video isn't mine. I haven't checked it against the points above, so treat it as extra viewing.",
            <div key="video" className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-muted">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube-nocookie.com/embed/A1BcTPpHlqs"
                title="Samsung S85H OLED review video"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>,
          ],
        },
        {
          heading: "Before you order",
          bullets: [
            "The listing says 65-inch S85H (2026), not an older S85 model.",
            "Retail packs sometimes carry slightly different model codes, so match QN65S85HAEXZA if that matters to you.",
            "Recheck the price and stock on the live listing.",
          ],
        },
      ]}
      faqTitle="S85H, quick answers"
      faq={[
        { q: "Is it good in a bright room?", a: "Not really. Rtings calls it just okay, because the screen does little to reduce reflections. A dim or moderately lit room is the better home for it." },
        { q: "Does it have Dolby Vision?", a: "No. Samsung TVs use HDR10+ instead." },
        { q: "Is it good for PS5 and Xbox?", a: "Yes. It has 4K at 120Hz, VRR and four HDMI 2.1 ports, and Tom's Guide measured 9.2 ms of input lag." },
        { q: "How does it differ from the S90H?", a: "Samsung lists the S90H with Glare Free and a higher HDR tier. That matters mostly if your room is bright." },
      ]}
      products={["Samsung 65-inch S85H OLED 4K Smart TV"]}
      dealBox={{ productName: "Samsung 65-Inch S85H OLED 4K TV (2026)", href: URL }}
      after={<CommentSection articleSlug="samsung-65-s85h-oled-article" />}
    />
  );
}
