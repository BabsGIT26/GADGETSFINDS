"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const FilterContext = createContext("All");

export function DealFilter({
  categories,
  afterChips,
  children,
}: {
  categories: string[];
  afterChips?: ReactNode;
  children: ReactNode;
}) {
  const [category, setCategory] = useState("All");
  const chips = ["All", ...categories];
  return (
    <FilterContext.Provider value={category}>
      <div className="mb-3 flex flex-wrap gap-2">
        {chips.map((chip) => {
          const on = chip === category;
          return (
            <button
              key={chip}
              type="button"
              onClick={() => setCategory(chip)}
              className={`px-3 py-1.5 rounded-full text-sm font-bold border ${on ? "bg-amber-400 border-amber-400 text-zinc-950" : "border-border text-foreground hover:bg-amber-400/10"}`}
            >
              {chip}
            </button>
          );
        })}
      </div>
      {afterChips}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">{children}</div>
    </FilterContext.Provider>
  );
}

export function DealCard({ category, id, children }: { category: string; id?: string; children: ReactNode }) {
  const selected = useContext(FilterContext);
  if (selected !== "All" && selected !== category) return null;
  return <div id={id} className="site-scroll bg-card border border-border rounded-xl overflow-hidden flex flex-col">{children}</div>;
}
