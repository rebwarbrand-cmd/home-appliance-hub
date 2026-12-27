import type { Lang } from "./site";

type CategoryId = "tv" | "fridges" | "laundry" | "cookers" | "ovens" | "dishwashers";
type ExtraId = "ac" | "heater" | "hood" | "vacuum" | "small";

export type Content = {
  name: string;
  tagline: string;
  nav: { home: string; products: string; contact: string; language: string };
  whatsapp: string;
  meta: {
    home: { title: string; description: string };
    products: { title: string; description: string };
    contact: { title: string; description: string };
  };
  hero: { title: string; subtitle: string; browse: string; photoAlt: string };
  brandsTitle: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  allCategories: string;
  categories: Record<CategoryId, { name: string; description: string }>;
  extrasTitle: string;
  extras: Record<ExtraId, string>;
  extrasAlt: string;
  why: { title: string; items: { title: string; text: string }[] };
  followers: string;
  reels: { title: string; subtitle: string; watch: string; items: string[] };
  visit: { title: string; address: string; directions: string; map: string };
  products: { title: string; subtitle: string; ask: string; message: (item: string) => string };
  contact: {
    title: string;
    subtitle: string;
    address: string;
    phones: string;
    viber: string;
    social: string;
  };
  notFound: { title: string; back: string };
  rights: string;
};

