import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";
import { ali } from "@/lib/aliexpress";

const PATH = "/best-streaming-devices-2026";
const SEO_TITLE = "Best Streaming Devices (2026): Roku, Fire TV, Google, Apple";
const TITLE = "Best Streaming Devices in 2026: Roku, Fire TV, Google TV and Apple TV Compared";
const DESCRIPTION =
  "The best streaming devices in 2026: Roku Streaming Stick Plus for most TVs, Fire TV Stick 4K Plus and 4K Max for Alexa homes, Google TV Streamer for smart homes, the new Apple TV 4K for iPhone owners, and Roku Ultra for home theaters.";
const IMG = illustrationPath("streaming");
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "streaming" })), robots: { index: false, follow: true } };
}

const products: RoundupProduct[] = [
  {
    id: "roku-streaming-stick-plus",
    name: "Roku Streaming Stick Plus (2025)",
    label: "Best overall",
    asin: "B0DXY833HV",
    url: ali("B0DXY833HV"),
    why: "A finger-sized 4K HDR stick that runs off the TV's own USB port.",
    specs: [
      ["Video", "4K HDR (no Dolby Vision)"],
      ["Wi-Fi", "Dual-band"],
      ["Wired network", "No"],
      ["Power", "From the TV's USB port"],
      ["Remote", "Roku Voice Remote (AAA batteries)"],
      ["Extras", "AirPlay and HomeKit support"],
    ],
    body: [
      "If someone asked which one to buy and I had ten seconds, it'd be this. It plugs straight into an HDMI port, and Roku's page says it powers from the TV alone, with a USB-C to USB-A cable in the box. That sounds minor until you've seen a wall-mounted TV with a power brick dangling behind it. PCMag noted the Plus is efficient enough to run reliably off a TV's USB port without a wall adapter.",
      "Picture quality is plain 4K HDR. PCMag lists no Dolby Vision or Atmos. I don't think that matters as much as spec sheets make it sound: Samsung TVs don't support Dolby Vision anyway, and on a mid-range set the difference is small enough that most people couldn't pick it out in a blind swap.",
      "What you give up is real. No Ethernet option, a remote that eats AAA batteries, and banner ads on the home screen (PCMag says they take up less of the screen than Fire TV's or Google TV's). The interface is the selling point: a grid of app tiles, nothing clever, nothing that moves when you don't touch it.",
      "It also works with AirPlay and HomeKit, so an iPhone owner isn't locked out of casting.",
    ],
    buy: "A bedroom TV, a parent's TV, a travel kit, or any set where the built-in apps have gone slow.",
    skip: "your TV supports Dolby Vision and you care about it, or the TV sits far from the router. Look at the Fire TV Stick 4K Plus or the Roku Ultra.",
    image: IMG,
  },
  {
    id: "fire-tv-stick-4k-plus",
    name: "Amazon Fire TV Stick 4K Plus",
    label: "Best value with Dolby Vision",
    asin: "B0F7Z4QZTT",
    url: ali("B0F7Z4QZTT"),
    why: "Dolby Vision, HDR10+ and Atmos on Wi-Fi 6, with the older Android-based Fire OS.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10, HDR10+, HLG"],
      ["Wi-Fi", "Wi-Fi 6"],
      ["Wired network", "No"],
      ["Audio", "Dolby Atmos"],
      ["Software", "Fire OS"],
      ["Remote", "Alexa Voice Remote"],
    ],
    body: [
      "The name is a trap. The Verge reported in October 2025 that Amazon simply renamed the existing 2023 Fire TV Stick 4K to the 4K Plus, with no change to the hardware. Amazon then launched a new Fire TV Stick 4K on September 30, 2026, and its own announcement says that stick runs Vega OS and that older models stay on sale while supplies last.",
      "So the Plus is the last Fire stick of this type on Fire OS, apart from the Max. Per AFTVnews, Vega OS can't sideload Android apps. Most people never sideload anything. If you use a niche sports app or a local media player, though, that limit is the whole decision.",
      "The new 4K lists HDR10, HDR10+ and HLG but no Dolby Vision, per Amazon, and Dolby Vision is why I'd still point someone to the Plus. The home screen is the weak spot. It's built around Prime Video and sponsored rows, and if you don't live in Amazon's world you'll scroll past plenty you didn't ask for.",
    ],
    skip: "you want a quiet, tidy home screen (Roku), or you'd rather not wonder which Fire OS you're getting.",
    image: IMG,
  },
  {
    id: "fire-tv-stick-4k-max",
    name: "Amazon Fire TV Stick 4K Max (2nd gen)",
    label: "Best for Alexa homes",
    asin: "B0BP9SNVH9",
    url: ali("B0BP9SNVH9"),
    why: "Wi-Fi 6E, 16GB of storage and an art mode, still on Fire OS.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10, HDR10+, HLG"],
      ["Wi-Fi", "Wi-Fi 6E"],
      ["Wired network", "No"],
      ["Storage and memory", "16GB storage, 2GB RAM"],
      ["Software", "Fire OS 8"],
      ["Extras", "Ambient Experience art and widgets"],
    ],
    body: [
      "AFTVnews's launch coverage of the 2023 model lists Wi-Fi 6E, 2GB of RAM and 16GB of storage, double what the 4K Plus has. Picture quality matches the cheaper stick, so you're paying for headroom: more apps before it complains and a snappier menu. The catch is that Wi-Fi 6E only helps if your router broadcasts a 6 GHz band, and plenty of home routers still don't. Without one, the Max is a slightly quicker Plus that costs more.",
      "AFTVnews also flags the Ambient Experience (art, photos and widgets on an idle TV) as exclusive to the Max among sticks. Lovely in a living room, pointless in a bedroom. Amazon's own lineup post now calls the Max the premium stick for home theater fans, with Dolby Vision, Atmos and Alexa+ Home Theater.",
    ],
    image: IMG,
  },
  {
    id: "google-tv-streamer",
    name: "Google TV Streamer (4K)",
    label: "Best for smart homes",
    asin: "B0D8WJYSF9",
    url: ali("B0D8WJYSF9"),
    why: "A box with gigabit Ethernet, 32GB, Dolby Vision and a Thread border router.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10, HDR10+, HLG"],
      ["Wi-Fi", "Wi-Fi 5 (802.11ac)"],
      ["Wired network", "Gigabit Ethernet"],
      ["Storage and memory", "32GB storage, 4GB RAM"],
      ["Smart home", "Thread border router, Matter, Google Home panel"],
      ["Remote", "Voice remote with a find-my-remote button on the box"],
    ],
    body: [
      "This replaced the Chromecast with Google TV, and it's a box now, not a stick. Google's spec page lists 4GB of RAM, 32GB of storage, gigabit Ethernet and HDMI 2.1, so it should age better than any stick here.",
      "You don't buy it for streaming, because everything on this page runs Netflix. What it adds is Matter and a Thread border router, so it can sit in a smart home setup like a small hub. If you already own Nest cameras and Thread sensors, it may let you retire a separate hub. Android Authority called it the Android TV box to buy for the average user.",
      "No connected home? Don't pay extra for it. And Google's own page says an HDMI 2.1 cable is required and sold separately, so add one to the order.",
    ],
    pros: ["Ethernet, 32GB, Dolby Vision, Thread and Matter in one box"],
    cons: ["Wi-Fi 5 only", "Costs more than a stick", "No HDMI cable in the box"],
    buy: "Google Home or Nest households, and Android phone owners who want one hub for the TV and the smart home.",
    image: IMG,
  },
  {
    id: "apple-tv-4k-4th-gen",
    name: "Apple TV 4K (4th generation, 2026)",
    label: "Best for iPhone owners",
    asin: "B0HMX69N2K",
    url: ali("B0HMX69N2K"),
    why: "The best-regarded box here, with a clean interface, Wi-Fi 7 and 128GB.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10, HDR10+"],
      ["Wi-Fi", "Wi-Fi 7"],
      ["Wired network", "Gigabit Ethernet"],
      ["Chip and storage", "A19, 128GB"],
      ["Smart home", "Thread, Matter, Apple Home hub"],
      ["Remote", "Siri Remote with speaker and Precision Finding"],
    ],
    body: [
      "Apple released it in late 2026 as a single 128GB model, and Macworld says there are no other options. What Hi-Fi? lists the A19 chip (Apple claims up to 50 percent faster CPU and twice the GPU of the last one), Wi-Fi 7, Bluetooth 6.0 and a dedicated AV1 decoder, though it adds that most buyers won't feel those benefits right away.",
      "Nobody needs this much hardware to play Netflix. What you're buying is tvOS: a quiet interface, apps that open instantly, passwords typed on your phone, AirPlay that just works, and support for up to four HomePods as a wireless Atmos system. What Hi-Fi? called the picture and sound gains subtle but still named it the best video streamer you can buy.",
      "The price is the argument against it. What Hi-Fi? says it costs about twice what its predecessor did at launch, and Macworld's headline calls it a high price to pay for excellence. Macworld also says Siri AI isn't totally polished yet and that many features are on older models too.",
    ],
    skip: "you're on Android, you're watching on a 1080p set, or you'd rather spend the difference on a soundbar.",
    image: IMG,
  },
  {
    id: "roku-ultra",
    name: "Roku Ultra (2024)",
    label: "Best for home theaters",
    asin: "B0DF44RTTP",
    url: ali("B0DF44RTTP"),
    why: "Roku's top player: Dolby Vision, Atmos, Wi-Fi 6, Ethernet and a rechargeable backlit remote.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10+, HLG"],
      ["Wi-Fi", "Wi-Fi 6"],
      ["Wired network", "Ethernet (10/100)"],
      ["Audio", "Dolby Atmos"],
      ["Remote", "Voice Remote Pro (2nd ed.), backlit, rechargeable"],
      ["In the box", "Premium High Speed HDMI cable"],
    ],
    body: [
      "Same Roku software as the stick, plus what the stick leaves out: Dolby Vision, Atmos, Wi-Fi 6 and an Ethernet port. How-To Geek's review lists a snappy UI, HDMI 2.1b and a backlit USB-C rechargeable remote, and the box includes a Premium High Speed HDMI cable. The remote is the best part. A backlit, rechargeable one with a lost-remote finder is what I'd use most day to day.",
      "One strange cost-cutting choice: How-To Geek pointed out that the Ethernet port only runs at 10/100, not gigabit. That's still plenty for 4K streaming, since Netflix recommends about 15 Mbps for it, but it feels cheap in this class. They also said the UI still feels slightly clunky.",
    ],
    buy: "A main living-room TV with a soundbar, where a wired connection and a good remote are worth the extra.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="TV and streaming"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      labels={{ quick: "What to buy", why: "My take", buy: "A good match", skip: "Pass on it if", verdict: "What I'd actually buy", method: "Sources and caveats" }}
      answer="For most TVs I'd buy the Roku Streaming Stick Plus: it's small, simple and runs off the TV's USB port. Take the Fire TV Stick 4K Plus if you want Dolby Vision cheaply, the 4K Max for an Alexa house, the Google TV Streamer if you run Google Home, the new Apple TV 4K if you're deep in iPhone, and the Roku Ultra for a home theater."
      intro={[
        "Most smart TVs get slow around year three or four. Apps stop updating, menus lag, and one day the app your family uses just isn't there. A cheap stick fixes that, and it's the best-value TV upgrade going.",
        <>
          2026 added two wrinkles. Apple released a new Apple TV 4K, and Amazon moved its newer Fire TV sticks to its own Vega OS, which changes what you can install. Still picking the TV itself? My{" "}
          <Link href="/samsung-65-s85h-oled-article" className={link}>
            Samsung S85H OLED guide
          </Link>{" "}
          covers a popular 65-inch set.
        </>,
      ]}
      hero={{ src: IMG, alt: "Streaming devices compared: Roku, Fire TV, Google TV and Apple TV" }}
      tableTitle="The six streamers side by side"
      tableColumns={["Video", "Wi-Fi", "Wired network"]}
      products={products}
      howWePicked={
        <p className="text-base leading-relaxed text-muted-foreground mb-4">
          Nothing on this page comes from my own TV setup. Specs come from Roku, Amazon, Google and Apple, and where I lean on an opinion I name the outlet: PCMag, The Verge, AFTVnews, Android Authority, Macworld, What Hi-Fi? and How-To Geek. Who should buy what is my judgment. More in{" "}
          <Link href="/how-we-research" className={link}>
            how we research
          </Link>
          .
        </p>
      }
      extra={[
        {
          id: "fire-tv-vega-os",
          heading: "The Fire TV mess: Fire OS or Vega OS?",
          body: [
            "Amazon's lineup is hard to read this year. AFTVnews reports that Amazon confirmed all future Fire TV sticks will run Vega OS, a Linux-based system of its own, with no Android and no sideloading. The Fire TV Stick 4K Select (2025) and the new 4K stick launched on September 30, 2026 are Vega devices. The 4K Plus and 4K Max here keep Fire OS.",
            "Amazon says the new stick has the big apps plus over 2,000 more added since last year, including Spotify and VLC. A niche sports app or a Kodi-type player might still be missing, so check your specific app before ordering, or buy a Fire OS model.",
          ],
        },
        {
          id: "smart-tv-vs-streaming-stick",
          heading: "Skip the stick if your TV is fine, and pick by ecosystem if it isn't",
          body: [
            "If your TV is a couple of years old, feels quick and has every app you use, leave it alone. Buy a streamer when menus drag, an app is missing, the remote drives you up the wall, or you want something the TV can't do, like AirPlay or a Google Home panel.",
            "Once you do buy, my rule is to follow the phone. An iPhone household gets the most out of the Apple TV. Google Home plus Android points to the Google TV Streamer, and Alexa speakers everywhere point to a Fire stick. Mixed phones, or relatives who only want it to work, get a Roku. That last one matters if you're the person who answers tech-support calls from your parents: the same Roku on every TV means one remote layout to explain, and that beats any spec sheet.",
            "Ads are the other tiebreaker. Roku, Fire TV and Google TV all push promoted content on the home screen. PCMag says Roku's banners take up less of it than the other two, and Apple's tvOS is the quietest of the lot. If ads bug you, that alone can justify the Apple price.",
          ],
        },
        {
          id: "hdr-formats",
          heading: "Dolby Vision, HDR10+ and Atmos: buy only what your TV can show",
          body: [
            "The device can't add features the TV lacks. Dolby Vision is common on LG, Sony, TCL, Hisense and Vizio sets. Samsung doesn't support it and uses HDR10+ instead, so a Samsung owner gets nothing extra from the Dolby Vision devices. Atmos only matters with a soundbar or receiver that decodes it. A 4K stick on a 1080p TV simply sends 1080p, so buying 4K now just means you're ready when you swap the TV.",
          ],
        },
        {
          id: "related-guides",
          heading: "When the buffering is really your Wi-Fi",
          body: [
            <>
              Netflix recommends about 15 Mbps for 4K, which almost any home connection can do, so constant buffering usually points at weak Wi-Fi at the TV. Fix it with a device that has Ethernet (Google TV Streamer, Apple TV 4K, Roku Ultra), or improve coverage with a mesh kit. I compared eero and Deco systems in{" "}
              <Link href="/best-mesh-wifi-systems-2026" className={link}>
                best mesh Wi-Fi systems
              </Link>
              . If a console is also on your list, they run streaming apps too, and I covered those in{" "}
              <Link href="/best-gaming-consoles-2026" className={link}>
                best gaming consoles
              </Link>
              . And if it's a gift, the{" "}
              <Link href="/tech-gift-guide" className={link}>
                tech gift guide
              </Link>{" "}
              has company for it.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "Two checks before you order",
        points: [
          { title: "What your TV displays", body: "Dolby Vision TV: Fire TV 4K Plus or Max, the Google box, Apple TV or the Roku Ultra. Samsung TV: any of them, since HDR10+ is covered widely." },
          { title: "Sticks versus boxes", body: "Sticks vanish behind a wall mount and fit in a carry-on. Boxes sit on a shelf and bring Ethernet, more storage and quicker chips. If the signal is weak where the TV sits, buy a box with Ethernet before you buy a newer Wi-Fi standard." },
        ],
      }}
      verdict={[
        "I'd put the Roku in the cart and be done. The trap in this category is paying for a spec your TV can't show.",
        "Where I'd spend more: the Ultra if there's a soundbar and a wired connection, the Apple TV only if everything else you own is Apple, the Google box only if Google Home is already running the house. Where I wouldn't: the 4K Max, unless your router really does speak 6 GHz.",
      ]}
      faqTitle="Quick answers"
      faq={[
        { q: "Best one for a parent's TV?", a: "The Roku Streaming Stick Plus. The grid of tiles is easy to explain over the phone and it powers from the TV's USB port." },
        { q: "Roku or Fire TV, is one clearly better?", a: "No. Roku is simpler and ignores your phone brand. Fire TV leans on Alexa and Prime Video and has Dolby Vision on the 4K Plus and Max. Both show ads." },
        { q: "How is the new Fire TV Stick 4K different from the 4K Plus?", a: "The 4K Plus is the 2023 stick renamed, with Dolby Vision and Fire OS. The new 4K, launched September 30, 2026, runs Vega OS and lists no Dolby Vision." },
        { q: "Is the new Apple TV 4K worth it?", a: "Only inside Apple's world. What Hi-Fi? called the gains over the old model subtle." },
        { q: "Do I need to buy an HDMI cable?", a: "Not for the sticks or the Roku Ultra. Google says its Streamer needs an HDMI 2.1 cable sold separately, so add one." },
      ]}
      topics={["home", "gaming"]}
    />
  );
}
