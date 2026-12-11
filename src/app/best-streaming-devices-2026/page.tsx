import type { Metadata } from "next";
import Link from "next/link";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-streaming-devices-2026";
const SEO_TITLE = "Best Streaming Devices (2026): Roku, Fire TV, Google, Apple";
const TITLE = "Best Streaming Devices in 2026: Roku, Fire TV, Google TV and Apple TV Compared";
const DESCRIPTION =
  "The best streaming devices in 2026: Roku Streaming Stick Plus for most TVs, Fire TV Stick 4K Plus and 4K Max for Alexa homes, Google TV Streamer for smart homes, the new Apple TV 4K for iPhone owners, and Roku Ultra for home theaters.";
const IMG = illustrationPath("streaming");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const link =
  "underline decoration-amber-500/80 underline-offset-4 hover:text-foreground";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "streaming" });
}

const products: RoundupProduct[] = [
  {
    id: "roku-streaming-stick-plus",
    name: "Roku Streaming Stick Plus (2025)",
    label: "Best overall",
    url: amz("B0DXY833HV"),
    why: "Simple 4K HDR streaming that hides behind the TV and runs off the TV's USB port.",
    specs: [
      ["Video", "4K HDR10, HDR10+, HLG (no Dolby Vision)"],
      ["Wi-Fi", "Wi-Fi 5 (802.11ac)"],
      ["Wired network", "No"],
      ["Power", "From the TV's USB port"],
      ["Remote", "Roku Voice Remote (batteries)"],
      ["Extras", "AirPlay, Backdrops screensavers"],
    ],
    body: [
      "For most people adding streaming to a TV, this is the easiest recommendation. The Streaming Stick Plus is a small stick (about 3.7 inches long) that plugs straight into an HDMI port and can draw power from the TV's USB port, so there is no extra power brick behind a wall-mounted set. It streams in 4K with HDR10, HDR10+ and HLG, supports AirPlay from iPhones, and comes with a voice remote that also controls TV power and volume.",
      "Independent reviewers agree on why it wins. Tom's Guide made it its best streaming device overall in November 2026, praising the compact design and simple interface, and Digital Trends named it its best holiday streaming gift on December 7, 2026. Roku's home screen is a plain grid of apps, which is easier for less technical relatives than the content-heavy screens on Fire TV and Google TV, and Roku is not tied to Apple, Google or Amazon, so it works with any phone.",
      "The trade-offs are known: no Dolby Vision, Wi-Fi 5 rather than Wi-Fi 6, a remote that runs on batteries, and ads on the home screen. Turn off video autoplay in settings so trailers do not start on their own.",
    ],
    pros: [
      "Tiny stick that runs off the TV's USB power",
      "Simple, neutral Roku interface",
      "4K with HDR10+ and AirPlay",
    ],
    cons: ["No Dolby Vision", "Remote uses batteries", "Home-screen ads"],
    buy: "Anyone upgrading an older smart TV or a bedroom set, buying for parents or grandparents, or wanting a stick to take on trips.",
    skip: "your TV supports Dolby Vision and you want it, or you need Ethernet. The Fire TV Stick 4K Plus adds Dolby Vision; the Roku Ultra adds Ethernet and a better remote.",
    image: IMG,
  },
  {
    id: "fire-tv-stick-4k-plus",
    name: "Amazon Fire TV Stick 4K Plus",
    label: "Best value with Dolby Vision",
    url: amz("B0F7Z4QZTT"),
    why: "4K with Dolby Vision, HDR10+ and Dolby Atmos on Wi-Fi 6, running the familiar Fire OS app store.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10, HDR10+, HLG"],
      ["Wi-Fi", "Wi-Fi 6"],
      ["Wired network", "No"],
      ["Audio", "Dolby Atmos"],
      ["Software", "Fire OS"],
      ["Remote", "Alexa Voice Remote"],
    ],
    body: [
      "The Fire TV Stick 4K Plus is the stick to pick if your TV supports Dolby Vision. Amazon renamed its 2023 second-generation Fire TV Stick 4K as the 4K Plus when it launched a new third-generation 4K stick in September 2026, so this is proven hardware with a new name. It handles Dolby Vision, HDR10+ and Dolby Atmos, connects over Wi-Fi 6, and comes with the Alexa Voice Remote, which can also control your TV's power and volume.",
      "It runs Fire OS, Amazon's Android-based system, which matters in 2026. Trusted Reviews explains that Amazon's newest Fire TV sticks run its new Vega OS instead, and Digital Trends warns that Vega OS no longer supports traditional Android app sideloading. If you rely on a niche app that is not in Amazon's store, the Fire OS-based 4K Plus and 4K Max are the safer Fire TV picks.",
      "Like every Fire TV, the home screen leans hard on Prime Video and sponsored rows. If you are not an Amazon household, the cleaner Roku interface may suit you better even without Dolby Vision.",
    ],
    pros: ["Dolby Vision, HDR10+ and Atmos", "Wi-Fi 6", "Fire OS with the full Amazon app store"],
    cons: ["Busy, ad-heavy home screen", "Usually needs the included wall adapter", "Pushes Amazon content first"],
    buy: "Prime Video households, Alexa users, and anyone with a Dolby Vision TV who wants a low-cost stick.",
    skip: "you want the simplest interface (Roku) or a stick that also controls a large smart home (Google TV Streamer).",
    image: IMG,
  },
  {
    id: "fire-tv-stick-4k-max",
    name: "Amazon Fire TV Stick 4K Max (2nd gen)",
    label: "Best for Alexa homes",
    url: amz("B0BP9SNVH9"),
    why: "Amazon's fastest Fire OS stick, with Wi-Fi 6E, 16GB of storage and the Ambient art mode.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10, HDR10+, HLG"],
      ["Wi-Fi", "Wi-Fi 6E"],
      ["Wired network", "No"],
      ["Storage and memory", "16GB storage, 2GB RAM"],
      ["Software", "Fire OS 8"],
      ["Extras", "Ambient Experience art and widgets"],
    ],
    body: [
      "The 4K Max is the upgrade pick inside the Fire TV range. Amazon's own device specifications list Wi-Fi 6E support, 16GB of storage and 2GB of memory, double the storage of the 4K Plus. That extra room helps if you install many apps or games, and Wi-Fi 6E can make streaming steadier in busy apartment buildings if your router supports the 6 GHz band.",
      "It also adds the Ambient Experience, which turns the idle TV into a frame for art, photos and smart-home widgets, and it works as an Alexa hub for viewing compatible cameras and controlling lights by voice. It runs Fire OS 8 rather than Vega OS, so sideloading and the full Fire OS app catalog still work.",
      "For most people the cheaper 4K Plus is enough. The Max makes sense if you have a Wi-Fi 6E router, a crowded network, or you want the most responsive Fire TV stick.",
    ],
    pros: ["Wi-Fi 6E", "16GB storage, the most of any Fire TV stick here", "Ambient art mode and Alexa smart-home control"],
    cons: ["Costs more than the 4K Plus for similar picture quality", "Ad-heavy home screen", "No Ethernet without an adapter"],
    buy: "Alexa households, gamers who install many apps, and people with a Wi-Fi 6E router or a crowded wireless network.",
    skip: "you just want Netflix and YouTube on a bedroom TV. The Roku Streaming Stick Plus or Fire TV Stick 4K Plus costs less.",
    image: IMG,
  },
  {
    id: "google-tv-streamer",
    name: "Google TV Streamer (4K)",
    label: "Best for smart homes",
    url: amz("B0D8WJYSF9"),
    why: "A 4K box with Ethernet, 32GB, Dolby Vision and a built-in Thread border router for Matter devices.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10, HDR10+, HLG"],
      ["Wi-Fi", "Wi-Fi 5"],
      ["Wired network", "Gigabit Ethernet"],
      ["Storage and memory", "32GB storage, 4GB RAM"],
      ["Smart home", "Thread border router, Matter, Google Home panel"],
      ["Remote", "Voice remote with find-my-remote button"],
    ],
    body: [
      "Google's streaming box replaced the old Chromecast with Google TV, and it is the best choice if you are invested in Google Home. It sits under the TV rather than behind it, has gigabit Ethernet for a stable wired connection, 32GB of storage, and supports Dolby Vision, HDR10+ and Dolby Atmos. Google TV pulls shows from all your services into one personalized home screen and gives access to the large Android TV app catalog.",
      "The extras are what set it apart. A Google Home panel on the TV lets you view compatible security cameras and adjust lights or the thermostat, and the built-in Thread border router helps Matter smart-home devices connect. Tom's Guide highlighted the smart-home controls and live TV integrations, and Digital Trends picked it as its best gift for smart-home enthusiasts. Gemini also helps with search and can generate custom screensavers.",
      "It costs much more than a stick, and an HDMI cable is not included, so buy one with it. If you do not use Google Home, a Roku or Fire TV stick delivers the same streaming apps for less.",
    ],
    pros: ["Ethernet, 32GB storage and Dolby Vision", "Google Home panel, Thread and Matter", "Remote finder button"],
    cons: ["Expensive next to sticks", "No HDMI cable in the box", "Wi-Fi 5 only"],
    buy: "Google Home and Nest households, Android phone owners, and anyone who wants Ethernet and plenty of app storage.",
    skip: "you only need streaming apps on a secondary TV, or your home runs on Alexa or Apple Home.",
    image: IMG,
  },
  {
    id: "apple-tv-4k-4th-gen",
    name: "Apple TV 4K (4th generation, 2026)",
    label: "Best for iPhone owners",
    url: amz("B0HMX69N2K"),
    why: "The fastest, ad-free streaming box, with the A19 chip, Wi-Fi 7, Ethernet and AI Siri.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10, HDR10+"],
      ["Wi-Fi", "Wi-Fi 7"],
      ["Wired network", "Gigabit Ethernet"],
      ["Chip, memory and storage", "A19, 8GB RAM, 128GB"],
      ["Smart home", "Thread, Matter, Apple Home hub"],
      ["Remote", "Siri Remote with speaker and Precision Finding"],
    ],
    body: [
      "Apple released a fourth-generation Apple TV 4K in late 2026, and it is the most capable streaming box you can buy. FlatpanelsHD's detailed review lists an A19 chip with 8GB of RAM, 128GB of storage, Wi-Fi 7 through Apple's N1 chip, gigabit Ethernet, Thread, Bluetooth 6, AV1 video decoding, built-in microphones and a new Siri Remote with a speaker for Precision Finding. AppleInsider notes there is now only one model, so every unit gets Ethernet, Thread and the larger storage.",
      "The software is the real reason to buy it. tvOS has no home-screen ads, apps launch quickly, and the box works tightly with iPhones: you can type passwords on your phone, use AirPlay, pair up to four HomePods for surround sound, and use it as an Apple Home hub. It is also a capable box for Apple Arcade and controller games.",
      "The catch is cost. Tom's Guide pointed out that it costs about twice as much as the 2022 model, and full use of AI Siri needs a recent iPhone or iPad that supports Apple Intelligence. Apple does not include an HDMI cable. If you do not live in Apple's world, the Google TV Streamer or Roku Ultra offers most of the picture quality for less.",
    ],
    pros: ["Fast, ad-free interface", "Wi-Fi 7, Ethernet, 128GB, Thread", "Deep iPhone, HomePod and Apple Home integration"],
    cons: ["Much more expensive than rivals", "AI Siri needs a recent Apple device", "No HDMI cable in the box"],
    buy: "iPhone and Mac households, Apple TV+ and Fitness+ subscribers, HomePod owners, and anyone who hates home-screen ads.",
    skip: "you use Android, want to spend little, or only need the main streaming apps.",
    image: IMG,
  },
  {
    id: "roku-ultra",
    name: "Roku Ultra (2024)",
    label: "Best for home theaters",
    url: amz("B0DF44RTTP"),
    why: "Roku's best player, with Dolby Vision, Wi-Fi 6, Ethernet and a backlit, rechargeable remote.",
    specs: [
      ["Video", "4K Dolby Vision, HDR10+, HLG"],
      ["Wi-Fi", "Wi-Fi 6"],
      ["Wired network", "Ethernet"],
      ["Audio", "Dolby Atmos"],
      ["Remote", "Voice Remote Pro (2nd ed.), backlit, rechargeable"],
      ["In the box", "Premium High Speed HDMI cable"],
    ],
    body: [
      "The Roku Ultra is the Roku to buy for a main living-room TV with a good sound system. It adds what the Streaming Stick Plus leaves out: Dolby Vision, Dolby Atmos, Wi-Fi 6, and an Ethernet port for a wired connection when the router is far away. Roku says the 2024 model is faster than the previous Ultra.",
      "The remote is a highlight. The Voice Remote Pro (2nd edition) has backlit buttons, a rechargeable battery, hands-free voice control and a lost-remote finder. Digital Trends named the Ultra its best streaming device for movie lovers and noted that Roku includes a Premium High Speed HDMI cable, which Apple and Google do not.",
      "You get the same simple Roku interface as the cheaper stick, including its home-screen ads. For a bedroom TV, the Streaming Stick Plus gives you most of the experience for much less.",
    ],
    pros: ["Dolby Vision and Atmos", "Ethernet and Wi-Fi 6", "Backlit, rechargeable remote with finder", "HDMI cable included"],
    cons: ["Costs more than the Roku stick", "Home-screen ads", "Overkill for a small TV"],
    buy: "Home theater owners, families who watch movies in the dark, and anyone who wants Roku with a wired connection.",
    skip: "your TV is small or does not support Dolby Vision. The Streaming Stick Plus is enough.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="TV and streaming"
      title={TITLE}
      updated="December 11, 2026"
      description={DESCRIPTION}
      answer="The best streaming device for most TVs in 2026 is the Roku Streaming Stick Plus: simple, compact 4K HDR streaming powered by the TV's USB port. Pick the Fire TV Stick 4K Plus for low-cost Dolby Vision, the Fire TV Stick 4K Max for Alexa homes and Wi-Fi 6E, the Google TV Streamer for Google Home, the new Apple TV 4K if you own an iPhone, and the Roku Ultra for a home theater."
      intro={[
        "A streaming device is often the cheapest way to make an older TV feel new. TV makers stop updating their built-in apps after a few years, menus slow down, and some apps disappear, while a stick or box gets years of updates. 2026 also brought big changes: Apple launched a fourth-generation Apple TV 4K, and Amazon moved its newest Fire TV sticks to Vega OS, which changes which apps you can install.",
        <>
          This guide is based on research, not lab tests. We compared maker specifications and independent reviews from outlets such as Tom's Guide, Digital Trends, FlatpanelsHD and Trusted Reviews, plus owner feedback, and we do not publish scores or star ratings. If you are still choosing the TV itself, our{" "}
          <Link href="/samsung-65-s85h-oled-article" className={link}>
            Samsung S85H OLED guide
          </Link>{" "}
          covers a popular 65-inch option.
        </>,
      ]}
      hero={{ src: IMG, alt: "Streaming devices compared: Roku, Fire TV, Google TV and Apple TV" }}
      tableTitle="Best streaming devices compared"
      tableColumns={["Video", "Wi-Fi", "Wired network"]}
      products={products}
      extra={[
        {
          id: "fire-tv-vega-os",
          heading: "Fire TV in 2026: Fire OS vs Vega OS, explained",
          body: [
            "Amazon's lineup is more confusing than ever. Starting with the Fire TV Stick 4K Select, Amazon's new sticks run Vega OS, a lightweight system Amazon built itself, instead of the Android-based Fire OS. That includes the Fire TV Stick HD released in 2026 and the third-generation Fire TV Stick 4K launched on September 30, 2026, which is slimmer and can draw power from the TV's USB port. Trusted Reviews confirms the new 4K stick runs Vega OS with Alexa+, while the older hardware now sold as the Fire TV Stick 4K Plus keeps Fire OS.",
            "Why it matters: Vega OS does not support traditional Android app sideloading, as Digital Trends warns, and not every Fire OS app is available on it yet. The major services (Netflix, Prime Video, YouTube, Disney+, HBO Max and others) are covered, but if you use a niche app, a sports app or a media server client, check that it exists on Vega OS before you buy, or choose a Fire OS model such as the 4K Plus or 4K Max on this page.",
          ],
        },
        {
          id: "smart-tv-vs-streaming-stick",
          heading: "Do you need a streaming device if you have a smart TV?",
          body: [
            "Not always. If your TV is recent, fast, and has every app you use, you can skip the extra box. A streaming device is worth buying when the TV's menus are slow, an app you need is missing or no longer updated, the remote is frustrating, or you want features the TV lacks, such as AirPlay, a Google Home panel, or Dolby Vision streaming through a better app.",
            "It also helps when a home has TVs from different brands. Putting the same Roku, Fire TV, Google TV or Apple TV on every set gives everyone one interface and one remote layout, which is especially helpful for older relatives.",
          ],
        },
        {
          id: "hdr-formats",
          heading: "4K, HDR10+, Dolby Vision and Atmos: what to match",
          body: [
            "A streaming device can only output what your TV can show. Check your TV's specifications for 4K, HDR10+, Dolby Vision and Dolby Atmos support, then pick a device that matches. Dolby Vision is supported by many LG, Sony, TCL, Hisense and Vizio TVs, while Samsung TVs use HDR10+ instead, so a Samsung owner loses nothing with the Roku Streaming Stick Plus. Dolby Atmos matters only if you have a soundbar or receiver that decodes it.",
            "For a 1080p TV, any of these 4K devices still works and simply sends a 1080p picture. Buying a 4K model now means it is ready if you upgrade the TV later.",
          ],
        },
        {
          id: "related-guides",
          heading: "Better Wi-Fi for smoother streaming",
          body: [
            <>
              Buffering is often a Wi-Fi problem rather than a device problem. If the TV is far from the router, either use a device with Ethernet (Google TV Streamer, Apple TV 4K, Roku Ultra) or improve coverage with a mesh system; our{" "}
              <Link href="/best-mesh-wifi-systems-2026" className={link}>
                best mesh Wi-Fi systems
              </Link>{" "}
              guide compares eero and Deco kits. Gamers can compare consoles, which also run streaming apps, in our{" "}
              <Link href="/best-gaming-consoles-2026" className={link}>
                best gaming consoles
              </Link>{" "}
              guide, and our{" "}
              <Link href="/tech-gift-guide" className={link}>
                tech gift guide
              </Link>{" "}
              has more ideas if a streaming stick is a present.
            </>,
          ],
        },
      ]}
      buyingGuide={{
        heading: "How to choose a streaming device",
        intro: "Match the device to your TV, your phone and the rest of your home, not to the biggest feature list.",
        points: [
          { title: "Your ecosystem", body: "iPhone household: Apple TV 4K. Google Home or Android: Google TV Streamer. Alexa and Prime Video: a Fire TV stick. Mixed phones or less technical users: Roku, which is neutral and simple." },
          { title: "Your TV's formats", body: "Check whether the TV supports Dolby Vision or HDR10+. Dolby Vision TVs benefit from the Fire TV 4K Plus, 4K Max, Google TV Streamer, Apple TV 4K or Roku Ultra. Samsung TVs use HDR10+, which every 4K device here supports." },
          { title: "Stick or box", body: "Sticks hide behind wall-mounted TVs and can travel. Boxes sit on a shelf and add Ethernet, more storage and faster chips. Some new sticks run on the TV's USB power, so you need no extra outlet." },
          { title: "Wired network", body: "If your Wi-Fi is weak where the TV sits, a box with Ethernet is the most reliable fix. Otherwise newer Wi-Fi (6, 6E or 7) helps in crowded buildings." },
          { title: "Apps and software", body: "All major services run on every platform here. If you use niche apps or sideload, avoid Vega OS Fire TV models and check app availability first." },
          { title: "Ads and extras", body: "Roku, Fire TV and Google TV show promoted content on the home screen; Apple TV does not. Consider whether you value a backlit remote, a remote finder, an included HDMI cable, or smart-home controls." },
        ],
      }}
      verdict={[
        "Buy the Roku Streaming Stick Plus for almost any TV: it is simple, compact and powered by the TV. Choose the Fire TV Stick 4K Plus for low-cost Dolby Vision on Fire OS, the Fire TV Stick 4K Max for Alexa homes with a Wi-Fi 6E router, the Google TV Streamer if you run Google Home, the 2026 Apple TV 4K if you own an iPhone and want the fastest ad-free box, and the Roku Ultra for a home theater that needs Ethernet and Dolby Vision.",
      ]}
      faqTitle="Streaming device questions"
      faq={[
        { q: "What is the best streaming device in 2026?", a: "The Roku Streaming Stick Plus for most TVs. It streams in 4K with HDR10+, runs off the TV's USB port and has the simplest interface. Choose the Apple TV 4K (4th generation) for the most powerful, ad-free experience if you use an iPhone." },
        { q: "Roku or Fire TV Stick: which is better?", a: "Roku is simpler and brand-neutral, with a plain grid of apps. Fire TV is better for Alexa and Prime Video households and adds Dolby Vision on the 4K Plus and 4K Max. Both have the major streaming apps and show some home-screen ads." },
        { q: "What is the difference between the Fire TV Stick 4K and the Fire TV Stick 4K Plus?", a: "The Fire TV Stick 4K Plus is the 2023 second-generation 4K stick under a new name and runs the Android-based Fire OS. The third-generation Fire TV Stick 4K, launched in September 2026, runs Amazon's Vega OS, which does not support traditional Android sideloading." },
        { q: "Is the new Apple TV 4K worth it?", a: "If you live in Apple's ecosystem, yes: it has an A19 chip, 128GB, Wi-Fi 7, Ethernet, no home-screen ads and tight iPhone and HomePod integration. It costs far more than other devices, so Android users and people who only need the main apps should buy a Roku, Fire TV or Google TV device instead." },
        { q: "Do streaming devices need a subscription?", a: "No. The hardware works without a subscription. You pay separately for services such as Netflix or Disney+, and every platform also offers free ad-supported channels." },
        { q: "Will a 4K streaming stick work on a 1080p or older TV?", a: "Yes, if the TV has an HDMI port. The device sends a picture at the TV's resolution. HDR and Dolby Vision only work on TVs that support them." },
        { q: "Do I need an HDMI cable?", a: "Sticks plug directly into the TV. Boxes need an HDMI cable: the Roku Ultra includes one, but the Apple TV 4K and Google TV Streamer do not, so buy a High Speed HDMI cable with them." },
      ]}
      topics={["home", "gaming"]}
      dealBox={{ productName: "Streaming Devices", href: `https://www.amazon.com/s?k=4k+streaming+device&tag=${TAG}` }}
    />
  );
}
