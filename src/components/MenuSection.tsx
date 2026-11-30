import { Section } from "@/data/menu";
import MenuCard from "./MenuCard";

export default function MenuSection({ section }: { section: Section }) {
  return (
    <section id={section.id} className="scroll-mt-14 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{section.title}</h2>
            <p className="mt-1.5 text-sm text-ink-soft">{section.subtitle}</p>
          </div>
          <span className="shrink-0 text-xs tabular-nums text-ink-soft">
            {section.items.length.toLocaleString("fa-IR")} آیتم
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {section.items.map((item, i) => (
            <MenuCard key={item.id} item={item} priority={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
