import { motion, useScroll, useTransform, useSpring, useInView } from 'motion/react';
import { useRef } from 'react';
import React from 'react';
import { WaveUnderline } from './ui/WaveUnderline';

// ── CARDS DATA ─────────────────────────────────────────────────────────────────

const cards = [
  {
    number: 'France',
    label: 'Couverture nationale',
    description: 'Des bornes installées partout en France pour particuliers et professionnels',
    bg: '#1A5C2A',
    textColor: '#fff',
    accent: 'rgba(255,255,255,0.15)',
    iconBg: 'rgba(255,255,255,0.20)',
    iconPath: (
      <path d="M13 2v6h3l-4 8v-6H9l4-8Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinejoin="round" />
    ),
  },
  {
    number: '40+',
    label: 'Clients professionnels',
    description: 'Entreprises, copropriétés et collectivités accompagnés partout en France',
    bg: '#F97316',
    textColor: '#fff',
    accent: 'rgba(255,255,255,0.12)',
    iconBg: 'rgba(255,255,255,0.22)',
    iconPath: (
      <path d="M6 7V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v1M3 7h18v13H3V7Zm6 0V5m6 2V5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    number: '98%',
    label: 'Garantie de disponibilité',
    description: 'Fiabilité de pointe avec surveillance à distance 24h/24 et 7j/7',
    bg: '#111714',
    textColor: '#fff',
    accent: 'rgba(26,92,42,0.4)',
    iconBg: 'rgba(26,92,42,0.5)',
    iconPath: (
      <path d="M12 2L4 6v6c0 4.4 3.4 8.5 8 9.5 4.6-1 8-5.1 8-9.5V6L12 2Zm-1.5 11.5-2.5-2.5 1.4-1.4 1.1 1.1 3.1-3.1 1.4 1.4-4.5 4.5Z" fill="rgba(74,222,128,0.9)" />
    ),
  },
  {
    number: '15K+',
    label: 'Tonnes de CO₂ économisées',
    description: 'Impact environnemental annuel — pour un avenir plus propre, chaque jour',
    bg: '#E8F5EC',
    textColor: '#111714',
    accent: 'rgba(26,92,42,0.08)',
    iconBg: 'rgba(26,92,42,0.12)',
    iconPath: (
      <path d="M17 8C8 10 5.9 16.2 6 21 8.8 19 11 17 12 14c1.5 2 2 4 2 6 3-2 5-5.5 5-9.5 0-1-.2-1.8-.5-2.5H17Z" fill="#1A5C2A" />
    ),
  },
];

// ── CARD ICON ──────────────────────────────────────────────────────────────────

const CardIcon = ({ card }: { card: typeof cards[0] }) => (
  <div
    className="absolute top-4 right-4 md:top-5 md:right-5 w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center shadow-md"
    style={{ backgroundColor: card.iconBg }}
  >
    <svg className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" viewBox="0 0 24 24" fill="none">
      {card.iconPath}
    </svg>
  </div>
);

// ── CONSTANTS ──────────────────────────────────────────────────────────────────

const CARD_HEIGHT = 280;
const STACK_OFFSET = 16;
const SECTION_BG = '#F0EDE6';

// ── STICKY CARD ────────────────────────────────────────────────────────────────

function StickyCard({ card, index, total, scrollYProgress }: {
  card: typeof cards[0];
  index: number;
  total: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const seg = 1 / total;
  const start = index * seg;
  const end = start + seg;
  const stackOffset = index * STACK_OFFSET;

  const y = useTransform(
    scrollYProgress,
    [Math.max(0, start - seg * 0.25), start, Math.min(1, end - 0.04), end],
    [CARD_HEIGHT * 2, stackOffset, stackOffset, stackOffset - 12],
  );

  const scale = useTransform(
    scrollYProgress,
    [start, end],
    [1, index === total - 1 ? 1 : 0.975],
  );

  const smoothY = useSpring(y, { stiffness: 120, damping: 22, mass: 0.8 });

  return (
    <motion.div
      style={{
        y: smoothY,
        scale,
        backgroundColor: card.bg,
        color: card.textColor,
        zIndex: 10 + index,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: CARD_HEIGHT,
      }}
      className="rounded-[24px] md:rounded-[28px] p-5 md:p-7 shadow-2xl shadow-black/10 overflow-hidden"
    >
      <div
        className="absolute -top-8 -right-8 w-40 h-40 md:w-48 md:h-48 rounded-full blur-2xl"
        style={{ backgroundColor: card.accent }}
      />
      <CardIcon card={card} />
      <div className="relative z-10">
        <div
          className="text-[3rem] md:text-[4.5rem] font-black tracking-[-0.04em] leading-none mb-1 md:mb-2"
          style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
        >
          {card.number}
        </div>
        <h3
          className="text-base md:text-lg font-black mb-1 md:mb-2 leading-tight"
          style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
        >
          {card.label}
        </h3>
        <p className="text-xs md:text-sm font-light leading-relaxed max-w-xs" style={{ opacity: 0.75 }}>
          {card.description}
        </p>
      </div>
    </motion.div>
  );
}

// ── MAIN SECTION ───────────────────────────────────────────────────────────────

export function SolutionsShowcase() {
  const scrollContainer = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: scrollContainer,
    offset: ['start start', 'end end'],
  });

  const textRef = useRef<HTMLDivElement>(null);
  const isTextInView = useInView(textRef, { once: true, margin: '-12%' });

  return (
    <section id="solutions" style={{ backgroundColor: SECTION_BG }}>
      <div
        ref={scrollContainer}
        style={{ height: `${100 + cards.length * 70}vh` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="h-full max-w-7xl mx-auto px-4 md:px-10 w-full flex items-center">
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-20 items-center">

              {/* ── Left: text ── */}
              <motion.div
                ref={textRef}
                initial={{ opacity: 0, x: -32 }}
                animate={isTextInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isTextInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 mb-4 lg:mb-6"
                >
                  <span className="h-px w-8 bg-[#1A5C2A]" />
                  <span className="text-[10px] font-bold text-[#1A5C2A] uppercase tracking-[0.2em]">
                    En chiffres
                  </span>
                </motion.div>

                <h2
                  className="text-[clamp(1.6rem,5vw,4rem)] font-black text-[#111714] tracking-tight leading-[1.1] mb-4 lg:mb-7"
                  style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
                >
                  Quelques chiffres
                  <br />
                  derrière l'{' '}
                  <WaveUnderline color="#1A5C2A" strokeWidth={8} bottomOffset={-14} waveHeight={26}>
                    <em style={{ fontStyle: 'italic' }}>infrastructure</em>
                  </WaveUnderline>
                  <br />
                  que nous livrons
                </h2>

                <p className="hidden md:block text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-sm mb-10">
                  Ces chiffres sont plus que des jalons. Ils représentent la force
                  de notre technologie, la constance de notre travail et l'impact
                  concret que nous créons pour vous.
                </p>

                
              </motion.div>

              {/* ── Right: stacked cards ── */}
              <div
  className="relative mx-auto w-full max-w-[340px] md:max-w-[400px]"
  style={{
    height: CARD_HEIGHT + (cards.length - 1) * STACK_OFFSET,
    // ❌ removed: overflow: 'hidden'
    // ❌ removed: backgroundColor: SECTION_BG
  }}
>
  {cards.map((card, i) => (
    <StickyCard
      key={i}
      card={card}
      index={i}
      total={cards.length}
      scrollYProgress={scrollYProgress}
    />
  ))}
</div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}