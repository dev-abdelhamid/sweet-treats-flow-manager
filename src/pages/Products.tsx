
import React from 'react';
import Navbar from '@/components/Navbar';

const Products = () => {
  const products = [
    {
      id: 1,
      name: 'كيك الشوكولاتة الفاخر',
      description: 'كيك رطب بالشوكولاتة الفاخرة مع كريمة الزبدة الطبيعية',
      price: '45 ر.س',
      image: '🍫',
      category: 'كيك'
    },
    {
      id: 2,
      name: 'تارت الفراولة الطازجة',
      description: 'تارت محشو بكريمة الفانيليا والفراولة الطازجة',
      price: '35 ر.س',
      image: '🍓',
      category: 'تارت'
    },
    {
      id: 3,
      name: 'ماكرون ملون متنوع',
      description: 'ماكرون فرنسي أصلي بنكهات متنوعة وألوان زاهية',
      price: '55 ر.س',
      image: '🌈',
      category: 'ماكرون'
    },
    {
      id: 4,
      name: 'كيك الفانيليا الكلاسيكي',
      description: 'كيك الفانيليا الطبيعية مع كريمة الزبدة الفاخرة',
      price: '40 ر.س',
      image: '🍰',
      category: 'كيك'
    },
    {
      id: 5,
      name: 'تارت التوت البري',
      description: 'تارت محشو بكريمة الليمون والتوت البري الطازج',
      price: '38 ر.س',
      image: '🫐',
      category: 'تارت'
    },
    {
      id: 6,
      name: 'كب كيك الشوكولاتة',
      description: 'كب كيك صغير بالشوكولاتة مع تزيين كريمي رائع',
      price: '25 ر.س',
      image: '🧁',
      category: 'كب كيك'
    }
  ];

  const categories = ['الكل', 'كيك', 'تارت', 'ماكرون', 'كب كيك'];
  const [selectedCategory, setSelectedCategory] = React.useState('الكل');

  const filteredProducts = selectedCategory === 'الكل' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">منتجاتنا المميزة</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            اكتشف مجموعة واسعة من أجود أنواع الحلويات والكيك المصنوعة بعناية فائقة
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2 space-x-reverse bg-white rounded-lg p-2 shadow-sm">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-600 hover:text-orange-500'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-8 text-center">
                <div className="text-6xl mb-4">{product.image}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-500">{product.price}</span>
                  <button className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors">
                    اطلب الآن
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
