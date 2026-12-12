import type { Language } from './i18n';

export interface Book {
  id: 'unexpected-journey' | 'desert-survival' | 'forest-foragers' | 'bushfire';
  title: string;
  coverSrc: string;
  price: string;
  subtitle: Record<Language, string>;
  awardBadge?: Record<Language, string>;
  blurb: Record<Language, string>;
  links?: {
    paperback: string;
    kindle: string;
  };
  palette: {
    background: string;
    ink: string;
    accent: string;
  };
}

export const BOOK_PRICE = '$8.88';

export const books: Book[] = [
  {
    id: 'unexpected-journey',
    title: 'The Tiny Compass: Unexpected Journey',
    coverSrc: '/assets/aistudio/photo_2026-12-10_18-26-58_7a9aa4c3.jpg',
    price: BOOK_PRICE,
    subtitle: {
      en: 'An Illustrated Chapter Book About Bees for Kids',
      uz: 'Bolalar uchun asalarilar haqida rasmli hikoyalar kitobi',
    },
    blurb: {
      en: 'Far beyond the familiar hum of their hive, two little bees set out on an unexpected flight across sunlit meadows and shifting skies. Along the way, they uncover how even the smallest creatures carry purposeful design and vital care for the world around them.',
      uz: 'Uyalarining tanish shovqinidan olisda ikki kichkina asalari quyoshli oʻtloqlar va oʻzgaruvchan osmon boʻylab kutilmagan parvozga chiqadi. Yoʻl davomida ular hatto eng kichik jonzotlar ham tabiatda muhim vazifa va goʻzal hikmat bilan yaratilganini anglab yetadilar.',
    },
    links: {
      paperback: 'https://www.amazon.com/dp/1922846007',
      kindle: 'https://www.amazon.com/dp/B0B9L8XTPB',
    },
    palette: {
      background: '#B67D3B',
      ink: '#1F1810',
      accent: '#FAF3E3',
    },
  },
  {
    id: 'desert-survival',
    title: 'The Tiny Compass: Desert Survival',
    coverSrc: '/assets/aistudio/photo_2026-12-10_18-26-53_1f1df8bd.jpg',
    price: BOOK_PRICE,
    subtitle: {
      en: 'An Illustrated Chapter Book About Camels for Kids',
      uz: 'Bolalar uchun tuyalar haqida rasmli hikoyalar kitobi',
    },
    awardBadge: {
      en: "Winner — Daybreak Press Book Awards 2023, Best Children's Islamic Chapter Book",
      uz: 'Gʻolib — Daybreak Press Book Awards 2023, eng yaxshi bolalar islomiy kitobi',
    },
    blurb: {
      en: 'Wafi is a tiny camel with big problems. His daily fears outnumber the grains of sand in the desert, but his worst fear is being abandoned by his strong friend Jasim. As they journey through the Sahara, a sandstorm hits their caravan, and suddenly his fears are the least of his problems…',
      uz: 'Vafi — katta muammolari bor kichkina tuyacha. Uning kundalik qoʻrquvlari sahrodagi qum donalaridan ham koʻp, eng kattasi esa kuchli doʻsti Josim uni tashlab ketishi. Ular Sahro boʻylab yoʻlga chiqqanda karvonni qum boʻroni bosadi va endi qoʻrquvlar eng kichik muammo boʻlib qoladi…',
    },
    links: {
      paperback: 'https://www.amazon.com/dp/1922846015',
      kindle: 'https://www.amazon.com/dp/B0C8FCDXSV',
    },
    palette: {
      background: '#C9965B',
      ink: '#24180E',
      accent: '#EFE1C6',
    },
  },
  {
    id: 'forest-foragers',
    title: 'The Tiny Compass: Forest Foragers',
    coverSrc: '/assets/aistudio/photo_2026-12-10_18-26-47_aec3949f.jpg',
    price: BOOK_PRICE,
    subtitle: {
      en: 'An Illustrated Chapter Book About Bears for Kids',
      uz: 'Bolalar uchun ayiqlar haqida rasmli hikoyalar kitobi',
    },
    blurb: {
      en: 'Deep within a quiet woodland, a bear family sets out to gather food and learn the rhythms of the changing seasons. Through gentle trials among towering pines, they discover patience, gratitude, and the quiet wisdom woven into the forest.',
      uz: 'Sokin oʻrmon bagʻrida ayiqlar oilasi ozuqa yigʻish va fasllar almashinuvini anglash uchun yoʻlga chiqadi. Baland qaragʻaylar orasidagi sinovlar orqali ular sabr, shukronalik va oʻrmonga singdirilgan sokin hikmatni kashf etadilar.',
    },
    links: {
      paperback: 'https://www.amazon.com/dp/1922846058',
      kindle: 'https://www.amazon.com/dp/B0D7HR1VQT',
    },
    palette: {
      background: '#3B5242',
      ink: '#F6F2EA',
      accent: '#C9A875',
    },
  },
  {
    id: 'bushfire',
    title: 'The Tiny Compass: Bushfire',
    coverSrc: '/assets/aistudio/photo_2026-12-12_23-46-35_abcbd8e4.jpg',
    price: BOOK_PRICE,
    subtitle: {
      en: 'An Illustrated Chapter Book About Lyrebirds for Kids',
      uz: 'Bolalar uchun liradum qushi haqida rasmli hikoyalar kitobi',
    },
    blurb: {
      en: 'When smoke rises through a quiet eucalyptus forest, a young lyrebird faces sudden danger among the ferns. Through the trial, young readers discover the remarkable gifts woven into woodland life and the quiet strength of calm awareness.',
      uz: 'Sokin evkalipt oʻrmoni uzra tutun koʻtarilganda, yosh liradum qushi kutilmagan xavf qarshisida qoladi. Bu sinov orqali oʻquvchilar oʻrmon hayotidagi ajoyib neʼmatlar va osoyishta hushyorlikdagi kuchni kashf etadilar.',
    },
    palette: {
      background: '#6D7B63',
      ink: '#FAF7F2',
      accent: '#E3B469',
    },
  },
];
