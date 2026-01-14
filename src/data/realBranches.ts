// بيانات الفروع الحقيقية
export interface RealBranch {
  id: string;
  name: string;
  nameEn: string;
  code: string;
  address: string;
  addressEn: string;
  city: string;
  cityEn: string;
  phone: string;
  email?: string;
  manager?: string;
  managerPhone?: string;
  isActive: boolean;
  isMain?: boolean;
  lat: number;
  lng: number;
  image: string;
  galleryImages: string[];
  workingHours: {
    weekdays: string;
    weekdaysEn: string;
    friday: string;
    fridayEn: string;
  };
  facilities: string[];
  facilitiesEn: string[];
  description: string;
  descriptionEn: string;
  rating: number;
  reviews: number;
}

export const realBranches: RealBranch[] = [
  {
    id: 'alassiyah',
    name: 'الاسياح',
    nameEn: 'Alassiyah',
    code: 'Alassiyah',
    address: 'خصيبة',
    addressEn: 'Khusaiba',
    city: 'الاسياح',
    cityEn: 'Alassiyah',
    phone: '0551173350',
    isActive: true,
    lat: 25.7167,
    lng: 45.5167,
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&h=400&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&h=400&fit=crop',
    ],
    workingHours: {
      weekdays: 'السبت - الخميس: 8 صباحاً - 11 مساءً',
      weekdaysEn: 'Sat - Thu: 8 AM - 11 PM',
      friday: 'الجمعة: 2 مساءً - 11 مساءً',
      fridayEn: 'Friday: 2 PM - 11 PM'
    },
    facilities: ['مواقف سيارات', 'واي فاي مجاني', 'خدمة التوصيل'],
    facilitiesEn: ['Parking', 'Free WiFi', 'Delivery Service'],
    description: 'فرع الاسياح يقدم أفضل الحلويات العربية والغربية بجودة عالية وخدمة متميزة',
    descriptionEn: 'Alassiyah branch offers the best Arabic and Western sweets with high quality and excellent service',
    rating: 4.8,
    reviews: 156
  },
  {
    id: 'alkabra',
    name: 'رياض الخبراء',
    nameEn: 'Alkabra',
    code: 'Alkabra',
    address: 'النهضة',
    addressEn: 'Al Nahda',
    city: 'الخبراء',
    cityEn: 'Al Khabra',
    phone: '0559798101',
    isActive: true,
    lat: 26.0833,
    lng: 43.8333,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop',
    ],
    workingHours: {
      weekdays: 'السبت - الخميس: 9 صباحاً - 11 مساءً',
      weekdaysEn: 'Sat - Thu: 9 AM - 11 PM',
      friday: 'الجمعة: 4 مساءً - 11 مساءً',
      fridayEn: 'Friday: 4 PM - 11 PM'
    },
    facilities: ['مواقف سيارات', 'تكييف مركزي', 'خدمة التغليف'],
    facilitiesEn: ['Parking', 'Central AC', 'Gift Wrapping'],
    description: 'فرع رياض الخبراء في حي النهضة الراقي، يوفر تشكيلة متنوعة من الحلويات',
    descriptionEn: 'Riyad Al Khabra branch in the upscale Al Nahda district, providing a diverse selection of sweets',
    rating: 4.7,
    reviews: 123
  },
  {
    id: 'alqawara',
    name: 'القوارة',
    nameEn: 'AlQawara',
    code: 'AlQawara',
    address: 'القوارة مول',
    addressEn: 'AlQawara Mall',
    city: 'القوارة',
    cityEn: 'Al Qawara',
    phone: '0550495255',
    isActive: true,
    lat: 25.9000,
    lng: 44.2000,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=400&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&h=400&fit=crop',
    ],
    workingHours: {
      weekdays: 'السبت - الخميس: 10 صباحاً - 12 مساءً',
      weekdaysEn: 'Sat - Thu: 10 AM - 12 AM',
      friday: 'الجمعة: 4 مساءً - 12 مساءً',
      fridayEn: 'Friday: 4 PM - 12 AM'
    },
    facilities: ['داخل المول', 'مواقف مجانية', 'منطقة جلوس'],
    facilitiesEn: ['Inside Mall', 'Free Parking', 'Seating Area'],
    description: 'فرع القوارة في قلب المول التجاري، موقع مميز وسهولة الوصول',
    descriptionEn: 'AlQawara branch in the heart of the commercial mall, a distinctive location with easy access',
    rating: 4.9,
    reviews: 198
  },
  {
    id: 'sales',
    name: 'المبيعات',
    nameEn: 'Sales',
    code: '02',
    address: 'بريدة',
    addressEn: 'Buraydah',
    city: 'بريدة',
    cityEn: 'Buraydah',
    phone: '0553810099',
    isActive: true,
    isMain: true,
    lat: 26.3260,
    lng: 43.9750,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&h=400&fit=crop',
    ],
    workingHours: {
      weekdays: 'السبت - الخميس: 8 صباحاً - 11 مساءً',
      weekdaysEn: 'Sat - Thu: 8 AM - 11 PM',
      friday: 'الجمعة: 2 مساءً - 11 مساءً',
      fridayEn: 'Friday: 2 PM - 11 PM'
    },
    facilities: ['مركز المبيعات الرئيسي', 'خدمة الجملة', 'التوصيل للفروع', 'مواقف واسعة'],
    facilitiesEn: ['Main Sales Center', 'Wholesale Service', 'Branch Delivery', 'Wide Parking'],
    description: 'مركز المبيعات الرئيسي في بريدة، يخدم جميع الفروع ومبيعات الجملة والموردين',
    descriptionEn: 'Main sales center in Buraydah, serving all branches and wholesale suppliers',
    rating: 4.9,
    reviews: 324
  }
];

export const getBranchById = (id: string): RealBranch | undefined => {
  return realBranches.find(b => b.id === id);
};

export const getActiveBranches = (): RealBranch[] => {
  return realBranches.filter(b => b.isActive);
};
