export type Tag =
  | "spicy"
  | "veggie"
  | "vegan"
  | "gf"
  | "fish"
  | "signature"
  | "sweet";

export type MenuItem = {
  id: string;
  name: string;
  latin: string;
  origin?: string;
  flag?: string; // پرچم کشور برای کارت
  desc: string;
  weight?: number; // گرم — برای برگرها
  price?: number; // تومان — فعلاً خالی
  tags: Tag[];
  image?: string; // /images/burgers/amsterdam.webp
};

export type Section = {
  id: "burgers" | "breakfast" | "salads";
  title: string;
  subtitle: string;
  items: MenuItem[];
};

export const SHOW_PRICES = false;

export const brand = {
  name: "Black Bear",
  nameFa: "بلک بر",
  tagline: "گوشتِ تازه، طعمِ جهان.",
  taglineLatin: "Fresh beef. World flavours.",
  phone: "+982188776655",
  phoneFa: "۰۲۱ ۸۸۷۷ ۶۶۵۵",
  whatsapp: "989121234567",
  instagram: "blackbear.burger",
  address: "تهران، خیابان ولیعصر، نبش کوچه شهید بهرامی، پلاک ۱۲۴",
  mapUrl: "https://maps.google.com/?q=35.7448,51.4106",
  hours: [
    { d: "شنبه تا چهارشنبه", h: "۱۲:۰۰ – ۲۳:۳۰" },
    { d: "پنجشنبه و جمعه", h: "۱۱:۰۰ – ۰۱:۰۰" },
  ],
};

