import { motion, useReducedMotion } from 'motion/react';
import type { Translations } from '../i18n';

interface MissionProps {
  t: Translations['mission'];
}

export function Mission({ t }: MissionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="mission" className="mx-auto max-w-[1120px] px-6 sm:px-8 py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-[#856534] font-medium">
            {t.kicker}
          </p>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl leading-[1.12] font-medium text-[#1F1B16] text-balance">
            {t.heading}
          </h2>
          <p className="mt-5 text-[0.9375rem] leading-[1.65] text-[#5C5349]">
            {t.aside}
          </p>
        </motion.div>

        <ol className="lg:col-span-7 border-t border-[#1F1B16]/12">
          {t.items.map((item, index) => (
            <motion.li
              key={item}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex items-baseline gap-6 border-b border-[#1F1B16]/10 py-5"
            >
              <span className="text-xs font-medium tabular-nums tracking-[0.12em] text-[#B08D57] shrink-0">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-serif-display text-xl sm:text-[1.375rem] leading-[1.35] text-[#1F1B16]">
                {item}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
