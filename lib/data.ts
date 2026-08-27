export type ServiceCategory = {
  slug: string;
  label: string;
  icon: string;
  description: string;
};

export const services: ServiceCategory[] = [
  {
    slug: "chef-khane",
    label: "شف در منزل",
    icon: "🍽️",
    description: "یک شف خصوصی برای یک شب خاص در آشپزخانه خودتان",
  },
  {
    slug: "paziraei-roydad",
    label: "پذیرایی رویداد",
    icon: "🎉",
    description: "پذیرایی حرفه‌ای برای جشن‌ها و مهمانی‌های بزرگ",
  },
  {
    slug: "tahie-ghaza",
    label: "تهیه غذای هفتگی",
    icon: "🥘",
    description: "غذاهای آماده و سالم برای کل هفته",
  },
  {
    slug: "paziraei-sherkati",
    label: "پذیرایی شرکتی",
    icon: "🏢",
    description: "منوهای سازمانی برای جلسات و رویدادهای کاری",
  },
  {
    slug: "class-ashpazi",
    label: "کلاس آشپزی",
    icon: "👩‍🍳",
    description: "یادگیری آشپزی در کنار شف‌های حرفه‌ای",
  },
  {
    slug: "fine-dining",
    label: "فاین‌دایینینگ",
    icon: "🍷",
    description: "تجربه رستورانی درجه‌یک در فضای خانه شما",
  },
];

export type MenuOption = {
  name: string;
  extraCost?: number;
};

export type MenuCourse = {
  title: string;
  selectCount: number;
  options: MenuOption[];
};

export type Chef = {
  id: string;
  slug: string;
  name: string;
  city: string;
  initials: string;
  gradient: string;
  emoji: string;
  dishName: string;
  pricePerPerson: number;
  rating: number;
  reviewCount: number;
  cuisines: string[];
  serviceSlugs: string[];
  minGuests: number;
  bio: string;
  courses: MenuCourse[];
  included: string[];
};