export const menu: Section[] = [
  {
    id: "burgers",
    title: "برگرها",
    subtitle: "پتی ۱۸۰ گرمی، دست‌ساز، روزانه — هر شهر، یک طعم",
    items: [
      {
        id: "amsterdam",
        image: "/images/burgers/amsterdam.webp",
        name: "آمستردام",
        latin: "Amsterdam",
        origin: "هلند",
        flag: "🇳🇱",
        weight: 180,
        desc: "۱۸۰ گرم گوشت گوساله، پنیر گودا، پیاز کاراملی، خیارشور رلیشی، سس خردل و مایونز",
        tags: ["signature"],
      },
      {
        id: "beirut",
        image: "/images/burgers/beirut.webp",
        name: "بیروت",
        latin: "Beirut",
        origin: "لبنان",
        flag: "🇱🇧",
        weight: 180,
        desc: "۱۸۰ گرم گوشت گوساله، سس لبنه و سیر، پیاز قرمز سماقی، جعفری تازه، خیارشور",
        tags: [],
      },
      {
        id: "havana",
        image: "/images/burgers/havana.webp",
        name: "هاوانا",
        latin: "Havana",
        origin: "کوبا",
        flag: "🇨🇺",
        weight: 180,
        desc: "۱۸۰ گرم گوشت گوساله، سس موخو (پرتقال، لیمو، سیر، زیره)، ژامبون بیکن گوساله، پیاز گریل، پنیر گودا، رلیش خیار",
        tags: [],
      },
      {
        id: "london",
        image: "/images/burgers/london.webp",
        name: "لندن",
        latin: "London",
        origin: "انگلستان",
        flag: "🇬🇧",
        weight: 180,
        desc: "۱۸۰ گرم فیلهٔ ماهی سوخاری، سس تارتار، پیکل پیاز و لبو، حمص نخود فرنگی، کاهو لیتل جم",
        tags: ["fish"],
      },
      {
        id: "mexico-city",
        image: "/images/burgers/mexico-city.webp",
        name: "مکزیکوسیتی",
        latin: "Mexico City",
        origin: "مکزیک",
        flag: "🇲🇽",
        weight: 180,
        desc: "۱۸۰ گرم گوشت گوساله، چیلی گوشت چرخ‌ی، پنیر موزارلا، ذرت شیرین، سالسای خیار و گوجه، سس مایونز آووکادو",
        tags: ["spicy"],
      },
      {
        id: "milan",
        image: "/images/burgers/milan.webp",
        name: "میلان",
        latin: "Milan",
        origin: "ایتالیا",
        flag: "🇮🇹",
        weight: 180,
        desc: "۱۸۰ گرم گوشت گوساله، اسلایس پپرونی، پنیر موزارلا، گوجهٔ گیلاسی، گلیز عسل و بالزامیک، سس مایونز ریحان",
        tags: [],
      },
      {
        id: "new-york",
        image: "/images/burgers/new-york.webp",
        name: "نیویورک",
        latin: "New York",
        origin: "آمریکا",
        flag: "🇺🇸",
        weight: 180,
        desc: "۱۸۰ گرم گوشت گوساله، پنیر چدار ورقه‌ای، پیاز کاراملی، گوجهٔ خشک مرینیت‌شده، خیارشور ورقه‌ای، کاهو لیتل جم، سس خردل و مایونز",
        tags: ["signature"],
      },
      {
        id: "stockholm",
        image: "/images/burgers/stockholm.webp",
        name: "استکهلم",
        latin: "Stockholm",
        origin: "سوئد",
        flag: "🇸🇪",
        weight: 180,
        desc: "۱۸۰ گرم گوشت گوساله، یک لایه ترد سیب‌زمینی (Mini rösti)، پنیر گودا، کنفی آلبالو، پیاز کاراملی، سس گریوی خامه‌ای",
        tags: [],
      },
      {
        id: "tehran",
        image: "/images/burgers/tehran.webp",
        name: "تهران",
        latin: "Tehran",
        origin: "ایران",
        flag: "🇮🇷",
        weight: 180,
        desc: "۱۸۰ گرم گوشت گوساله، سس ماست و زعفران، رلیش پیاز و زرشک، گوجهٔ کبابی، کاهو لیتل جم، خیارشور",
        tags: ["signature"],
      },
    ],
  },

  {
    id: "breakfast",
    title: "صبحانه",
    subtitle: "تست‌های بین‌المللی با نان تست ترد و مواد تازه",
    items: [
      {
        id: "paris",
        image: "/images/breakfast/paris.webp",
        name: "پاریس تست",
        latin: "Paris Toast",
        origin: "فرانسه",
        flag: "🇫🇷",
        desc: "نان تست، تخم‌مرغ، شیر، کره، دارچین، عسل",
        tags: ["sweet"],
      },
      {
        id: "chicago",
        image: "/images/breakfast/chicago.webp",
        name: "شیکاگو تست",
        latin: "Chicago Toast",
        origin: "آمریکا",
        flag: "🇺🇸",
        desc: "نان تست، ۲ عدد تخم‌مرغ، بیکن گوساله، پنیر چدار، قارچ",
        tags: [],
      },
      {
        id: "venezian",
        image: "/images/breakfast/venezian.webp",
        name: "ونیز تست",
        latin: "Venezian Toast",
        origin: "ایتالیا",
        flag: "🇮🇹",
        desc: "نان تست، پنیر موزارلا، سس پستو، گوجه گیلاسی مزه‌دار شده",
        tags: [],
      },
      {
        id: "berlin",
        image: "/images/breakfast/berlin.webp",
        name: "برلین تست",
        latin: "Berlin Toast",
        origin: "آلمان",
        flag: "🇩🇪",
        desc: "نان تست، ژامبون سینه بوقلمون، پنیر گودا، کاهو، خردل عسلی",
        tags: [],
      },
      {
        id: "madrid",
        image: "/images/breakfast/madrid.webp",
        name: "مادرید تست",
        latin: "Madrid Toast",
        origin: "اسپانیا",
        flag: "🇪🇸",
        desc: "نان تست، ۲ عدد تخم‌مرغ، سوسیس گوشت، سیب‌زمینی، پیاز کاراملی",
        tags: [],
      },
      {
        id: "vienna",
        image: "/images/breakfast/vienna.webp",
        name: "وین تست",
        latin: "Vienna Toast",
        origin: "اتریش",
        flag: "🇦🇹",
        desc: "نان تست، مربای آلبالو، پنیر خامه‌ای، بادام تست شده",
        tags: ["sweet"],
      },
      {
        id: "bangkok",
        image: "/images/breakfast/bangkok.webp",
        name: "بانکوک تست",
        latin: "Bangkok Toast",
        origin: "تایلند",
        flag: "🇹🇭",
        desc: "نان تست، کره بادام‌زمینی، موز، عسل، پودر نارگیل",
        tags: ["sweet"],
      },
      {
        id: "athens",
        image: "/images/breakfast/athens.webp",
        name: "آتن تست",
        latin: "Athens Toast",
        origin: "یونان",
        flag: "🇬🇷",
        desc: "نان تست، پنیر فتا، ریحان تازه، گوجه گیلاسی، خیار، زیتون",
        tags: ["veggie"],
      },
      {
        id: "gilan",
        image: "/images/breakfast/gilan.webp",
        name: "گیلان تست",
        latin: "Gilan Toast",
        origin: "ایران",
        flag: "🇮🇷",
        desc: "نان تست، ۲ عدد تخم‌مرغ، اسفناج، پنیر کوزه، پیاز کاراملی، گردو",
        tags: ["signature"],
      },
    ],
  },
  {
    id: "salads",
    title: "سالادها",
    subtitle: "سبزیجات تازهٔ روز، سس‌های دست‌ساز",
    items: [
      {
        id: "caesar",
        name: "سزار بلک",
        latin: "Black Caesar",
        origin: "مکزیک",
        desc: "کاهوی رومی، نان تست سیر، پارمزان، سس سزار خانگی",
        tags: [],
      },
      {
        id: "tabbouleh",
        name: "تبوله",
        latin: "Tabbouleh",
        origin: "لبنان",
        desc: "بلغور، جعفری، نعنا، گوجه، سس لیمو و زیتون",
        tags: ["vegan"],
      },
      {
        id: "beet",
        name: "چغندر و بز",
        latin: "Beet & Goat",
        origin: "فرانسه",
        desc: "چغندر پخته، پنیر بز، گردو، روغن زیتون و بالزامیک",
        tags: ["veggie", "gf"],
      },
      {
        id: "quinoa",
        name: "کینوا و آووکادو",
        latin: "Quinoa Bowl",
        origin: "پرو",
        desc: "کینوا، آووکادو، نخود، لیمو، سس طحینه",
        tags: ["vegan", "gf"],
      },
    ],
  },
];

export const tagMeta: Record<Tag, { label: string; className: string }> = {
  spicy: { label: "تند", className: "text-red-700 bg-red-50 ring-red-200" },
  veggie: {
    label: "وجترین",
    className: "text-emerald-700 bg-emerald-50 ring-emerald-200",
  },
  vegan: { label: "وگان", className: "text-teal-700 bg-teal-50 ring-teal-200" },
  gf: {
    label: "بدون گلوتن",
    className: "text-amber-700 bg-amber-50 ring-amber-200",
  },
  fish: { label: "دریایی", className: "text-sky-700 bg-sky-50 ring-sky-200" },
  signature: {
    label: "سیگنچر",
    className: "text-stone-100 bg-stone-900 ring-stone-900",
  },
  sweet: {
    label: "شیرین",
    className: "text-pink-100 bg-pink-900 ring-pink-900",
  },
};
