import Image from "next/image";
import { MenuItem, tagMeta } from "@/data/menu";

type Props = {
  item: MenuItem;
  priority?: boolean;
};

export default function MenuCard({ item, priority = false }: Props) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-shadow duration-200 hover:shadow-[0_8px_30px_rgba(20,16,14,0.08)]">
      <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
        {item.image ? (
          <Image
            src={item.image}
            alt={`برگر ${item.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-ink-soft">
            تصویر به‌زودی
          </div>
        )}

        {item.tags.includes("signature") && (
          <span className="absolute top-3 right-3 rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-cream">
            امضای بر
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-lg font-bold leading-tight">{item.name}</h3>
          <span className="shrink-0 text-xs text-ink-soft" dir="ltr">
            {item.flag} {item.latin}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-6 text-ink-soft">
          {item.desc}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
          <div className="flex flex-wrap gap-1.5">
            {item.tags
              .filter((t) => t !== "signature")
              .map((t) => (
                <span
                  key={t}
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${tagMeta[t].className}`}
                >
                  {tagMeta[t].label}
                </span>
              ))}
          </div>

          {item.price ? (
            <span className="shrink-0 text-sm font-bold tabular-nums">
              {item.price.toLocaleString("fa-IR")}
              <span className="mr-1 text-xs font-normal text-ink-soft">
                تومان
              </span>
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
