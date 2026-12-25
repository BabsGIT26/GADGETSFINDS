import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/app/homepage/components/Footer";
import Link from "next/link";

import { illustrationAlt } from "@/lib/illustrations";
import { photosForRoutes } from "@/lib/amazon/route-photos";
export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "Mini Gadgets — Gadgets Finds",
  description: "Small useful gadgets for everyday carry. Screen cleaners, tools, and compact accessories.",
  metadataBase: new URL("https://www.gadgets-finds.com"),
  alternates: { canonical: "https://www.gadgets-finds.com/mini-gadgets" },
  openGraph: {
    title: "Mini Gadgets",
    description: "Small useful gadgets and accessories.",
    url: "https://www.gadgets-finds.com/mini-gadgets",
    siteName: "Gadgets Finds",
    images: [{ url: "/og-home.png", width: 1200, height: 630, alt: "Mini Gadgets" }],
  },
};

const gadgets = [
  {
    title: "YTT Touchscreen Screen Cleaner Spray",
    href: "/ytt-touchscreen-cleaner",
    image: "/assets/illustrations/cleaner.svg",
    excerpt: "Two-in-one spray and microfiber cloth for phones, tablets, laptops, and car screens.",
  },
  {
    title: "Outlet Extender Stick for Behind Couch",
    href: "/outlet-extender-stick",
    image: "/assets/illustrations/outlet.svg",
    excerpt: "Bring hard-to-reach outlets behind couches and desks within easy reach.",
  },
  {
    title: "Ultra-Slim Magnetic Power Bank",
    href: "/ultra-slim-magnetic-power-bank",
    image: "/assets/illustrations/powerbank.svg",
    excerpt: "Ultra-thin MagSafe-compatible power bank with Qi2 wireless charging.",
  },
  {
    title: "Apple AirTag",
    href: "/apple-airtag",
    image: "/assets/illustrations/tracker.svg",
    excerpt: "Precision tracker that works with the Find My network.",
  },
  {
    title: "USB-C Power Meter",
    href: "/usb-c-power-meter",
    image: "/assets/illustrations/meter.svg",
    excerpt: "Test voltage, current, and wattage of your chargers and cables.",
  },
  {
    title: "Mini GaN Charger 65W",
    href: "/ugreen-nexode-mini-30w",
    image: "/assets/illustrations/charger.svg",
    excerpt: "Compact GaN charger with multiple ports for phones and laptops.",
  },
  {
    title: "Phone Cooler Ice Card",
    href: "/phone-cooler-ice-card",
    image: "/assets/illustrations/gadget.svg",
    excerpt: "Magnetic phone cooler that keeps your phone cool during gaming.",
  },
  {
    title: "Ultra-Mini Webcam",
    href: "/ultra-mini-webcam",
    image: "/assets/illustrations/webcam.svg",
    excerpt: "Tiny 4K webcam that fits in a pocket for video calls.",
  },
  {
    title: "Anker MagGo Power Bank",
    href: "/ultra-slim-magnetic-power-bank",
    image: "/assets/illustrations/powerbank.svg",
    excerpt: "Qi2 MagSafe power bank with smart display and foldable stand.",
  },
  {
    title: "KeySmart SmartCard Tracker",
    href: "/keysmart-smartcard-tracker",
    image: "/assets/illustrations/tracker.svg",
    excerpt: "Ultra-thin credit card size Find My tracker that recharges wirelessly.",
  },
  {
    title: "OLIGHT iMini 2 Flashlight",
    href: "/olight-imini-2-flashlight",
    image: "/assets/illustrations/flashlight.svg",
    excerpt: "Tiny rechargeable keychain flashlight with magnetic base.",
  },
  {
    title: "UGREEN Nexode Mini 30W",
    href: "/ugreen-nexode-mini-30w",
    image: "/assets/illustrations/charger.svg",
    excerpt: "Ultra-compact GaN 30W USB-C charger with foldable plug.",
  },
  {
    title: "Magnetic Phone Stand Wallet",
    href: "/magnetic-phone-stand-wallet",
    image: "/assets/illustrations/phone-stand.svg",
    excerpt: "MagSafe wallet that doubles as a kickstand for your phone.",
  },
  {
    title: "Mini Electric Air Duster",
    href: "/mini-electric-air-duster",
    image: "/assets/illustrations/gadget.svg",
    excerpt: "Cordless compressed air duster for keyboards and electronics.",
  },
  {
    title: "USB-C Cable Organizer",
    href: "/usb-c-cable-organizer",
    image: "/assets/illustrations/cable.svg",
    excerpt: "Magnetic cable holder that keeps your desk tidy.",
  },
  {
    title: "Portable Phone Tripod",
    href: "/portable-phone-tripod",
    image: "/assets/illustrations/tripod.svg",
    excerpt: "Foldable mini tripod with phone clamp for video and photos.",
  },
  {
    title: "LED Keychain Light",
    href: "/led-keychain-light",
    image: "/assets/illustrations/flashlight.svg",
    excerpt: "Bright rechargeable keychain light for everyday carry.",
  },
  {
    title: "Mini SSD Enclosure",
    href: "/mini-ssd-enclosure",
    image: "/assets/illustrations/ssd.svg",
    excerpt: "Compact MagSafe-compatible enclosure for NVMe SSDs.",
  },
];

export default async function Page() {
  const photos = await photosForRoutes(gadgets.map((item) => item.href));
  return (
    <>
      <Header />
      <article className="min-h-screen bg-black text-white site-pad-top">
        <div className="container mx-auto px-4 pb-10 max-w-5xl">
          <p className="text-xs text-gray-400 mb-6">
            <span className="text-red-500 font-semibold">Disclosure:</span> As an AliExpress affiliate, we may earn a commission from qualifying purchases made through links on this site, at no extra cost to you.
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-3">Mini Gadgets</h1>
          <p className="text-gray-300 mb-10 text-lg max-w-2xl">
            Small tools and accessories that solve everyday annoyances.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {gadgets.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-red-600 transition-colors h-full"
              >
                {photos[item.href] ? (
                  <div className="aspect-square bg-white overflow-hidden">
                    <img
                      src={photos[item.href]}
                      alt={item.title}
                      width={500}
                      height={500}
                      loading="lazy"
                      className="w-full h-full object-contain p-3"
                    />
                  </div>
                ) : (
                  <div className="aspect-square bg-zinc-800 overflow-hidden">
                    <img
                      src={item.image}
                      alt={illustrationAlt(item.image, item.title)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-2 flex flex-col flex-1">
                  <h2 className="font-semibold text-sm mb-1 group-hover:text-red-500 transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-gray-400 line-clamp-2 flex-1">{item.excerpt}</p>
                  <span className="inline-block mt-2 text-red-500 text-xs font-medium">
                    View →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
