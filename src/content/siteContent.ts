import heroLivingRoomImage from '../../photos/fc2f39746251066d9a08dcbef39d81c2.jpg';
import heroBedroomImage from '../../photos/ae3d2a75-9f23-43da-9858-71c9b3d392f8.jpg';
import heroPartitionImage from '../../photos/016984b03e13911ebf2bd5d4c76a9fda.jpg';
import portfolioLoungeImage from '../../photos/2995d3c83c4b394ca18ecc4a59f6c440.jpg';

export type NavLink = {
  label: string;
  href: `#${string}`;
};

export type HeroSlide = {
  label: string;
  title: string;
  description: string;
  imageUrl: string;
  imagePosition: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  accent: string;
};

export type BenefitItem = {
  title: string;
  description: string;
};

export type PortfolioTheme = 'linen' | 'graphite' | 'sand';

export type PortfolioItem = {
  title: string;
  description: string;
  result: string;
  theme: PortfolioTheme;
  imageUrl: string;
  imagePosition: string;
};

export type ContactAction = {
  label: string;
  value: string;
  href: string;
  note: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const company = {
  mark: 'BP',
  name: 'Bigpo',
  tagline: 'Renovation Studio',
  phoneLabel: '+7 928 373 7563',
  phoneHref: 'tel:+79283737563',
  telegramLabel: '@bigpo_renovation',
  telegramHref: 'https://t.me/bigpo_renovation',
  whatsappHref: 'https://wa.me/79283737563',
};

export const navLinks: NavLink[] = [
  { label: 'Услуги', href: '#services' },
  { label: 'Преимущества', href: '#advantages' },
  { label: 'Проекты', href: '#portfolio' },
  { label: 'Контакты', href: '#contacts' },
];

export const heroSlides: HeroSlide[] = [
  {
    label: 'Ремонт квартир',
    title: 'Собранные интерьеры для спокойной жизни, а не для временного эффекта.',
    description:
      'Берем квартиру под ключ: от стартовой сметы и графика до аккуратной чистовой сдачи без визуального шума и хаоса на объекте.',
    imageUrl: heroLivingRoomImage,
    imagePosition: 'center center',
  },
  {
    label: 'Ремонт домов',
    title: 'Большие площади, инженерия и отделка в одном спокойном рабочем ритме.',
    description:
      'Организуем ремонт частного дома с понятной последовательностью этапов, контролем сроков и вниманием к чистому результату в каждой зоне.',
    imageUrl: heroBedroomImage,
    imagePosition: 'center center',
  },
  {
    label: 'Ремонт помещений',
    title: 'Пространства, которые выглядят дорого за счет пропорций, света и деталей.',
    description:
      'Делаем жилые и рабочие помещения аккуратными, современными и готовыми к эксплуатации без перегруза декоративными решениями.',
    imageUrl: heroPartitionImage,
    imagePosition: 'center center',
  },
];

export const heroPillars = [
  'Смета за 48 часов',
  'Поэтапный контроль работ',
  'Чистовая сдача без спешки',
];

export const services: ServiceItem[] = [
  {
    title: 'Ремонт квартир',
    description: 'Новостройки и вторичное жилье с аккуратной инженерной и чистовой частью.',
    accent: 'под ключ',
  },
  {
    title: 'Ремонт домов',
    description: 'Комплексные работы для частных домов с учетом объемов, логистики и графика.',
    accent: 'частные объекты',
  },
  {
    title: 'Косметический ремонт',
    description: 'Быстрое обновление интерьера без лишних процессов и затянутых сроков.',
    accent: 'обновление',
  },
  {
    title: 'Ванная и санузел',
    description: 'Влагозащита, плитка, сантехника и чистая стыковка всех узлов.',
    accent: 'влажные зоны',
  },
  {
    title: 'Чистовая отделка',
    description: 'Стены, полы, потолки и свет с фокусом на ровную геометрию и посадку материалов.',
    accent: 'детали',
  },
];

export const benefits: BenefitItem[] = [
  {
    title: 'Прозрачная смета',
    description: 'Показываем структуру бюджета до начала работ, без размытого диапазона и скрытых этапов.',
  },
  {
    title: 'Собранная команда',
    description: 'На объекте работают специалисты по профилям, без хаотичной замены подрядчиков по ходу проекта.',
  },
  {
    title: 'Аккуратная работа',
    description: 'Следим за порядком на площадке, бережно относимся к подъезду, лифту и общим зонам.',
  },
  {
    title: 'Материалы по задаче',
    description: 'Помогаем подобрать практичные решения под стиль, нагрузку и реальный срок службы.',
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Квартира 94 м²',
    description: 'Полный ремонт с объединением кухни-гостиной и выверенной чистовой отделкой.',
    result: 'Светлый интерьер, в котором материалы и линии работают на спокойствие.',
    theme: 'linen',
    imageUrl: portfolioLoungeImage,
    imagePosition: 'center center',
  },
  {
    title: 'Таунхаус 160 м²',
    description: 'Инженерная подготовка, лестничный узел, санузлы и отделка жилых этажей.',
    result: 'Теплая палитра, аккуратные стыки и ровный ритм по всем помещениям.',
    theme: 'graphite',
    imageUrl: heroBedroomImage,
    imagePosition: 'center center',
  },
  {
    title: 'Санузел + мастер-спальня',
    description: 'Локальный ремонт с полной заменой отделки и скрытой инженерией.',
    result: 'Небольшой объем работ, который выглядит собранно и дорого.',
    theme: 'sand',
    imageUrl: heroPartitionImage,
    imagePosition: 'center center',
  },
];

export const contactActions: ContactAction[] = [
  {
    label: 'Телефон',
    value: '+7 928 373 7563',
    href: company.phoneHref,
    note: 'Ежедневно с 09:00 до 21:00',
  },
  {
    label: 'Telegram',
    value: company.telegramLabel,
    href: company.telegramHref,
    note: 'Можно отправить планировку и фото объекта',
  },
  {
    label: 'WhatsApp',
    value: 'Написать в чат',
    href: company.whatsappHref,
    note: 'Удобно для быстрого запроса консультации',
  },
];

export const socialLinks: SocialLink[] = [
  { label: 'Telegram', href: company.telegramHref },
  { label: 'WhatsApp', href: company.whatsappHref },
  { label: 'Behance', href: 'https://www.behance.net/' },
];
