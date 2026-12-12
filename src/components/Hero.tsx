import { motion, useReducedMotion } from 'motion/react';
import type { Book } from '../books';
import type { Translations } from '../i18n';
import { BookCover } from './BookCover';

interface HeroProps {
  books: Book[];
  t: Translations;
}

const FAN_LAYOUT = [
  'z-10 -mr-4 sm:-mr-5 mb-2 -rotate-6 origin-bottom-right',
  'z-20 -mr-4 sm:-mr-5 mb-6 -rotate-2 origin-bottom',
  'z-30 -mr-4 sm:-mr-5 mb-5 rotate-2 origin-bottom',
  'z-20 mb-1 rotate-6 origin-bottom-left',
] as const;

export function Hero({ books, t }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();

  const coverMotion = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="mx-auto max-w-[1120px] px-6 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
        <div className="lg:col-span-5 text-center lg:text-left">
          <p className="text-xs tracking-[0.2em] uppercase text-[#856534] font-medium">
            {t.hero.seriesLabel}
          </p>
          <h1 className="mt-4 font-serif-display text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.04] font-medium tracking-[-0.015em] text-[#1F1B16] text-balance">
            {t.hero.headline}
          </h1>
          <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-[1.0625rem] leading-[1.65] text-[#5C5349]">
            {t.hero.subtitle}
          </p>
          <div className="mt-8">
            <a
              href="#books"
              className="inline-flex items-center gap-2.5 border border-[#1F1B16] bg-[#1F1B16] px-6 py-3 text-xs tracking-[0.14em] uppercase text-[#FAF7F2] transition-colors duration-200 hover:bg-[#342D25] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D57]"
            >
              <span>{t.hero.cta}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div
          aria-label={t.hero.coversGroupLabel}
          className="lg:col-span-7 flex items-end justify-center pt-4 lg:pt-0"
        >
          <div className="relative flex items-end justify-center w-full max-w-[560px] h-[250px] sm:h-[320px]">
            {books.map((book, index) => (
              <motion.a
                key={book.id}
                href={`#book-${book.id}`}
                {...coverMotion(0.06 + index * 0.06)}
                className={`group relative w-[27%] max-w-[148px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-3 hover:z-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D57] ${
                  FAN_LAYOUT[index] ?? 'z-10'
                }`}
              >
                <BookCover
                  book={book}
                  alt={`${t.hero.coverAltPrefix} ${book.title}`}
                  seriesLabel={t.booksSection.seriesTag}
                  className="shadow-[0_18px_38px_-14px_rgba(31,27,22,0.32)]"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