export const CONTENT: Record<Lang, Content> = {
  ku: {
    name: "براند ئەلیکترۆنیک ڕانیە",
    tagline: "بۆ پێداویستی کارەبایی",
    nav: { home: "سەرەتا", products: "بەشەکان", contact: "پەیوەندی", language: "زمان" },
    whatsapp: "پەیوەندی بە واتساپ",
    meta: {
      home: {
        title: "براند ئەلیکترۆنیک ڕانیە | ئامێرە کارەباییەکانی ناوماڵ",
        description:
          "نوێترین ئامێرە کارەباییەکانی ناوماڵ بە کوالێتی بەرز و گەرەنتی فەرمی، لە ڕانیە گەڕەکی نەورۆز.",
      },
      products: {
        title: "بەشەکان | براند ئەلیکترۆنیک ڕانیە",
        description: "تەلەفزیۆن، سەلاجە، جلشۆر، تەباخ، فڕن، قاپشۆر و زۆر ئامێری تر.",
      },
      contact: {
        title: "پەیوەندی و ناونیشان | براند ئەلیکترۆنیک ڕانیە",
        description: "واتساپ، ژمارەی تەلەفۆن، ناونیشان و نەخشەی فرۆشگاکەمان لە ڕانیە.",
      },
    },
    hero: {
      title: "هەموو پێداویستییە کارەباییەکانی ماڵ، لە یەک شوێن",
      subtitle: "نوێترین ئامێرە کارەباییەکانی ناوماڵ بە کوالێتی بەرز و گەرەنتی فەرمی.",
      browse: "بینینی بەشەکان",
      photoAlt: "ڕووکاری فرۆشگای براند ئەلیکترۆنیک لە شەودا",
    },
    brandsTitle: "مارکەکان لە فرۆشگاکەمان",
    categoriesTitle: "چیت بۆ ماڵەکەت دەوێت؟",
    categoriesSubtitle: "بەشێک هەڵبژێرە، یان وەرە لە پێشانگاکەدا بە چاوی خۆت بیبینە.",
    allCategories: "هەموو بەشەکان",
    categories: {
      tv: { name: "تەلەفزیۆن", description: "شاشەی زیرەک بە قەبارەی جیاواز بۆ ژووری دانیشتن." },
      fridges: { name: "سەلاجە و بەفرگر", description: "سەلاجەی گەورە و مامناوەند بۆ هەموو خێزانێک." },
      laundry: { name: "جلشۆر و وشککەرەوە", description: "ئامێری جلشۆردن و وشککردنەوەی نوێ." },
      cookers: { name: "تەباخ", description: "تەباخی غاز بە فڕن، بۆ چێشتخانەی ماڵەکەت." },
      ovens: { name: "فڕن و مایکرۆوەیڤ", description: "فڕنی کارەبایی و مایکرۆوەیڤ." },
      dishwashers: { name: "قاپشۆر", description: "ئامێری قاپشۆردن بۆ ئاسانکاری ڕۆژانە." },
    },
    extrasTitle: "هەروەها لەلامان",
    extras: {
      ac: "سپلیت و ساردکەرەوە",
      heater: "گەرمکەرەوەی ئاو",
      hood: "مژەری دووکەڵی چێشتخانە",
      vacuum: "گسکی کارەبایی",
      small: "ئامێرە بچووکەکانی چێشتخانە",
    },
    extrasAlt: "کۆمەڵێک ئامێری کارەبایی ناوماڵ",
    why: {
      title: "بۆچی براند؟",
      items: [
        { title: "گەرەنتی فەرمی", text: "ئامێرەکانمان بە گەرەنتی فەرمی دەفرۆشرێن." },
        { title: "نوێترین ئامێرەکان", text: "مۆدێلە نوێیەکان بە کوالێتی بەرز." },
        { title: "پێشانگای گەورە", text: "پێش کڕین، وەرە ئامێرەکە لە نزیکەوە ببینە." },
      ],
    },
    followers: "فۆڵۆوەر",
    reels: {
      title: "لە ناو پێشانگاکەوە",
      subtitle: "نوێترین ئامێر و ئۆفەرەکان لە ڤیدیۆکانماندا ببینە.",
      watch: "بینین لە ئینستاگرام",
      items: ["تەلەفزیۆنی نوێ", "شاشەکانی سامسۆنگ", "تەباخەکان"],
    },
    visit: {
      title: "سەردانمان بکە لە ڕانیە",
      address: "ڕانیە، گەڕەکی نەورۆز، دوو سایدی سەرەکی، خوار فەرمانی بەقاڵ",
      directions: "ڕێگای گەیشتن",
      map: "نەخشەی فرۆشگاکە",
    },
    products: {
      title: "بەشەکانی فرۆشتن",
      subtitle: "بۆ زانینی نرخ و مۆدێلە بەردەستەکان، لە واتساپ پەیاممان بۆ بنێرە.",
      ask: "پرسیاری نرخ بکە",
      message: (item) => `سڵاو، دەمەوێت دەربارەی ${item} بپرسم.`,
    },
    contact: {
      title: "پەیوەندیمان پێوە بکە",
      subtitle: "لە واتساپ بنووسە، تەلەفۆن بکە، یان سەردانی فرۆشگاکە بکە.",
      address: "ناونیشان",
      phones: "ژمارەی تەلەفۆن",
      viber: "پەیوەندی بە ڤایبەر",
      social: "لە تۆڕە کۆمەڵایەتییەکان",
    },
    notFound: { title: "ئەم پەڕەیە نەدۆزرایەوە", back: "گەڕانەوە بۆ سەرەتا" },
    rights: "هەموو مافەکان پارێزراون",
  },
  ar: {
    name: "براند ئەلیکترۆنیک رانية",
    tagline: "لكل احتياجاتك الكهربائية",
    nav: { home: "الرئيسية", products: "الأقسام", contact: "تواصل معنا", language: "اللغة" },
    whatsapp: "راسلنا على واتساب",
    meta: {
      home: {
        title: "براند إلكترونيك رانية | الأجهزة الكهربائية المنزلية",
        description:
          "أحدث الأجهزة الكهربائية المنزلية بجودة عالية وضمان رسمي، في رانية حي نوروز.",
      },
      products: {
        title: "الأقسام | براند إلكترونيك رانية",
        description: "شاشات وثلاجات وغسالات وطباخات وأفران وغسالات صحون وأجهزة أخرى.",
      },
      contact: {
        title: "التواصل والعنوان | براند إلكترونيك رانية",
        description: "واتساب وأرقام الهاتف والعنوان وخريطة المتجر في رانية.",
      },
    },
    hero: {
      title: "كل أجهزة بيتك الكهربائية في مكان واحد",
      subtitle: "أحدث الأجهزة الكهربائية المنزلية بجودة عالية وضمان رسمي.",
      browse: "تصفّح الأقسام",
      photoAlt: "واجهة متجر براند إلكترونيك ليلاً",
    },
    brandsTitle: "ماركات تجدها في متجرنا",
    categoriesTitle: "ماذا يحتاج بيتك؟",
    categoriesSubtitle: "اختر قسماً، أو تفضّل إلى المعرض وشاهد الأجهزة بنفسك.",
    allCategories: "جميع الأقسام",
    categories: {
      tv: { name: "الشاشات والتلفزيونات", description: "شاشات ذكية بقياسات مختلفة لغرفة المعيشة." },
      fridges: { name: "الثلاجات والمجمدات", description: "ثلاجات بأحجام تناسب كل عائلة." },
      laundry: { name: "الغسالات والنشافات", description: "أحدث أجهزة غسل وتجفيف الملابس." },
      cookers: { name: "الطباخات", description: "طباخات غاز مع فرن لمطبخ بيتك." },
      ovens: { name: "الأفران والمايكروويف", description: "أفران كهربائية وأجهزة مايكروويف." },
      dishwashers: { name: "غسالات الصحون", description: "لتسهيل أعمال المطبخ اليومية." },
    },
    extrasTitle: "ولدينا أيضاً",
    extras: {
      ac: "المكيفات والسبليت",
      heater: "سخانات الماء",
      hood: "شفاطات المطبخ",
      vacuum: "المكانس الكهربائية",
      small: "أجهزة المطبخ الصغيرة",
    },
    extrasAlt: "مجموعة من الأجهزة الكهربائية المنزلية",
    why: {
      title: "لماذا براند؟",
      items: [
        { title: "ضمان رسمي", text: "أجهزتنا تُباع بضمان رسمي." },
        { title: "أحدث الأجهزة", text: "موديلات حديثة بجودة عالية." },
        { title: "معرض واسع", text: "شاهد الجهاز عن قرب قبل أن تشتريه." },
      ],
    },
    followers: "متابع",
    reels: {
      title: "من داخل المعرض",
      subtitle: "شاهد أحدث الأجهزة والعروض في مقاطعنا.",
      watch: "شاهد على إنستغرام",
      items: ["تلفزيونات جديدة", "شاشات سامسونج", "الطباخات"],
    },
    visit: {
      title: "زورونا في رانية",
      address: "رانية، حي نوروز، الشارع الرئيسي المزدوج، أسفل فرماني بقال",
      directions: "الاتجاهات إلى المتجر",
      map: "خريطة المتجر",
    },
    products: {
      title: "أقسام المتجر",
      subtitle: "لمعرفة السعر والموديلات المتوفرة، راسلنا على واتساب.",
      ask: "اسأل عن السعر",
      message: (item) => `مرحباً، أريد الاستفسار عن ${item}.`,
    },
    contact: {
      title: "تواصل معنا",
      subtitle: "راسلنا على واتساب، اتصل بنا، أو تفضّل بزيارة المتجر.",
      address: "العنوان",
      phones: "أرقام الهاتف",
      viber: "تواصل عبر فايبر",
      social: "على مواقع التواصل",
    },
    notFound: { title: "هذه الصفحة غير موجودة", back: "العودة إلى الرئيسية" },
    rights: "جميع الحقوق محفوظة",
  },
  en: {
    name: "Brand Electronic Ranya",
    tagline: "Home electrical appliances",
    nav: { home: "Home", products: "Categories", contact: "Contact", language: "Language" },
    whatsapp: "Message us on WhatsApp",
    meta: {
      home: {
        title: "Brand Electronic Ranya | Home appliances",
        description:
          "The latest home electrical appliances with high quality and official warranty, in Nawroz, Ranya.",
      },
      products: {
        title: "Categories | Brand Electronic Ranya",
        description: "TVs, fridges, washers, cookers, ovens, dishwashers and more.",
      },
      contact: {
        title: "Contact and location | Brand Electronic Ranya",
        description: "WhatsApp, phone numbers, address and map of our store in Ranya.",
      },
    },
    hero: {
      title: "Every appliance your home needs, in one place",
      subtitle: "The latest home electrical appliances, high quality, with official warranty.",
      browse: "Browse categories",
      photoAlt: "The Brand Electronic storefront at night",
    },
    brandsTitle: "Brands you will find in our store",
    categoriesTitle: "What does your home need?",
    categoriesSubtitle: "Pick a category, or visit the showroom and see the appliances yourself.",
    allCategories: "All categories",
    categories: {
      tv: { name: "Televisions", description: "Smart screens in a range of sizes for your living room." },
      fridges: { name: "Fridges & freezers", description: "Sizes to suit every family." },
      laundry: { name: "Washers & dryers", description: "Modern machines for washing and drying." },
      cookers: { name: "Cookers", description: "Gas cookers with ovens for your kitchen." },
      ovens: { name: "Ovens & microwaves", description: "Electric ovens and microwaves." },
      dishwashers: { name: "Dishwashers", description: "Makes everyday kitchen work easier." },
    },
    extrasTitle: "We also carry",
    extras: {
      ac: "Air conditioners",
      heater: "Water heaters",
      hood: "Cooker hoods",
      vacuum: "Vacuum cleaners",
      small: "Small kitchen appliances",
    },
    extrasAlt: "A selection of home electrical appliances",
    why: {
      title: "Why Brand?",
      items: [
        { title: "Official warranty", text: "Our appliances are sold with an official warranty." },
        { title: "Latest appliances", text: "Current models, high quality." },
        { title: "A large showroom", text: "See an appliance up close before you buy it." },
      ],
    },
    followers: "followers",
    reels: {
      title: "Inside the showroom",
      subtitle: "See the newest appliances and offers in our videos.",
      watch: "Watch on Instagram",
      items: ["New televisions", "Samsung screens", "Cookers"],
    },
    visit: {
      title: "Visit us in Ranya",
      address: "Nawroz quarter, main dual carriageway, below Farmani Baqal, Ranya",
      directions: "Get directions",
      map: "Store map",
    },
    products: {
      title: "What we sell",
      subtitle: "For prices and available models, send us a WhatsApp message.",
      ask: "Ask for the price",
      message: (item) => `Hello, I would like to ask about ${item}.`,
    },
    contact: {
      title: "Get in touch",
      subtitle: "Message us on WhatsApp, call, or visit the store.",
      address: "Address",
      phones: "Phone numbers",
      viber: "Contact us on Viber",
      social: "Follow us",
    },
    notFound: { title: "This page does not exist", back: "Back to home" },
    rights: "All rights reserved",
  },
};
