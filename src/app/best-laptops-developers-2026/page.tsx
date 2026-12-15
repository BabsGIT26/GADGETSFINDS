import type { Metadata } from "next";
import Roundup, { type RoundupProduct } from "@/components/common/Roundup";
import { amazonPageMetadata } from "@/lib/seo";
import { illustrationPath } from "@/lib/illustrations";

const TAG = "gadgetsfindswebsite-20";
const PATH = "/best-laptops-developers-2026";
const SEO_TITLE = "Best Laptops for Programming in 2026";
const TITLE = "Best Laptops for Programming in 2026: Developer Picks";
const DESCRIPTION =
  "The best laptops for programming in 2026: MacBook Pro 14 M5 for most developers, MacBook Air M5 for value, and the M5 Max for big builds. Compare prices.";
const IMG = illustrationPath("laptop");
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({ path: PATH, title: SEO_TITLE, description: DESCRIPTION, kind: "laptop" });
}

const products: RoundupProduct[] = [
  {
    id: "macbook-pro-14-m5",
    name: "MacBook Pro 14 (M5, 16GB, 1TB)",
    label: "Best overall",
    url: amz("B0FWD623D1"),
    why: "The fan, the ports and the 1TB drive are what coding actually uses.",
    specs: [
      ["Chip", "Apple M5, 10-core CPU, 10-core GPU"],
      ["Memory / storage", "16GB / 1TB"],
      ["Display", "14.2-inch Liquid Retina XDR"],
      ["Ports", "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3"],
    ],
    body: [
      "If I had to name one laptop for a working developer in 2026, it'd be this. Not because the M5 is magic. It's the same chip family as the Air's, per Apple's spec pages. The difference is that this one has a fan, a 72.4Wh battery and 1TB of storage, so compile times stay steady on the fifth build in a row instead of the first.",
      "The 1TB matters more than people expect. Docker images, iOS simulators and a few hundred node_modules folders eat 512GB faster than you'd think. HDMI and the SD slot are minor, but at a desk they mean one less dongle in the bag. And if you ship iPhone or Mac apps, Xcode only runs on macOS, which makes this a short conversation.",
      "Apple also claims the Pro performs the same on battery as plugged in. I'd treat that as a marketing line until owners confirm it, but it's one of the few claims on a laptop spec page that points at how developers really work: on a train, unplugged, running tests.",
    ],
    skip: "your day is mostly web front ends and scripts. The Air below does that for less money and a lighter bag.",
    image: IMG,
  },
  {
    id: "macbook-air-13-m5",
    name: "MacBook Air 13 (M5, 16GB, 512GB)",
    label: "Best value",
    url: amz("B0GR19X8DC"),
    why: "Cheapest Mac I'd code on, as long as builds stay short.",
    specs: [
      ["Chip", "Apple M5"],
      ["Memory / storage", "16GB / 512GB"],
      ["Display", "13.6-inch Liquid Retina, 2560 x 1664"],
      ["Ports", "2x Thunderbolt 4, MagSafe 3, headphone jack"],
    ],
    body: [
      "16GB is plenty for an editor, a browser full of docs, a dev server and a couple of containers. The Air is silent, it weighs 2.7 pounds per Apple, and the rated 18 hours of video is the kind of battery that lets you leave the charger at home.",
      "The catch is thermal. No fan means the chip slows down when a build or a test suite runs for a long time. Two USB-C ports also means a hub on your desk. For a student, a bootcamp grad or someone writing Python and JavaScript, neither of those hurts much.",
    ],
    skip: "you build big projects, run several VMs, or need more than one external monitor on a regular basis. Pay for the Pro 14.",
    image: IMG,
  },
  {
    id: "macbook-pro-16-m5-max",
    name: "MacBook Pro 16 (M5 Max, 36GB, 2TB)",
    label: "Most power",
    url: amz("B0GR1F53WV"),
    why: "Treat it as a portable build server: big repos, VMs, local models.",
    specs: [
      ["Chip", "M5 Max, 18-core CPU, 32-core GPU"],
      ["Memory / storage", "36GB / 2TB"],
      ["Display", "16.2-inch Liquid Retina XDR, up to 120Hz"],
      ["Ports", "3x Thunderbolt 5, HDMI, SDXC, MagSafe 3"],
    ],
    body: [
      "This is a tool for a narrow group. Game-engine work, Metal development, large monorepos, several VMs at once, or running mid-size language models locally. The 18-core CPU shortens full rebuilds, and 36GB of unified memory gives those VMs and models somewhere to live. Apple rates this GPU config at 460GB/s of memory bandwidth, which is what local inference leans on.",
      "The 16.2-inch screen holds an editor and a terminal side by side without a second monitor. But it's heavy to carry. Be honest with yourself about whether your work uses those cores. Most web and mobile developers I'd point to the 14-inch instead.",
    ],
    skip: "you do web or mobile work. The 14-inch is far cheaper and lighter, and fast enough that you won't notice.",
    image: IMG,
  },
];