export const chefs: Chef[] = [
  {
    id: "1",
    slug: "reza-karimi",
    name: "شف رضا کریمی",
    city: "تهران",
    initials: "ر.ک",
    gradient: "from-brand-400 to-brand-600",
    emoji: "🍚",
    dishName: "زرشک پلو با مرغ",
    pricePerPerson: 480000,
    rating: 4.9,
    reviewCount: 132,
    cuisines: ["ایرانی", "سنتی"],
    serviceSlugs: ["chef-khane", "paziraei-roydad"],
    minGuests: 4,
    bio: "بیش از ۱۵ سال تجربه در آشپزخانه‌های تهران، متخصص غذاهای سنتی ایرانی با اجرای مدرن.",
    courses: [
      {
        title: "پیش‌غذا (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [
          { name: "میرزا قاسمی" },
          { name: "کشک بادمجان" },
          { name: "سالاد شیرازی" },
        ],
      },
      {
        title: "غذای اصلی (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [
          { name: "زرشک پلو با مرغ" },
          { name: "قورمه سبزی", extraCost: 60000 },
          { name: "فسنجان با مرغ", extraCost: 90000 },
        ],
      },
      {
        title: "دسر (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "شله‌زرد" }, { name: "بستنی زعفرانی", extraCost: 30000 }],
      },
    ],
    included: [
      "تمام مواد اولیه و خرید مایحتاج",
      "هزینه رفت‌وآمد و بیمه شف",
      "سرو، چیدمان میز و نظافت پس از مهمانی",
      "پرداخت امن با محافظت از وجه شما",
    ],
  },
  {
    id: "2",
    slug: "maryam-ahmadi",
    name: "شف مریم احمدی",
    city: "اصفهان",
    initials: "م.ا",
    gradient: "from-emerald-400 to-emerald-600",
    emoji: "🍲",
    dishName: "خورشت بادمجان و ته‌چین",
    pricePerPerson: 390000,
    rating: 4.8,
    reviewCount: 98,
    cuisines: ["ایرانی", "گیاهی"],
    serviceSlugs: ["chef-khane", "tahie-ghaza"],
    minGuests: 2,
    bio: "شف اصفهانی با تمرکز بر غذاهای گیاهی و سالم، فارغ‌التحصیل هنرستان آشپزی و کیک‌پزی.",
    courses: [
      {
        title: "پیش‌غذا (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "آش رشته" }, { name: "سالاد فصل" }],
      },
      {
        title: "غذای اصلی (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [
          { name: "خورشت بادمجان" },
          { name: "ته‌چین مرغ", extraCost: 50000 },
          { name: "کوکو سبزی", extraCost: 20000 },
        ],
      },
      {
        title: "دسر (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "فرنی" }, { name: "شیرینی خانگی", extraCost: 25000 }],
      },
    ],
    included: [
      "تمام مواد اولیه با کیفیت درجه‌یک",
      "هزینه رفت‌وآمد و بیمه شف",
      "سرو و نظافت کامل آشپزخانه",
      "پرداخت امن با محافظت از وجه شما",
    ],
  },
  {
    id: "3",
    slug: "sara-hosseini",
    name: "شف سارا حسینی",
    city: "شیراز",
    initials: "س.ح",
    gradient: "from-sky-400 to-sky-600",
    emoji: "🦐",
    dishName: "منوی غذاهای دریایی خلیج‌فارس",
    pricePerPerson: 650000,
    rating: 5.0,
    reviewCount: 61,
    cuisines: ["دریایی", "جنوبی"],
    serviceSlugs: ["chef-khane", "fine-dining", "paziraei-roydad"],
    minGuests: 4,
    bio: "متخصص غذاهای دریایی جنوب ایران، با تجربه کار در رستوران‌های ساحلی بوشهر و شیراز.",
    courses: [
      {
        title: "پیش‌غذا (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "سوپ میگو" }, { name: "سالاد الویه دریایی", extraCost: 40000 }],
      },
      {
        title: "غذای اصلی (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [
          { name: "میگو پلو" },
          { name: "ماهی شکم‌پر", extraCost: 120000 },
          { name: "قلیه ماهی", extraCost: 80000 },
        ],
      },
      {
        title: "دسر (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "خرمالو با بستنی" }, { name: "حلوا خرما", extraCost: 20000 }],
      },
    ],
    included: [
      "مواد اولیه دریایی تازه و باکیفیت",
      "هزینه رفت‌وآمد و بیمه شف",
      "سرو رسمی و نظافت کامل",
      "پرداخت امن با محافظت از وجه شما",
    ],
  },
  {
    id: "4",
    slug: "amir-norouzi",
    name: "شف امیر نوروزی",
    city: "تهران",
    initials: "ا.ن",
    gradient: "from-amber-400 to-amber-600",
    emoji: "🍢",
    dishName: "کباب کوبیده و جوجه زعفرانی",
    pricePerPerson: 420000,
    rating: 4.7,
    reviewCount: 210,
    cuisines: ["ایرانی", "کبابی"],
    serviceSlugs: ["paziraei-roydad", "paziraei-sherkati", "chef-khane"],
    minGuests: 6,
    bio: "شف باربیکیو و کباب با سابقه اجرای بیش از ۳۰۰ رویداد شرکتی و خانوادگی در تهران.",
    courses: [
      {
        title: "پیش‌غذا (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "سالاد شیرازی" }, { name: "ماست و خیار" }],
      },
      {
        title: "غذای اصلی (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [
          { name: "کباب کوبیده" },
          { name: "جوجه زعفرانی", extraCost: 40000 },
          { name: "کباب برگ", extraCost: 150000 },
        ],
      },
      {
        title: "دسر (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "بستنی سنتی" }],
      },
    ],
    included: [
      "تمام مواد اولیه و زغال مرغوب",
      "هزینه رفت‌وآمد و بیمه شف",
      "چیدمان و نظافت محل رویداد",
      "پرداخت امن با محافظت از وجه شما",
    ],
  },
  {
    id: "5",
    slug: "negar-sadeghi",
    name: "شف نگار صادقی",
    city: "مشهد",
    initials: "ن.ص",
    gradient: "from-rose-400 to-rose-600",
    emoji: "🥗",
    dishName: "منوی سالم و کم‌کالری هفتگی",
    pricePerPerson: 280000,
    rating: 4.6,
    reviewCount: 74,
    cuisines: ["سالم", "گیاهی", "رژیمی"],
    serviceSlugs: ["tahie-ghaza", "class-ashpazi"],
    minGuests: 1,
    bio: "کارشناس تغذیه و شف آشپزی سالم، طراح برنامه‌های غذایی هفتگی برای خانواده‌ها و ورزشکاران.",
    courses: [
      {
        title: "پیش‌غذا (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "سالاد کینوا" }, { name: "سوپ جو" }],
      },
      {
        title: "غذای اصلی (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [
          { name: "مرغ گریل با سبزیجات بخارپز" },
          { name: "ماهی سالمون کبابی", extraCost: 100000 },
        ],
      },
      {
        title: "دسر (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "میوه فصل" }, { name: "چیا پودینگ", extraCost: 15000 }],
      },
    ],
    included: [
      "برنامه غذایی متناسب با هدف شما",
      "بسته‌بندی بهداشتی برای کل هفته",
      "مشاوره تغذیه رایگان",
      "پرداخت امن با محافظت از وجه شما",
    ],
  },
  {
    id: "6",
    slug: "babak-rostami",
    name: "شف بابک رستمی",
    city: "رشت",
    initials: "ب.ر",
    gradient: "from-lime-400 to-lime-600",
    emoji: "🌿",
    dishName: "میرزا قاسمی و باقالی قاتوق گیلانی",
    pricePerPerson: 350000,
    rating: 4.8,
    reviewCount: 55,
    cuisines: ["گیلانی", "شمالی"],
    serviceSlugs: ["chef-khane", "paziraei-roydad"],
    minGuests: 3,
    bio: "شف اهل رشت با تخصص در آشپزی اصیل گیلانی، از خانواده‌ای با سه نسل رستوران‌داری.",
    courses: [
      {
        title: "پیش‌غذا (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "میرزا قاسمی" }, { name: "بادمجان کبابی" }],
      },
      {
        title: "غذای اصلی (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [
          { name: "باقالی قاتوق" },
          { name: "کباب ترش", extraCost: 70000 },
          { name: "فسنجان انار", extraCost: 90000 },
        ],
      },
      {
        title: "دسر (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "باقلوا گیلانی" }],
      },
    ],
    included: [
      "مواد اولیه تازه و محلی",
      "هزینه رفت‌وآمد و بیمه شف",
      "سرو و نظافت پس از مهمانی",
      "پرداخت امن با محافظت از وجه شما",
    ],
  },
  {
    id: "7",
    slug: "parisa-jafari",
    name: "شف پریسا جعفری",
    city: "تهران",
    initials: "پ.ج",
    gradient: "from-fuchsia-400 to-fuchsia-600",
    emoji: "🍝",
    dishName: "پاستا و ریزوتوی ایتالیایی",
    pricePerPerson: 520000,
    rating: 4.9,
    reviewCount: 87,
    cuisines: ["ایتالیایی", "مدیترانه‌ای"],
    serviceSlugs: ["fine-dining", "chef-khane"],
    minGuests: 2,
    bio: "فارغ‌التحصیل آشپزی از میلان، متخصص پاستای دستی و منوهای فاین‌دایینینگ ایتالیایی.",
    courses: [
      {
        title: "پیش‌غذا (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "کاپرزه" }, { name: "سوپ مینسترونه" }],
      },
      {
        title: "غذای اصلی (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [
          { name: "پاستا آلفردو" },
          { name: "ریزوتوی قارچ", extraCost: 60000 },
          { name: "لازانیا", extraCost: 80000 },
        ],
      },
      {
        title: "دسر (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "تیرامیسو" }, { name: "پاناکوتا", extraCost: 30000 }],
      },
    ],
    included: [
      "مواد اولیه اصل ایتالیایی",
      "هزینه رفت‌وآمد و بیمه شف",
      "سرو رسمی و چیدمان میز",
      "پرداخت امن با محافظت از وجه شما",
    ],
  },
  {
    id: "8",
    slug: "hesam-tehrani",
    name: "شف حسام تهرانی",
    city: "تهران",
    initials: "ح.ت",
    gradient: "from-slate-500 to-slate-700",
    emoji: "🏢",
    dishName: "بوفه ناهار سازمانی",
    pricePerPerson: 310000,
    rating: 4.7,
    reviewCount: 145,
    cuisines: ["ایرانی", "بین‌المللی"],
    serviceSlugs: ["paziraei-sherkati", "paziraei-roydad"],
    minGuests: 10,
    bio: "متخصص رویدادهای سازمانی با تجربه پذیرایی از کنفرانس‌ها و همایش‌های بزرگ در تهران.",
    courses: [
      {
        title: "پیش‌غذا (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "سوپ جو" }, { name: "سالاد سزار" }],
      },
      {
        title: "غذای اصلی (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [
          { name: "مرغ زعفرانی با برنج" },
          { name: "استروگانف گوشت", extraCost: 70000 },
        ],
      },
      {
        title: "دسر (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "میوه و شیرینی" }],
      },
    ],
    included: [
      "بوفه کامل با تجهیزات گرم‌نگهدارنده",
      "نیروی سرو و پذیرایی",
      "چیدمان حرفه‌ای و جمع‌آوری پس از رویداد",
      "پرداخت امن با محافظت از وجه شما",
    ],
  },
  {
    id: "9",
    slug: "yasaman-farhadi",
    name: "شف یاسمن فرهادی",
    city: "اصفهان",
    initials: "ی.ف",
    gradient: "from-orange-400 to-pink-500",
    emoji: "🧁",
    dishName: "کلاس شیرینی‌پزی و کیک هنری",
    pricePerPerson: 390000,
    rating: 5.0,
    reviewCount: 43,
    cuisines: ["شیرینی‌پزی", "فرانسوی"],
    serviceSlugs: ["class-ashpazi", "fine-dining"],
    minGuests: 2,
    bio: "شیرینی‌پز حرفه‌ای و مدرس کلاس‌های کیک هنری، فارغ‌التحصیل لوکوردون بلو پاریس.",
    courses: [
      {
        title: "بخش آموزشی (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "کیک وانیلی و شکلات" }, { name: "ماکارون فرانسوی", extraCost: 50000 }],
      },
      {
        title: "میان‌وعده (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "چای و قهوه" }, { name: "شربت خانگی" }],
      },
      {
        title: "بسته همراه (۱ مورد را انتخاب کنید)",
        selectCount: 1,
        options: [{ name: "جعبه هدیه شیرینی", extraCost: 40000 }],
      },
    ],
    included: [
      "تمام مواد اولیه کلاس",
      "دستور پخت چاپی برای هر مهمان",
      "بسته‌بندی نتیجه کار",
      "پرداخت امن با محافظت از وجه شما",
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  city: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "شف واقعاً فراتر از انتظارم ظاهر شد! طعم، چیدمان و خدمات عالی بود. حتماً دوباره از شف خانه استفاده می‌کنم.",
    name: "خانم مهتاب رضایی",
    city: "تهران",
  },
  {
    quote:
      "برای جشن تولد دخترم یک شف رزرو کردم و همه مهمان‌ها عاشق غذا شدند. رزرو آنلاین هم خیلی ساده بود.",
    name: "آقای کاوه امینی",
    city: "اصفهان",
  },
  {
    quote:
      "برای پذیرایی شرکتی از شف خانه استفاده کردیم و کیفیت و نظم کار تیم شف فوق‌العاده بود.",
    name: "شرکت داده‌پردازان نوین",
    city: "تهران",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  emoji: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "chegoone-shef-rezerv-konim",
    title: "چگونه یک شف خصوصی در شف خانه رزرو کنیم — و چرا شف خانه را اولویت شما می‌کند",
    excerpt:
      "ببینید رزرو یک شف خصوصی در سراسر ایران چقدر ساده است و از یک تجربه غذایی اختصاصی و متناسب با سلیقه خودتان لذت ببرید.",
    readTime: "۷ دقیقه",
    emoji: "📖",
    content: [
      "رزرو یک شف خصوصی دیگر یک تجربه لوکس و پیچیده نیست. با شف خانه، در چند مرحله ساده می‌توانید شف مورد نظر خود را پیدا کنید.",
      "ابتدا شهر و تاریخ رویداد خود را انتخاب کنید، سپس از میان ده‌ها شف با سبک‌های آشپزی متفاوت، شف مناسب سلیقه‌تان را پیدا کنید.",
      "پس از انتخاب منو و تعداد مهمانان، پرداخت به‌صورت امن انجام می‌شود و مبلغ تا پایان رویداد نزد شف خانه محفوظ می‌ماند.",
    ],
  },
  {
    slug: "arzesh-estekhdam-shef-khosoosi",
    title: "آیا استخدام شف خصوصی در سال ۱۴۰۴ ارزشش را دارد؟",
    excerpt:
      "در دنیای پرشتاب امروز، بدانید چرا استخدام یک شف خصوصی می‌تواند بهترین تصمیم برای صرفه‌جویی در زمان و سلامت شما باشد.",
    readTime: "۷ دقیقه",
    emoji: "⏱️",
    content: [
      "زندگی امروز پرمشغله‌تر از همیشه است. شف خصوصی به شما اجازه می‌دهد بدون صرف ساعت‌ها در آشپزخانه، یک وعده غذایی درجه‌یک داشته باشید.",
      "علاوه بر صرفه‌جویی در زمان، شف‌های خصوصی می‌توانند منو را متناسب با نیازهای سلامتی و رژیم غذایی شما تنظیم کنند.",
      "برای مهمانی‌ها و مناسبت‌های خاص نیز، استخدام شف هزینه نهایی را نسبت به رستوران‌گردی برای جمع بزرگ کاهش می‌دهد.",
    ],
  },
  {
    slug: "yalda-ghaza-khanevade",
    title: "باز هم یلدا نزدیک است… بیایید درباره غذا، خانواده و حال خوب صحبت کنیم",
    excerpt:
      "شب یلدا، فصل دورهمی‌های خانوادگی و سفره‌های رنگین است. ببینید چطور می‌توانید این شب را با یک شف خصوصی به یاد ماندنی کنید.",
    readTime: "۳ دقیقه",
    emoji: "🍉",
    content: [
      "شب یلدا یکی از عزیزترین شب‌های سال برای خانواده‌های ایرانی است، شبی برای دورهمی، آجیل و میوه‌های پاییزی.",
      "با رزرو یک شف خصوصی برای شب یلدا، می‌توانید به‌جای وقت گذاشتن در آشپزخانه، تمام وقت را کنار خانواده باشید.",
      "از آش رشته سنتی گرفته تا دسرهای مدرن با انار و هندوانه، شف‌های شف خانه منوی یلدایی متنوعی ارائه می‌دهند.",
    ],
  },
  {
    slug: "class-ashpazi-baraye-mobtadi",
    title: "کلاس آشپزی برای مبتدی‌ها: از کجا شروع کنیم؟",
    excerpt:
      "اگر تازه می‌خواهید آشپزی را یاد بگیرید، کلاس‌های خصوصی شف خانه بهترین نقطه شروع برای شماست.",
    readTime: "۵ دقیقه",
    emoji: "👩‍🍳",
    content: [
      "یادگیری آشپزی از صفر می‌تواند ترسناک باشد، اما با یک مربی خصوصی، هر مرحله گام‌به‌گام و بدون استرس آموزش داده می‌شود.",
      "کلاس‌های شف خانه برای همه سطوح طراحی شده‌اند و می‌توانید یک دستور پخت خاص یا یک سبک آشپزی کامل را انتخاب کنید.",
      "همه کلاس‌ها با یک بسته دستور پخت چاپی و امکان تمرین در خانه همراه است.",
    ],
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "چطور یک شف خصوصی رزرو کنم؟",
    answer:
      "کافی است شهر، تاریخ و تعداد مهمانان خود را در صفحه جست‌وجو وارد کنید، شف و منوی موردنظرتان را انتخاب کرده و پرداخت را تکمیل کنید.",
  },
  {
    question: "آیا پرداخت من امن است؟",
    answer:
      "بله. مبلغ پرداختی شما تا پایان موفقیت‌آمیز رویداد نزد شف خانه نگهداری می‌شود و پس از آن به شف پرداخت می‌شود.",
  },
  {
    question: "آیا می‌توانم منوی سفارشی درخواست کنم؟",
    answer:
      "بله، از طریق گزینه «رزرو سفارشی» می‌توانید نیازها و سلیقه خود را مستقیماً با شف در میان بگذارید.",
  },
  {
    question: "سیاست کنسلی رزرو چیست؟",
    answer:
      "لغو رزرو تا ۴۸ ساعت قبل از رویداد بدون هیچ هزینه‌ای امکان‌پذیر است. برای جزئیات کامل به صفحه قوانین و مقررات مراجعه کنید.",
  },
  {
    question: "چطور می‌توانم به‌عنوان شف در شف خانه عضو شوم؟",
    answer:
      "از صفحه «همکاری با ما به‌عنوان شف» فرم ثبت‌نام را تکمیل کنید. تیم ما پس از بررسی رزومه و مصاحبه کوتاه با شما تماس می‌گیرد.",
  },
  {
    question: "آیا شف‌ها وسایل و ظروف آشپزی می‌آورند؟",
    answer:
      "بله، اکثر شف‌ها وسایل موردنیاز خود را همراه می‌آورند. جزئیات دقیق در صفحه هر شف ذکر شده است.",
  },
];

export function formatToman(amount: number) {
  return new Intl.NumberFormat("fa-IR").format(amount);
}

export function faDigits(n: number) {
  return new Intl.NumberFormat("fa-IR").format(n);
}
