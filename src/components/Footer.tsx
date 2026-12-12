import type { Translations } from '../i18n';

interface FooterProps {
  t: Translations['footer'];
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-[#1F1B16]/10 bg-[#FAF7F2]">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs tracking-[0.04em] text-[#5C5349]">
        <p>{t.copyright}</p>
        <p>{t.priceNote}</p>
      </div>
    </footer>
  );
}
