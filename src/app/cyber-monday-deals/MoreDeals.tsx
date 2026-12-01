"use client";

export function MoreDeals() {
  return (
    <a
      href="https://link.amazon/B080y0dqv"
      rel="nofollow sponsored noopener noreferrer"
      className="mt-8 block overflow-hidden rounded-2xl bg-zinc-800 text-white"
    >
      <div className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-300">More holiday listings</p>
          <p className="mt-2 text-2xl font-bold leading-tight">Browse a wider gift list</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-300">
            A larger catalog of tech and home listings, if you want more options than the curated set above. Check
            each live price; a markdown appears only when the listing itself shows one.
          </p>
        </div>
        <span className="inline-flex w-fit rounded-full bg-amber-400 px-4 py-1.5 text-sm font-extrabold text-zinc-950">
          See more listings
        </span>
      </div>
    </a>
  );
}
