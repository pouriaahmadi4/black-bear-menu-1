"use client";

import { useEffect, useState } from "react";
import { menu } from "@/data/menu";

export default function MenuNav() {
  const [active, setActive] = useState<string>(menu[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    menu.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-40 border-b border-line bg-cream/85 backdrop-blur-md">
      <div className="no-scrollbar mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
        {menu.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`shrink-0 border-b-2 px-4 py-3.5 text-sm transition-colors ${
              active === s.id
                ? "border-brand font-bold text-ink"
                : "border-transparent text-ink-soft hover:text-ink"
            }`}
          >
            {s.title}
          </a>
        ))}
      </div>
    </nav>
  );
}
