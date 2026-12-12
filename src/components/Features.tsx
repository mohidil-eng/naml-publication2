import { Compass, Feather, Heart } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { Translations } from '../i18n';

interface FeaturesProps {
  t: Translations['features'];
}

function FeatureIcon({ id }: { id: 'illustrations' | 'facts' | 'lessons' }) {
  const iconClass = 'h-6 w-6 text-[#B08D57]';
  switch (id) {
    case 'illustrations':
      return <Feather className={iconClass} strokeWidth={1.25} aria-hidden="true" />;
    case 'facts':
      return <Compass className={iconClass} strokeWidth={1.25} aria-hidden="true" />;
    case 'lessons':
      return <Heart className={iconClass} strokeWidth={1.25} aria-hidden="true" />;
  }
}

export function Features({ t }: FeaturesProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-y border-[#1F1B16]/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-[#856534] font-medium">
            {t.kicker}
          </p>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl leading-[1.12] font-medium text-[#1F1B16] text-balance">
            {t.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#5C5349]">
            {t.intro}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {t.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-t border-[#1F1B16]/10 pt-6"
            >
              <FeatureIcon id={item.id} />
              <h3 className="mt-5 font-serif-display text-2xl font-medium text-[#1F1B16]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[0.9375rem] leading-[1.65] text-[#5C5349]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
