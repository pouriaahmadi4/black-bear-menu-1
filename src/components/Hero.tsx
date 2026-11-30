import { brand } from "@/data/menu";

export default function Hero() {
  return (
    <header className="bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:pb-24 sm:pt-12">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold tracking-[0.3em]" dir="ltr">
            BLACK BEAR
          </span>
          <span className="text-xs text-cream/50">{brand.nameFa}</span>
        </div>

        <div className="mt-16 max-w-2xl sm:mt-24">
          <p className="text-[11px] tracking-[0.25em] text-cream/40">
            منوی ۱۴۰۵
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.3] sm:text-6xl sm:leading-[1.2]">
            {brand.tagline}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-8 text-cream/65 sm:text-lg">
            نه یک برگر معمولی. هر آیتم یک سفر است — از آمستردام تا تهران، با
            گوشت تازهٔ روز و سس‌های دست‌ساز.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#burgers"
              className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              دیدن منو
            </a>
            <a
              href={`tel:${brand.phone}`}
              className="rounded-full px-6 py-3 text-sm font-medium text-cream ring-1 ring-cream/25 transition-colors hover:bg-cream/10"
            >
              تماس با ما
            </a>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-6 border-t border-cream/15 pt-8 sm:grid-cols-3">
          <div>
            <dt className="text-[11px] tracking-wider text-cream/40">
              ساعت کاری
            </dt>
            {brand.hours.map((h) => (
              <dd key={h.d} className="mt-1 text-sm text-cream/80">
                {h.d} — {h.h}
              </dd>
            ))}
          </div>
          <div>
            <dt className="text-[11px] tracking-wider text-cream/40">آدرس</dt>
            <dd className="mt-1 text-sm leading-7 text-cream/80">
              {brand.address}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-wider text-cream/40">تماس</dt>
            <dd className="mt-1 text-sm text-cream/80" dir="ltr">
              {brand.phoneFa}
            </dd>
            <dd className="mt-1 text-sm text-cream/80" dir="ltr">
              @{brand.instagram}
            </dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
