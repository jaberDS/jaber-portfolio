"use client";

import { useState } from "react";

export default function MobileNav({
  nav,
  cv,
}: {
  nav: string[];
  cv: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Menu"
        aria-expanded={open}
        className="text-white md:hidden"
      >
        {open ? "×" : "☰"}
      </button>

      {open && (
        <ul className="absolute left-0 right-0 top-16 space-y-1 border-t border-white/5 bg-[#060b17] px-6 py-4 md:hidden">
          {[...nav, "cv"].map((item) => (
            <li key={item}>
              <a
                href={item === "cv" ? cv : `#${item}`}
                onClick={() => setOpen(false)}
                className="block py-2 capitalize text-slate-300"
              >
                {item === "cv" ? "Download CV" : item}
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
