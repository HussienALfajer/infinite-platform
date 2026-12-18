const ar = {
  meta: {
    title: 'انفنيت | أجهزة كهربائية وطاقة شمسية',
    description: 'انفنيت بور: أجهزة كهربائية منزلية ومنظومات طاقة شمسية بضمان الشركة في سوريا.',
  },
  nav: {
    home: 'الرئيسية',
    products: 'المنتجات',
    solar: 'مركز الطاقة الشمسية',
    warranty: 'الضمان والصيانة',
    contact: 'تواصل معنا',
    cart: 'السلة',
    account: 'حسابي',
  },
  common: {
    language: 'اللغة',
    currency: 'العملة',
    theme: 'المظهر',
    themeLight: 'فاتح',
    themeDark: 'داكن',
    themeSystem: 'تلقائي',
    demoBanner: 'نسخة عرض تجريبية: البيانات للعرض فقط',
  },
  product: {
    available: 'متوفر',
    askPrice: 'اسأل عن السعر',
    comingSoon: 'قريباً',
    offer: 'عرض خاص',
    startingFrom: 'يبدأ من',
    priceOnRequest: 'السعر عند الطلب',
    addToCart: 'أضف للسلة',
    askOnWhatsApp: 'اطلب السعر عبر واتساب',
    warranty: 'الضمان',
  },
  home: {
    heroTitle: 'طاقة لكل بيت',
    heroSubtitle: 'منظومات طاقة شمسية وأجهزة منزلية بضمان انفنيت، مع توصيل لكل المحافظات.',
    browseProducts: 'تصفح المنتجات',
    designSystem: 'صمّم منظومتك',
    categories: 'الأقسام',
  },
} as const;

export type MessageShape<T> = { [K in keyof T]: T[K] extends string ? string : MessageShape<T[K]> };
export type Messages = MessageShape<typeof ar>;

export default ar;
