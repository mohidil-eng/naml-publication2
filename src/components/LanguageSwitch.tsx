import type { Language, Translations } from '../i18n';

interface LanguageSwitchProps {
  language: Language;
  onChange: (lang: Language) => void;
  labels: Translations['languageSwitch'];
}

export function LanguageSwitch({ language, onChange, labels }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label={labels.ariaLabel}
      className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase whitespace-nowrap shrink-0"
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`min-h-[40px] px-1.5 inline-flex items-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D57] cursor-pointer ${
          language === 'en'
            ? 'text-[#1F1B16] font-semibold underline decoration-[#B08D57] decoration-[1.5px] underline-offset-4'
            : 'text-[#5C5349] hover:text-[#1F1B16]'
        }`}
      >
        {labels.enLabel}
      </button>
      <span aria-hidden="true" className="text-[#1F1B16]/25 select-none">
        |
      </span>
      <button
        type="button"
        onClick={() => onChange('uz')}
        aria-pressed={language === 'uz'}
        className={`min-h-[40px] px-1.5 inline-flex items-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D57] cursor-pointer ${
          language === 'uz'
            ? 'text-[#1F1B16] font-semibold underline decoration-[#B08D57] decoration-[1.5px] underline-offset-4'
            : 'text-[#5C5349] hover:text-[#1F1B16]'
        }`}
      >
        {labels.uzLabel}
      </button>
    </div>
  );
}
