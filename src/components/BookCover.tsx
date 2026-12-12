import { useState } from 'react';
import type { Book } from '../books';

interface BookCoverProps {
  book: Book;
  alt: string;
  seriesLabel: string;
  className?: string;
}

function CoverMotif({ id, stroke }: { id: Book['id']; stroke: string }) {
  if (id === 'desert-survival') {
    return (
      <svg
        viewBox="0 0 120 80"
        fill="none"
        aria-hidden="true"
        className="w-24 h-16 mx-auto opacity-90"
      >
        <path
          d="M8 62C28 50 48 54 64 46C82 37 96 48 112 58"
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M18 68C42 60 72 64 102 68"
          stroke={stroke}
          strokeWidth="1"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <circle cx="88" cy="22" r="9" stroke={stroke} strokeWidth="1.25" />
        <path
          d="M44 50V40C44 35 49 32 52 35C55 38 56 32 60 32C64 32 65 39 67 42L72 34C73 32 76 32 77 34L75 43V50"
          stroke={stroke}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === 'forest-foragers') {
    return (
      <svg
        viewBox="0 0 120 80"
        fill="none"
        aria-hidden="true"
        className="w-24 h-16 mx-auto opacity-90"
      >
        <path
          d="M28 62L38 22L48 62M56 62L68 16L80 62M74 62L84 30L94 62"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 64H106"
          stroke={stroke}
          strokeWidth="1.1"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === 'bushfire') {
    return (
      <svg
        viewBox="0 0 120 80"
        fill="none"
        aria-hidden="true"
        className="w-24 h-16 mx-auto opacity-90"
      >
        <path
          d="M60 62V32M60 32C46 28 38 18 42 12C45 18 52 24 60 32ZM60 32C74 28 82 18 78 12C75 18 68 24 60 32Z"
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 64H100"
          stroke={stroke}
          strokeWidth="1.1"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      aria-hidden="true"
      className="w-24 h-16 mx-auto opacity-90"
    >
      <path
        d="M18 52C34 40 46 34 60 40C74 46 88 30 102 24"
        stroke={stroke}
        strokeWidth="1.15"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />
      <ellipse cx="64" cy="36" rx="9" ry="6" stroke={stroke} strokeWidth="1.3" />
      <path d="M58 31C55 24 62 22 64 29M66 30C68 23 75 25 71 31" stroke={stroke} strokeWidth="1.2" />
      <ellipse cx="42" cy="48" rx="6.5" ry="4.5" stroke={stroke} strokeWidth="1.2" />
    </svg>
  );
}

export function BookCover({ book, alt, seriesLabel, className = '' }: BookCoverProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const shortTitle = book.title.replace('The Tiny Compass: ', '');

  return (
    <div
      className={`relative aspect-[2/3] w-full overflow-hidden rounded-[2px] border border-[#1F1B16]/12 shadow-[0_14px_34px_-12px_rgba(31,27,22,0.22)] ${className}`}
      style={{ backgroundColor: book.palette.background }}
    >
      {!imageFailed ? (
        <img
          src={book.coverSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setImageFailed(true)}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth === 0) {
              setImageFailed(true);
            }
          }}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col justify-between p-5 sm:p-6 text-center select-none"
          style={{
            backgroundColor: book.palette.background,
            color: book.palette.ink,
          }}
        >
          <div className="border-b border-current/20 pb-3">
            <p className="text-[10px] tracking-[0.22em] uppercase opacity-80">
              {seriesLabel}
            </p>
          </div>

          <div className="my-auto py-3">
            <CoverMotif id={book.id} stroke={book.palette.ink} />
            <h3 className="mt-4 font-serif-display text-2xl sm:text-[1.65rem] leading-[1.1] font-semibold tracking-tight text-balance">
              {shortTitle}
            </h3>
          </div>

          <div className="border-t border-current/20 pt-2.5 flex items-center justify-center gap-2">
            <span
              className="inline-block h-1.5 w-1.5 rotate-45 border border-current opacity-70"
              aria-hidden="true"
            />
            <span className="text-[9px] tracking-[0.2em] uppercase opacity-75">
              Naml Publications
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
