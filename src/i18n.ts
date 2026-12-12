export type Language = 'en' | 'uz';

export interface Translations {
  brandName: string;
  nav: {
    books: string;
    mission: string;
    about: string;
    ariaLabel: string;
  };
  languageSwitch: {
    ariaLabel: string;
    enLabel: string;
    uzLabel: string;
  };
  hero: {
    seriesLabel: string;
    headline: string;
    subtitle: string;
    cta: string;
    coversGroupLabel: string;
    coverAltPrefix: string;
  };
  booksSection: {
    kicker: string;
    heading: string;
    ageTag: string;
    paperbackButton: string;
    kindleButton: string;
    comingSoon: string;
    coverAltSuffix: string;
    seriesTag: string;
  };
  features: {
    kicker: string;
    heading: string;
    intro: string;
    items: {
      id: 'illustrations' | 'facts' | 'lessons';
      title: string;
      description: string;
    }[];
  };
  mission: {
    kicker: string;
    heading: string;
    aside: string;
    items: string[];
  };
  footer: {
    copyright: string;
    priceNote: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    brandName: 'Naml Publications',
    nav: {
      books: 'Books',
      mission: 'Mission',
      about: 'About',
      ariaLabel: 'Primary navigation',
    },
    languageSwitch: {
      ariaLabel: 'Select language',
      enLabel: 'EN',
      uzLabel: 'UZ',
    },
    hero: {
      seriesLabel: 'The Tiny Compass Series',
      headline: 'Small hearts. Big adventures.',
      subtitle:
        "Pointing small hearts and minds towards the beauty, purpose, and intelligent design found in all of Allah's creation.",
      cta: 'Explore the books',
      coversGroupLabel: 'Featured book covers from The Tiny Compass series',
      coverAltPrefix: 'Book cover for',
    },
    booksSection: {
      kicker: 'The Collection',
      heading: 'The Tiny Compass',
      ageTag: 'Ages 7–12',
      paperbackButton: 'Paperback',
      kindleButton: 'Kindle',
      comingSoon: 'Coming soon',
      coverAltSuffix: 'book cover',
      seriesTag: 'The Tiny Compass',
    },
    features: {
      kicker: 'Why Tiny Compass',
      heading: 'Crafted for curious readers',
      intro:
        'Each illustrated chapter book blends vivid storytelling, real natural science, and gentle Islamic reflection for Muslim parents, teachers, and young readers.',
      items: [
        {
          id: 'illustrations',
          title: 'Rich illustrations',
          description:
            'Black-and-white chapter illustrations bring every animal habitat and quiet moment to life on the page.',
        },
        {
          id: 'facts',
          title: 'Fun animal facts',
          description:
            'Engaging natural history woven alongside the narrative so young minds marvel at how creatures thrive.',
        },
        {
          id: 'lessons',
          title: 'Moral lessons for the heart',
          description:
            'Thoughtful themes of courage, gratitude, and trust in the Creator tailored for children aged 7–12.',
        },
      ],
    },
    mission: {
      kicker: 'Our Mission',
      heading: 'Every story is a compass pointing inward and upward.',
      aside: 'Independent Islamic publishing dedicated to thoughtful stories for growing minds.',
      items: [
        'Inspire children to make a difference',
        'Empower them to discover their potential',
        'Advocate for our environment, animals and people in need',
        'Showcase exemplary solutions',
        'Connect scientific knowledge with real life',
        'Encourage children to reflect upon creation',
        'Plant a seed of love for The Creator in little hearts',
      ],
    },
    footer: {
      copyright: '© Naml Publications',
      priceNote: 'Final price may vary on Amazon.',
    },
  },
  uz: {
    brandName: 'Naml Publications',
    nav: {
      books: 'Kitoblar',
      mission: 'Missiya',
      about: 'Biz haqimizda',
      ariaLabel: 'Asosiy navigatsiya',
    },
    languageSwitch: {
      ariaLabel: 'Tilni tanlang',
      enLabel: 'EN',
      uzLabel: 'UZ',
    },
    hero: {
      seriesLabel: 'The Tiny Compass turkumi',
      headline: 'Kichik qalblar. Katta sarguzashtlar.',
      subtitle:
        'Kichik qalb va onglarni Allohning barcha yaratilishidagi goʻzallik, maqsad va hikmatli dizayn sari yoʻnaltiruvchi turkum.',
      cta: 'Kitoblar bilan tanishish',
      coversGroupLabel: 'The Tiny Compass turkumidagi kitob muqovalari',
      coverAltPrefix: 'Kitob muqovasi:',
    },
    booksSection: {
      kicker: 'Kitoblar toʻplami',
      heading: 'The Tiny Compass',
      ageTag: '7–12 yosh',
      paperbackButton: 'Qogʻoz kitob',
      kindleButton: 'Kindle',
      comingSoon: 'Tez kunda',
      coverAltSuffix: 'kitob muqovasi',
      seriesTag: 'The Tiny Compass',
    },
    features: {
      kicker: 'Nima uchun Tiny Compass',
      heading: 'Qiziquvchan oʻquvchilar uchun yaratilgan',
      intro:
        'Har bir rasmli qissa ota-onalar, ustozlar va 7–12 yoshli bolalar uchun hayotiy hikoya, tabiiy fanlar va islomiy tafakkurni uygʻunlashtiradi.',
      items: [
        {
          id: 'illustrations',
          title: 'Boy rasmlar',
          description:
            'Oq-qora nafis illyustratsiyalar har bir hayvon olami va taʼsirli sahnani sahifada jonlantiradi.',
        },
        {
          id: 'facts',
          title: 'Hayvonlar haqida qiziqarli faktlar',
          description:
            'Hikoya bilan uygʻunlashgan tabiiy bilimlar bolalarda jonzotlar hayotiga nisbatan hayrat uygʻotadi.',
        },
        {
          id: 'lessons',
          title: 'Qalb uchun axloqiy saboqlar',
          description:
            '7–12 yoshli oʻquvchilar uchun jasorat, shukronalik va Yaratguvchiga ishonch ruhidagi tarbiyaviy gʻoyalar.',
        },
      ],
    },
    mission: {
      kicker: 'Bizning missiyamiz',
      heading: 'Har bir hikoya qalb va tafakkurni ezgulikka yoʻllovchi kompasdir.',
      aside: 'Oʻsib kelayotgan avlod uchun mazmunli islomiy bolalar adabiyoti nashriyoti.',
      items: [
        'Bolalarni ijobiy oʻzgarish yasashga ilhomlantirish',
        'Ularga oʻz salohiyatini kashf etishda kuch-gʻayrat berish',
        'Atrof-muhit, hayvonlar va muhtoj insonlarni himoya qilishga daʼvat etish',
        'Ibratli va ezgu yechimlarni namuna sifatida koʻrsatish',
        'Ilmiy bilimlarni real hayot bilan bogʻlash',
        'Bolalarni borliq va yaratilish haqida tafakkur qilishga undash',
        'Kichik qalblarda Yaratguvchiga boʻlgan muhabbat urugʻini ekish',
      ],
    },
    footer: {
      copyright: '© Naml Publications',
      priceNote: 'Yakuniy narx Amazonda farq qilishi mumkin.',
    },
  },
};
