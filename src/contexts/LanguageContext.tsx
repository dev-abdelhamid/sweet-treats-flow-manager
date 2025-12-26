import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface Translations {
  [key: string]: {
    ar: string;
    en: string;
  };
}

const translations: Translations = {
  // Navbar
  home: { ar: 'الرئيسية', en: 'Home' },
  products: { ar: 'منتجاتنا', en: 'Products' },
  branches: { ar: 'فروعنا', en: 'Branches' },
  about: { ar: 'من نحن', en: 'About' },
  contact: { ar: 'اتصل بنا', en: 'Contact' },
  login: { ar: 'تسجيل الدخول', en: 'Login' },
  
  // Hero
  freshDaily: { ar: 'مخبوزات طازجة يومياً', en: 'Fresh Baked Daily' },
  heroTitle1: { ar: 'حلويات وكيك', en: 'Sweets & Cakes' },
  heroTitle2: { ar: 'الجودية', en: 'Al-Joodia' },
  heroDesc: { ar: 'نصنع السعادة في كل قطعة حلوى. تجربة لا تُنسى من النكهات الأصيلة والجودة العالية التي تميزنا منذ عقود.', en: 'We craft happiness in every sweet. An unforgettable experience of authentic flavors and premium quality that has distinguished us for decades.' },
  discoverProducts: { ar: 'اكتشف منتجاتنا', en: 'Discover Products' },
  ourBranches: { ar: 'فروعنا', en: 'Our Branches' },
  branch: { ar: 'فرع', en: 'Branches' },
  product: { ar: 'منتج', en: 'Products' },
  happyCustomer: { ar: 'عميل سعيد', en: 'Happy Customers' },
  
  // Products
  weddingCake: { ar: 'كيك الأعراس', en: 'Wedding Cakes' },
  cupcakes: { ar: 'كب كيك', en: 'Cupcakes' },
  pastries: { ar: 'معجنات', en: 'Pastries' },
  cookies: { ar: 'كوكيز', en: 'Cookies' },
  
  // Features
  whyChoose: { ar: 'لماذا تختار الجودية؟', en: 'Why Choose Al-Joodia?' },
  whyChooseDesc: { ar: 'نجمع بين الأصالة والابتكار لنقدم لك تجربة استثنائية في كل مناسبة', en: 'We combine tradition and innovation to deliver an exceptional experience for every occasion' },
  highQuality: { ar: 'جودة عالية', en: 'Premium Quality' },
  highQualityDesc: { ar: 'نستخدم أجود المكونات لضمان أفضل مذاق', en: 'We use the finest ingredients for the best taste' },
  freshDailyFeature: { ar: 'طازج يومياً', en: 'Fresh Daily' },
  freshDailyDesc: { ar: 'منتجات طازجة تُحضر يومياً في مخابزنا', en: 'Fresh products prepared daily in our bakeries' },
  fastDelivery: { ar: 'توصيل سريع', en: 'Fast Delivery' },
  fastDeliveryDesc: { ar: 'خدمة توصيل سريعة لجميع أنحاء المدينة', en: 'Fast delivery service throughout the city' },
  healthStandards: { ar: 'معايير صحية', en: 'Health Standards' },
  healthStandardsDesc: { ar: 'نلتزم بأعلى معايير السلامة والنظافة', en: 'We adhere to the highest safety and hygiene standards' },
  madeWithLove: { ar: 'صُنع بحب', en: 'Made with Love' },
  madeWithLoveDesc: { ar: 'كل منتج يحمل لمسة من الحب والعناية', en: 'Every product carries a touch of love and care' },
  excellentService: { ar: 'خدمة مميزة', en: 'Excellent Service' },
  excellentServiceDesc: { ar: 'فريق متخصص لخدمتك وتلبية احتياجاتك', en: 'Specialized team to serve and meet your needs' },
  
  // Testimonials
  customerSays: { ar: 'ماذا يقول عملاؤنا', en: 'What Our Customers Say' },
  
  // Branches
  branchesTitle: { ar: 'فروعنا في خدمتكم', en: 'Our Branches at Your Service' },
  branchesDesc: { ar: 'اكتشفوا أقرب فروعنا إليكم واستمتعوا بأجود أنواع الحلويات والكيك الطازج يومياً', en: 'Discover our nearest branches and enjoy the finest fresh sweets and cakes daily' },
  nearestBranch: { ar: 'أقرب فرع إليك', en: 'Nearest Branch' },
  callUs: { ar: 'اتصل بنا', en: 'Call Us' },
  searchBranch: { ar: 'ابحث عن فرع أو منطقة...', en: 'Search for a branch or area...' },
  search: { ar: 'البحث', en: 'Search' },
  showMap: { ar: 'عرض الخريطة', en: 'Show Map' },
  branchesInKSA: { ar: 'فرع في المملكة', en: 'Branches in KSA' },
  customerService: { ar: 'خدمة العملاء', en: 'Customer Service' },
  customerSatisfaction: { ar: 'رضا العملاء', en: 'Customer Satisfaction' },
  sweetTypes: { ar: 'نوع حلويات', en: 'Sweet Types' },
  openNow: { ar: 'مفتوح الآن', en: 'Open Now' },
  reviews: { ar: 'تقييم', en: 'reviews' },
  specialties: { ar: 'التخصصات:', en: 'Specialties:' },
  services: { ar: 'الخدمات:', en: 'Services:' },
  visitBranch: { ar: 'زيارة الفرع', en: 'Visit Branch' },
  more: { ar: 'المزيد', en: 'more' },
  noResults: { ar: 'لا توجد فروع تطابق البحث', en: 'No branches match the search' },
  tryOther: { ar: 'جرب البحث بكلمات أخرى أو اعرض جميع الفروع', en: 'Try other keywords or show all branches' },
  showAll: { ar: 'عرض جميع الفروع', en: 'Show All Branches' },
  notFound: { ar: 'لم تجد الفرع المناسب؟', en: "Didn't find the right branch?" },
  notFoundDesc: { ar: 'نحن نتوسع باستمرار لنصل إليكم في كل مكان. اقترح موقعاً جديداً أو احصل على خدمة التوصيل المجاني', en: 'We are constantly expanding to reach you everywhere. Suggest a new location or get free delivery' },
  suggestLocation: { ar: 'اقترح موقع فرع جديد', en: 'Suggest New Location' },
  deliveryService: { ar: 'خدمة التوصيل', en: 'Delivery Service' },
  branchInventory: { ar: 'المنتجات المتاحة', en: 'Available Products' },
  viewInventory: { ar: 'عرض المخزون', en: 'View Inventory' },
  
  // Products Page
  premiumProducts: { ar: 'منتجاتنا الفاخرة', en: 'Our Premium Products' },
  discoverSweets: { ar: 'اكتشف أجود أنواع الحلويات والكيك والتارت', en: 'Discover the finest sweets, cakes and tarts' },
  searchProduct: { ar: 'البحث عن منتج...', en: 'Search for a product...' },
  allCategories: { ar: 'جميع الفئات', en: 'All Categories' },
  sortBy: { ar: 'ترتيب حسب', en: 'Sort by' },
  name: { ar: 'الاسم', en: 'Name' },
  priceLow: { ar: 'السعر (من الأقل)', en: 'Price (Low to High)' },
  priceHigh: { ar: 'السعر (من الأعلى)', en: 'Price (High to Low)' },
  showing: { ar: 'عرض', en: 'Showing' },
  of: { ar: 'من', en: 'of' },
  productWord: { ar: 'منتج', en: 'product' },
  addProduct: { ar: 'إضافة منتج جديد', en: 'Add New Product' },
  viewDetails: { ar: 'عرض التفاصيل', en: 'View Details' },
  sar: { ar: 'ر.س', en: 'SAR' },
  noProducts: { ar: 'لا توجد منتجات', en: 'No Products' },
  noProductsDesc: { ar: 'لم يتم العثور على منتجات تطابق البحث الحالي', en: 'No products found matching the current search' },
  resetSearch: { ar: 'إعادة تعيين البحث', en: 'Reset Search' },
  featuredProducts: { ar: 'منتجات مميزة', en: 'Featured Products' },
  featured: { ar: 'مميز', en: 'Featured' },
  orderNow: { ar: 'اطلب الآن', en: 'Order Now' },
  
  // Product Details
  productDetails: { ar: 'تفاصيل المنتج', en: 'Product Details' },
  backToProducts: { ar: 'العودة للمنتجات', en: 'Back to Products' },
  productNotFound: { ar: 'المنتج غير موجود', en: 'Product Not Found' },
  rating: { ar: 'تقييم', en: 'rating' },
  perUnit: { ar: 'للوحدة', en: 'per unit' },
  unit: { ar: 'الوحدة', en: 'Unit' },
  category: { ar: 'الفئة', en: 'Category' },
  availability: { ar: 'التوفر', en: 'Availability' },
  available: { ar: 'متوفر', en: 'Available' },
  orderProduct: { ar: 'طلب المنتج', en: 'Order Product' },
  addToFavorites: { ar: 'إضافة للمفضلة', en: 'Add to Favorites' },
  productInfo: { ar: 'معلومات المنتج', en: 'Product Information' },
  prepTime: { ar: 'وقت التحضير', en: 'Prep Time' },
  shelfLife: { ar: 'مدة الصلاحية', en: 'Shelf Life' },
  temperature: { ar: 'درجة الحرارة', en: 'Temperature' },
  ingredients: { ar: 'المكونات', en: 'Ingredients' },
  hours: { ar: 'ساعات', en: 'hours' },
  days: { ar: 'أيام', en: 'days' },
  coldStorage: { ar: 'حفظ بارد', en: 'Cold Storage' },
  natural100: { ar: 'طبيعية 100%', en: '100% Natural' },
  similarProducts: { ar: 'منتجات مشابهة', en: 'Similar Products' },
  imageGallery: { ar: 'معرض الصور', en: 'Image Gallery' },
  
  // Contact
  contactUs: { ar: 'تواصل معنا', en: 'Contact Us' },
  contactDesc: { ar: 'نحن هنا للإجابة على استفساراتك وتلبية احتياجاتك', en: 'We are here to answer your questions and meet your needs' },
  phone: { ar: 'الهاتف', en: 'Phone' },
  email: { ar: 'البريد الإلكتروني', en: 'Email' },
  address: { ar: 'العنوان', en: 'Address' },
  workingHours: { ar: 'ساعات العمل', en: 'Working Hours' },
  sendMessage: { ar: 'أرسل لنا رسالة', en: 'Send Us a Message' },
  sendMessageDesc: { ar: 'املأ النموذج وسنتواصل معك في أقرب وقت ممكن', en: 'Fill out the form and we will contact you as soon as possible' },
  yourName: { ar: 'الاسم', en: 'Name' },
  enterName: { ar: 'أدخل اسمك', en: 'Enter your name' },
  subject: { ar: 'الموضوع', en: 'Subject' },
  messageSubject: { ar: 'موضوع الرسالة', en: 'Message subject' },
  message: { ar: 'الرسالة', en: 'Message' },
  writeMessage: { ar: 'اكتب رسالتك هنا...', en: 'Write your message here...' },
  send: { ar: 'إرسال الرسالة', en: 'Send Message' },
  ourLocation: { ar: 'موقعنا', en: 'Our Location' },
  mainBranch: { ar: 'الفرع الرئيسي', en: 'Main Branch' },
  openInMaps: { ar: 'فتح في خرائط جوجل', en: 'Open in Google Maps' },
  faq: { ar: 'الأسئلة الشائعة', en: 'FAQ' },
  
  // About
  aboutUs: { ar: 'من نحن', en: 'About Us' },
  
  // Footer
  quickLinks: { ar: 'روابط سريعة', en: 'Quick Links' },
  ourServices: { ar: 'خدماتنا', en: 'Our Services' },
  weddingCakes: { ar: 'كيك الأعراس', en: 'Wedding Cakes' },
  occasionSweets: { ar: 'حلويات المناسبات', en: 'Occasion Sweets' },
  customOrders: { ar: 'طلبات مخصصة', en: 'Custom Orders' },
  connectWithUs: { ar: 'تواصل معنا', en: 'Connect With Us' },
  allRights: { ar: 'جميع الحقوق محفوظة', en: 'All Rights Reserved' },
  bakeryName: { ar: 'مخبز الجودية', en: 'Al-Joodia Bakery' },
  
  // Stats
  technicalSupport: { ar: 'دعم فني', en: 'Technical Support' },
  uptime: { ar: 'وقت التشغيل', en: 'Uptime' },
  
  // General
  viewMore: { ar: 'عرض المزيد', en: 'View More' },
  freeDelivery: { ar: 'توصيل مجاني', en: 'Free Delivery' },
  specialOccasions: { ar: 'خدمة المناسبات', en: 'Special Occasions' },
  
  // Services Menu
  servicesMenu: { ar: 'خدماتنا', en: 'Services' },
  weddingCakesDesc: { ar: 'كيك فاخر لمناسباتكم السعيدة', en: 'Luxury cakes for your happy occasions' },
  occasionSweetsDesc: { ar: 'حلويات متنوعة لجميع المناسبات', en: 'Variety of sweets for all occasions' },
  deliveryServiceDesc: { ar: 'توصيل سريع لباب منزلك', en: 'Fast delivery to your doorstep' },
  customOrdersDesc: { ar: 'تصميم حسب طلبك الخاص', en: 'Design according to your request' },
  
  // Custom Order Page
  customOrderTitle: { ar: 'اطلب كيكتك المخصصة', en: 'Order Your Custom Cake' },
  customOrderDesc: { ar: 'صمم كيكتك الخاصة بلمستك الشخصية', en: 'Design your own cake with your personal touch' },
  uploadImage: { ar: 'رفع صورة', en: 'Upload Image' },
  cakeText: { ar: 'نص على الكيك', en: 'Text on Cake' },
  selectFlavor: { ar: 'اختر النكهة', en: 'Select Flavor' },
  selectSize: { ar: 'اختر الحجم', en: 'Select Size' },
  addDecorations: { ar: 'إضافة زينة', en: 'Add Decorations' },
  submitOrder: { ar: 'إرسال الطلب', en: 'Submit Order' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'ar';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    const translation = translations[key];
    return translation ? translation[language] : key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