export default function Page() {
  return (
    <Roundup
      path={PATH}
      eyebrow="Laptops"
      title={TITLE}
      updated="December 2026"
      description={DESCRIPTION}
      answer="For most developers the best laptop for programming in 2026 is the MacBook Pro 14 with the M5. It has a fan for long compiles, 1TB of storage and all-day battery. The MacBook Air M5 is the cheaper pick for web and scripting work, and the 16-inch M5 Max is for huge builds, VMs and local AI models."
      intro={[
        "Three Macs, one short list, and a section for people who can't use a Mac. I picked on the things that matter to a coder: sustained CPU speed, memory you can't upgrade later, storage, ports and how much screen you get. Gaming-style specs didn't factor in.",
      ]}
      hero={{ src: IMG, alt: "Laptops for programming" }}
      tableTitle="Programming laptops compared"
      tableColumns={["Chip", "Memory / storage", "Display"]}
      products={products}
      labels={{
        quick: "The short answer",
        why: "Why a developer would want it",
        buy: "Fits this kind of developer",
        skip: "Why you might not",
        verdict: "My pick",
        method: "Where the specs come from",
      }}
      howWePicked={
        <p className="mb-4 leading-relaxed">
          I read Apple's tech spec pages for each model and compared them against what owners say about builds, thermals and memory. The numbers are Apple's and the opinions are mine. Method details: {" "}
          <a href="/how-we-research" className="underline underline-offset-4 decoration-amber-500/80 hover:text-foreground">how we research</a>.
        </p>
      }
      extra={[
        {
          id: "windows-linux",
          heading: "If you need Windows or Linux instead",
          body: [
            "A Mac is the wrong tool when your stack depends on Windows (.NET desktop work, DirectX, some enterprise software) or when you want Linux running directly on the hardware. Then shop for a recent Intel Core Ultra, AMD Ryzen AI or Snapdragon X machine with at least 16GB of RAM, ideally upgradeable, a 1TB SSD and a keyboard you've typed on.",
            "For Linux, ThinkPads and Dell Pro models are the safe bet, since both brands sell some configurations with Ubuntu or Linux support from the factory. A 32GB machine with a fast single core will feel closer to the MacBook Pro 14 on big builds than a fanless 16GB ultraportable. I'm not naming a Windows or Linux model here because I couldn't confirm a current listing I'd stand behind.",
          ],
        },
      ]}
      buyingGuide={{
        heading: "What I'd check before paying",
        intro: "Five things, in the order I'd look at them.",
        points: [
          { title: "RAM first", body: "16GB is where I'd start in 2026. Go to 32GB if Docker, Android emulators or VMs are open all day. Thin laptops, and every MacBook, can't take more memory later." },
          { title: "Single-core speed", body: "It decides how quick a test run or an IDE index feels. More cores matter for big parallel compiles, not for most daily work." },
          { title: "Storage", body: "512GB disappears with SDKs, containers and simulators. 1TB is the size where you stop thinking about it." },
          { title: "Screen and ports", body: "14 inches travels well. At a desk, check how many external monitors it can drive and whether HDMI is built in." },
          { title: "Operating system", body: "iPhone and Mac apps need macOS. .NET and game development lean Windows. Linux wants a business laptop with good driver support." },
        ],
      }}
      verdict={[
        "Buy the MacBook Pro 14 if you code every day and the laptop is how you earn money. Buy the Air if your work is web, scripts or school and you'd rather keep the savings. The 16-inch only makes sense when the cores and memory are doing real work.",
        "Comparing every current Mac, not just the coding ones? I put them side by side in the best MacBooks guide.",
      ]}
      faqTitle="Before you buy a coding laptop"
      faq={[
        { q: "How much RAM do I really need?", a: "16GB for web and general development. If you keep Docker, Android emulators or VMs running, get 32GB or more, because you can't add it later." },
        { q: "Is the Air enough, or will I regret it?", a: "For web development, scripting and learning, it's enough. You'd notice the missing fan only on long builds and big test suites." },
        { q: "Mac or Windows for coding?", a: "Mac if you build iPhone or Mac apps or want a Unix shell out of the box. Windows for .NET and most game development. Web work runs fine on either." },
        { q: "Is there a good Linux laptop for developers in 2026?", a: "Yes, but I haven't listed one. Look at ThinkPad or Dell Pro lines with a recent AMD or Intel chip, 32GB if you can, a 1TB SSD and documented Linux support for Wi-Fi and sleep." },
        { q: "Which one keeps build times steady?", a: "The 14-inch Pro, because the fan lets it hold speed. The Air is lighter but slows down on long builds, and the 16-inch is faster but bigger." },
      ]}
      dealBox={{ productName: "Laptops for Programming", href: `https://www.amazon.com/s?k=laptop+for+programming&tag=${TAG}` }}
    />
  );
}
