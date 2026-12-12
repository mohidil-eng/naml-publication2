import { Award, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { Book } from '../books';
import type { Language, Translations } from '../i18n';
import { BookCover } from './BookCover';

interface BookCardProps {
  book: Book;
  language: Language;
  labels: Translations['booksSection'];
  index: number;
}

export function BookCard({ book, language, labels, index }: BookCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const awardText = book.awardBadge?.[language];

  return (
    <motion.article
      id={`book-${book.id}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col h-full"
    >
      <div className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
        <BookCover
          book={book}
          alt={`${book.title} — ${labels.coverAltSuffix}`}
          seriesLabel={labels.seriesTag}
        />
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        {awardText && (
          <div className="mb-3 flex items-start gap-2 border-b border-[#B08D57]/30 pb-3 text-xs leading-[1.5] text-[#856534]">
            <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08D57]" strokeWidth={1.5} aria-hidden="true" />
            <span>{awardText}</span>
          </div>
        )}

        <h3 className="font-serif-display text-[1.65rem] leading-[1.15] font-semibold tracking-tight text-[#1F1B16]">
          {book.title}
        </h3>

        <p className="mt-2 text-[0.8125rem] leading-[1.5] text-[#856534] font-medium">
          {book.subtitle[language]}
        </p>

        <p className="mt-4 text-[0.9375rem] leading-[1.65] text-[#5C5349]">
          {book.blurb[language]}
        </p>

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between border-t border-[#1F1B16]/10 pt-4 pb-4">
            <span className="text-base font-medium tabular-nums text-[#1F1B16]">
              {book.price}
            </span>
            <span className="text-[0.6875rem] tracking-[0.16em] uppercase text-[#5C5349]">
              {labels.ageTag}
            </span>
          </div>

          {book.links ? (
            <div className="grid grid-cols-2 gap-2">
              <a
                href={book.links.paperback}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1 bg-[#1F1B16] px-2.5 py-2.5 text-[11px] font-medium tracking-[0.06em] uppercase text-[#FAF7F2] whitespace-nowrap transition-colors duration-200 hover:bg-[#342D25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D57]"
              >
                <span>{labels.paperbackButton}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={book.links.kindle}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1 border border-[#1F1B16]/25 bg-transparent px-2.5 py-2.5 text-[11px] font-medium tracking-[0.06em] uppercase text-[#1F1B16] whitespace-nowrap transition-colors duration-200 hover:border-[#B08D57] hover:bg-[#F2ECE1]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D57]"
              >
                <span>{labels.kindleButton}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-65" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="flex min-h-[44px] items-center justify-center border border-[#1F1B16]/15 px-3 py-2.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#5C5349]">
              {labels.comingSoon}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
