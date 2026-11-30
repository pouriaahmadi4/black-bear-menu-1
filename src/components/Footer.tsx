import { brand } from "@/data/menu";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold tracking-[0.25em]" dir="ltr">
            BLACK BEAR
          </p>
          <p className="mt-2 text-xs text-ink-soft">{brand.taglineLatin}</p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a
            href={brand.mapUrl}
            target="_blank"
            rel="noopener"
            className="text-ink-soft hover:text-ink"
          >
            مسیریابی
          </a>
          <a
            href={`https://wa.me/${brand.whatsapp}`}
            target="_blank"
            rel="noopener"
            className="text-ink-soft hover:text-ink"
          >
            واتساپ
          </a>
          <a
            href={`https://instagram.com/${brand.instagram}`}
            target="_blank"
            rel="noopener"
            className="text-ink-soft hover:text-ink"
          >
            اینستاگرام
          </a>
          <a
            href={`tel:${brand.phone}`}
            className="text-ink-soft hover:text-ink"
          >
            تماس
          </a>
        </div>
      </div>

      <div className="border-t border-line py-5 text-center text-[11px] text-ink-soft">
        © ۱۴۰۵ {brand.nameFa} — تمام حقوق محفوظ است.
      </div>
    </footer>
  );
}
