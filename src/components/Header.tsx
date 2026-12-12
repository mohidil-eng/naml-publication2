import type { Language, Translations } from '../i18n';
import { LanguageSwitch } from './LanguageSwitch';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
}

export function Header({ language, onLanguageChange, t }: HeaderProps) {
  return (
    <header id="top" className="border-b border-[#1F1B16]/10 bg-[#FAF7F2]">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-y-2 py-4 sm:py-5 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8">
          <a
            href="#top"
            className="font-serif-display text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-[#1F1B16] whitespace-nowrap shrink-0 justify-self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D57]"
          >
            {t.brandName}
          </a>

          <div className="md:order-3 md:justify-self-end">
            <LanguageSwitch
              language={language}
              onChange={onLanguageChange}
              labels={t.languageSwitch}
            />
          </div>

          <nav
            aria-label={t.nav.ariaLabel}
            className="w-full md:w-auto md:order-2 md:justify-self-center flex items-center justify-start md:justify-center gap-3 sm:gap-5 border-t border-[#1F1B16]/8 pt-2.5 md:border-t-0 md:pt-0 text-sm text-[#5C5349]"
          >
            <a
              href="#books"
              className="py-1.5 whitespace-nowrap shrink-0 hover:text-[#1F1B16] underline-offset-4 hover:underline decoration-[#B08D57] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D57]"
            >
              {t.nav.books}
            </a>
            <span aria-hidden="true" className="text-[#1F1B16]/25 select-none">
              ·
            </span>
            <a
              href="#mission"
              className="py-1.5 whitespace-nowrap shrink-0 hover:text-[#1F1B16] underline-offset-4 hover:underline decoration-[#B08D57] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D57]"
            >
              {t.nav.mission}
            </a>
            <span aria-hidden="true" className="text-[#1F1B16]/25 select-none">
              ·
            </span>
            <a
              href="#about"
              className="py-1.5 whitespace-nowrap shrink-0 hover:text-[#1F1B16] underline-offset-4 hover:underline decoration-[#B08D57] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D57]"
            >
              {t.nav.about}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
