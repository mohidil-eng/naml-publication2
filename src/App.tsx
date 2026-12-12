import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { books } from './books';
import { BookCard } from './components/BookCard';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Mission } from './components/Mission';
import { translations, type Language } from './i18n';

const STORAGE_KEY = 'naml_language';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'uz') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [language]);

  const t = translations[language];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1F1B16]">
      <Header language={language} onLanguageChange={setLanguage} t={t} />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={language}
          initial={shouldReduceMotion ? false : { opacity: 0.25 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0.25 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col"
        >
          <main className="flex-1">
            <Hero books={books} t={t} />

            <section
              id="books"
              className="border-t border-[#1F1B16]/10 py-20 sm:py-24"
            >
              <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
                <div className="mb-12 sm:mb-14">
                  <p className="text-xs tracking-[0.2em] uppercase text-[#856534] font-medium">
                    {t.booksSection.kicker}
                  </p>
                  <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl leading-[1.12] font-medium text-[#1F1B16]">
                    {t.booksSection.heading}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-7">
                  {books.map((book, index) => (
                    <BookCard
                      key={book.id}
                      book={book}
                      language={language}
                      labels={t.booksSection}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            </section>

            <Features t={t.features} />

            <Mission t={t.mission} />
          </main>

          <Footer t={t.footer} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
