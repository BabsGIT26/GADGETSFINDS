import type { Metadata } from "next";
import ProductArticle from "@/components/common/ProductArticle";
import { amazonPageMetadata } from "@/lib/seo";
import { ali } from "@/lib/aliexpress";

const PATH = "/i9-10980hk-laptop";
const KEY = "3256812554799996";
const URL = ali(KEY);
const SEO_TITLE = "Intel Core i9-10980HK, 16GB, 1TB";
const TITLE = "Intel Core i9-10980HK, 16GB, 1TB";
const DESCRIPTION =
  "A 15.6-inch Windows 11 laptop with an 8-core Intel Core i9-10980HK, 16GB of memory, and a 1TB or 2TB SSD.";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await amazonPageMetadata({
      path: PATH,
      title: SEO_TITLE,
      description: DESCRIPTION,
      kind: "laptop",
      ogImage: "https://www.gadgets-finds.com/photos/i9-10980hk-laptop-og.jpg",
    })),
    // Dec 26 2026: unbranded listing from an unverified seller. Kept live for visitors, hidden from Google.
    robots: { index: false, follow: true },
  };
}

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
      answer="A 15.6-inch Windows 11 laptop built around an 8-core Intel Core i9-10980HK. It has 16GB of memory, a 1TB or 2TB SSD, and a fingerprint reader."
      image={{ src: "/photos/i9-10980hk-laptop.jpg", alt: "15.6-inch Intel Core i9 laptop", tight: true }}
      cta={{ href: URL, hidePrice: true }}
      bestFor="Someone who wants a big-screen Windows laptop with an 8-core chip and a lot of storage"
      glance={[
        ["Screen", "15.6-inch"],
        ["Chip", "Intel Core i9-10980HK, 8 cores, 16 threads, up to 5.3 GHz"],
        ["Memory", "16GB"],
        ["Storage", "1TB or 2TB SSD"],
        ["System", "Windows 11"],
        ["Unlock", "Fingerprint"],
      ]}
      why={[
        "The i9-10980HK is an 8-core chip that boosts to 5.3 GHz. Sixteen threads is a lot of room for a browser, a video call, and a pile of open files at the same time.",
        "16GB of memory and a 1TB or 2TB SSD mean the laptop is not starting from a small drive. Windows 11 is installed, and the fingerprint reader unlocks it.",
      ]}
      sections={[
        {
          heading: "The chip",
          body: [
            "Intel's Core i9-10980HK has 8 cores and 16 threads, with a 5.3 GHz max turbo. That is the part that makes this a faster 15.6-inch laptop than the usual office machine.",
          ],
        },
        {
          heading: "The laptop",
          body: [
            "The screen is 15.6 inches. Storage on the listing is a 1TB or 2TB SSD, with 16GB of memory and Windows 11. A fingerprint reader sits on the machine.",
          ],
        },
      ]}
      faqTitle="i9 laptop questions"
      faq={[
        { q: "How many cores does the chip have?", a: "The Core i9-10980HK has 8 cores and 16 threads, and it boosts to 5.3 GHz." },
        { q: "How much storage is on the listing?", a: "1TB or 2TB SSD, with 16GB of memory." },
        { q: "What screen size is it?", a: "15.6 inches." },
      ]}
      products={["Intel Core i9-10980HK laptop"]}
      dealBox={{ productName: "Intel Core i9-10980HK laptop", href: URL }}
    />
  );
}
