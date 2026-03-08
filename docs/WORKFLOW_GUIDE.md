# نظام إدارة الجودية - دليل سير العمل والتشغيل الكامل

## 📋 جدول المحتويات
1. [هيكل الأقسام والربط بالمنتجات](#الأقسام)
2. [حسابات المستخدمين والصلاحيات](#الحسابات)
3. [سير العمل التشغيلي](#سير-العمل)
4. [الصفحات وأدوارها](#الصفحات)
5. [منطق الربط بين المكونات](#الربط)
6. [التحقق والاختبار](#التحقق)

---

## 🏭 الأقسام (Departments) {#الأقسام}

الأقسام مطابقة لقاعدة بيانات MongoDB الحقيقية:

| الكود | الاسم | الاسم الإنجليزي | الفئات المرتبطة |
|-------|--------|-----------------|----------------|
| `EAST` | نواشف | Eastern | نواشف، حلويات شرقية، بسكويت |
| `PAST` | معجنات | Pastries | معجنات، فطائر |
| `CAKE` | كيك وتورت | CAKE | كيك، تورت، حلويات غربية، طلبات مخصصة |
| `BAKE` | مخبوزات | Bakery | خبز، مخبوزات |

### ربط الأقسام بالمنتجات
```
الفئة (Category) → القسم (Department) → الشيف (Chef)
oriental/cookies → EAST (dept_eastern) → شيف النواشف
pastries → PAST (dept_pastries) → شيف المعجنات
cakes/western/custom → CAKE (dept_cakes) → شيف الكيك
bakery → BAKE (dept_bakery) → شيف المخبوزات
```

### فئات المنتجات (Product Categories)
| الفئة | الاسم | القسم |
|-------|--------|-------|
| `oriental` | نواشف وحلويات شرقية | EAST |
| `cookies` | بسكويت وكوكيز | EAST |
| `pastries` | معجنات | PAST |
| `cakes` | كيك وتورت | CAKE |
| `western` | حلويات غربية | CAKE |
| `custom` | طلبات مخصصة | CAKE |
| `bakery` | مخبوزات | BAKE |
| `seasonal` | موسمية | EAST |

---

## 👥 حسابات المستخدمين {#الحسابات}

كلمة المرور التجريبية لجميع الحسابات: **`123456`**

| الدور | البريد | اللوحة | الصلاحيات |
|-------|--------|--------|----------|
| الإدارة المركزية | admin@aljoudia.com | `/dashboard` | كل شيء |
| المدير الفني | technical@aljoudia.com | `/technical/dashboard` | مراجعة، اعتماد، إنتاج |
| شيف | chef@aljoudia.com | `/chef/dashboard` | تنفيذ الطلبات المعتمدة |
| مدير فرع | branch@aljoudia.com | `/branch/dashboard` | إدارة الفرع كاملة |
| كاشير | cashier@aljoudia.com | `/branch/dashboard` | نقاط البيع، المبيعات |
| مبيعات | sales@aljoudia.com | `/sales/portal` | طلبات جملة، عملاء |
| أمين مخزون | inventory@aljoudia.com | `/branch/dashboard` | مخزون الفرع فقط |

### آلية تسجيل الدخول
1. يختار المستخدم نوعه أو يدخل بريده مباشرة
2. يبحث النظام في `users[]` عن تطابق email + password + isActive
3. يحفظ الجلسة في Zustand store + localStorage
4. يوجه المستخدم للوحة حسب `role`
5. `ProtectedRoute` يمنع الوصول لصفحات غير مصرح بها

---

## 🔄 سير العمل التشغيلي {#سير-العمل}

### 1. دورة الطلب العادي (فرع → مصنع → فرع)
```
[مدير الفرع] إنشاء طلب → الحالة: pending
    ↓
[المدير الفني] مراجعة واعتماد → الحالة: approved
    ↓
[النظام] تعيين تلقائي للشيف حسب القسم → الحالة: assigned
    ↓
[الشيف] قبول المهمة → الحالة: accepted
    ↓
[الشيف] بدء التنفيذ → الحالة: in_progress
    ↓
[الشيف] إتمام التنفيذ → الحالة: completed
    ↓
[المدير الفني] مراجعة الجودة → الحالة: reviewed
    ↓
[التعبئة والشحن] التسليم → الحالة: delivered
    ↓
[النظام] تحديث المخزون تلقائياً (+ فرع، - مصنع)
```

### 2. دورة الطلب المخصص (عميل → فرع → إنتاج)
```
[العميل/الفرع] إنشاء طلب مخصص (كيك عيد ميلاد مثلاً)
    ↓
[المدير الفني] مراجعة وتسعير → اعتماد/تعديل/رفض
    ↓
[الشيف] تنفيذ بالمواصفات المطلوبة
    ↓
[المراجعة] فحص الجودة والتطابق
    ↓
[التسليم] توصيل للعميل/الفرع
```

### 3. دورة المخزون
```
[مصنع] إنتاج → تحديث مخزون المصنع (factoryInventory)
    ↓
[فرع] طلب تحويل مخزون → تقليل من المصنع + زيادة في الفرع
    ↓
[كاشير] بيع → تقليل مخزون الفرع (branchInventory)
    ↓
[النظام] تنبيه عند الحد الأدنى (minQuantity)
    ↓
[الموقع] إخفاء المنتج إذا المخزون < 10
```

### 4. التسعير المتعدد
```
المنتج الواحد له 3 أسعار:
├── سعر التجزئة (retail) → الموقع + العملاء المباشرين
├── سعر الفرع (internal) → الطلبات الداخلية بين الفروع والمصنع
└── سعر الجملة (wholesale) → عملاء الجملة
```

---

## 📄 الصفحات وأدوارها {#الصفحات}

### صفحات عامة (بدون تسجيل دخول)
| المسار | الوظيفة |
|--------|---------|
| `/` | الصفحة الرئيسية |
| `/products` | كتالوج المنتجات (يعرض فقط المفعلة + المتاحة للموقع) |
| `/products/:id` | تفاصيل المنتج |
| `/branches` | قائمة الفروع |
| `/branches/:id` | تفاصيل الفرع + منتجاته |
| `/custom-order` | طلب كيك مخصص |
| `/login` | تسجيل الدخول |
| `/wholesale-portal` | بوابة عملاء الجملة |

### لوحة الإدارة المركزية (admin)
| المسار | الوظيفة |
|--------|---------|
| `/dashboard` | لوحة المعلومات الرئيسية |
| `/admin/products` | إدارة المنتجات (عرض الكل + الحالة + المخزون) |
| `/admin/add-product` | إضافة منتج جديد (رفع صورة + تسعير متعدد) |
| `/admin/orders` | إدارة الطلبات |
| `/admin/branches` | إدارة الفروع |
| `/admin/chefs` | إدارة الشيفات |
| `/admin/departments` | إدارة الأقسام (EAST/PAST/CAKE/BAKE) |
| `/admin/factory-inventory` | مخزون المصنع |
| `/admin/production` | لوحة الإنتاج |
| `/admin/wholesale` | إدارة الجملة |
| `/admin/users` | إدارة المستخدمين |
| `/admin/settings` | الإعدادات |

### لوحة المدير الفني (technical)
| المسار | الوظيفة |
|--------|---------|
| `/technical/dashboard` | لوحة المدير الفني |
| `/technical/order-approval` | مراجعة واعتماد الطلبات |

### لوحة الشيف (chef)
| المسار | الوظيفة |
|--------|---------|
| `/chef/dashboard` | لوحة الشيف |
| `/chef/approved-orders` | الطلبات المعتمدة |
| `/chef/orders-in-progress` | الطلبات قيد التنفيذ |
| `/chef/completed-orders` | الطلبات المكتملة |
| `/chef/custom-orders` | الطلبات المخصصة |
| `/chef/inventory` | مخزون المواد الخام |

### لوحة الفرع (branch)
| المسار | الوظيفة | الأدوار |
|--------|---------|---------|
| `/branch/dashboard` | لوحة الفرع | الكل |
| `/branch/pos` | نقاط البيع | مدير + كاشير |
| `/branch/create-order` | إنشاء طلب للمصنع | مدير + مبيعات |
| `/branch/inventory` | مخزون الفرع | مدير + أمين مخزون |
| `/branch/daily-sales` | المبيعات اليومية | مدير + كاشير |
| `/branch/customers` | العملاء | مدير + كاشير + مبيعات |

### بوابة المبيعات (sales)
| المسار | الوظيفة |
|--------|---------|
| `/sales/portal` | بوابة المبيعات والجملة |

---

## 🔗 منطق الربط بين المكونات {#الربط}

### 1. منتجات المصنع → الموقع
```typescript
// useStoreProducts.ts → useWebsiteProducts()
initialProducts.filter(p => p.availableForWebsite && p.status === 'active')
// يعرض السعر التجزئة (pricing.retail)
// يخفي المنتج إذا مخزون المصنع < 10
```

### 2. منتجات المصنع → الفروع
```typescript
// useStoreProducts.ts → useBranchProducts(branchId)
initialProducts.filter(p => p.availableForBranches && p.status === 'active')
// يعرض السعر الداخلي (pricing.internal)
// يعرض مخزون الفرع الفعلي من branchInventory
```

### 3. منتجات المصنع → الجملة
```typescript
// useStoreProducts.ts → useWholesaleProducts()
initialProducts.filter(p => p.availableForWholesale && p.status === 'active')
// يعرض سعر الجملة (pricing.wholesale)
```

### 4. إضافة منتج جديد
```
صفحة إضافة المنتج (/admin/add-product):
├── رفع صورة → ضغط محلي → DataURL مؤقت (عند الربط: يرفع للسيرفر)
├── اختيار الفئة → ربط تلقائي بالقسم (EAST/PAST/CAKE/BAKE)
├── تسعير ثلاثي (تجزئة + فرع + جملة)
├── قنوات العرض (موقع + فروع + جملة)
└── حفظ → Zustand store → يظهر في كل القنوات المفعلة
```

### 5. معالجة الصور
```
[المستخدم] يرفع صورة (حتى 10MB)
    ↓
[imageUtils.ts] ضغط إلى 800×800 بجودة 70% → WebP/JPEG
    ↓
[حالياً] حفظ كـ DataURL في Zustand/localStorage
[مستقبلاً] رفع المضغوط للسيرفر → حفظ المسار في MongoDB
```

---

## ✅ التحقق والاختبار {#التحقق}

### قائمة فحص تسجيل الدخول
- [ ] admin@aljoudia.com → `/dashboard` ✓
- [ ] technical@aljoudia.com → `/technical/dashboard` ✓
- [ ] chef@aljoudia.com → `/chef/dashboard` ✓
- [ ] branch@aljoudia.com → `/branch/dashboard` ✓
- [ ] cashier@aljoudia.com → `/branch/dashboard` ✓
- [ ] sales@aljoudia.com → `/sales/portal` ✓
- [ ] inventory@aljoudia.com → `/branch/dashboard` ✓

### قائمة فحص المنتجات
- [ ] المنتجات تظهر في صفحة `/products` بسعر التجزئة
- [ ] المنتجات تظهر في الفرع بالسعر الداخلي
- [ ] المنتجات المضافة من `/admin/add-product` تظهر في `/admin/products`
- [ ] رفع صورة يعمل ويضغط تلقائياً
- [ ] اختيار الفئة يربط القسم تلقائياً

### قائمة فحص الأقسام
- [ ] 4 أقسام: نواشف، معجنات، كيك وتورت، مخبوزات
- [ ] كل قسم مرتبط بشيفاته
- [ ] كل منتج مرتبط بقسمه

### إعادة التهيئة
إذا ظهرت بيانات قديمة، امسح localStorage:
```javascript
localStorage.removeItem('aljoudia-store');
location.reload();
```

---

## 🏗️ البنية التقنية

```
src/
├── store/aljoudiaStore.ts     → المخزن المركزي (Zustand + persist)
├── data/
│   ├── products.ts            → المنتجات + الفئات + القوالب المخصصة
│   └── departments.ts         → الأقسام (EAST/PAST/CAKE/BAKE)
├── hooks/
│   └── useStoreProducts.ts    → ربط المنتجات بالموقع/الفروع/الجملة
├── utils/
│   └── imageUtils.ts          → ضغط ومعالجة الصور
├── components/
│   ├── ProtectedRoute.tsx     → حماية المسارات حسب الدور
│   └── DashboardLayout.tsx    → هيكل لوحات التحكم
└── pages/
    ├── admin/                 → صفحات الإدارة
    ├── technical/             → صفحات المدير الفني
    ├── chef/                  → صفحات الشيف
    ├── branch/                → صفحات الفرع
    ├── sales/                 → بوابة المبيعات
    └── wholesale/             → بوابة الجملة
```

---

*آخر تحديث: 2026-03-08*
