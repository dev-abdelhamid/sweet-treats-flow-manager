
import React from 'react';

const Features = () => {
  const features = [
    {
      title: "تخصصنا في أجود أنواع الحلويات",
      subtitle: "نقدم أفضل أنواع الكيك والتارت والحلويات الشرقية والغربية",
      items: [
        { icon: "🍰", name: "الكيك الفاخر", rating: "⭐⭐⭐⭐⭐", description: "تقييم ممتاز من العملاء" },
        { icon: "🧁", name: "الماكرون الفرنسي", rating: "⭐⭐⭐⭐⭐", description: "تقييم ممتاز من العملاء" },
        { icon: "🍑", name: "تارت الفواكه الطازجة", rating: "⭐⭐⭐⭐⭐", description: "تقييم ممتاز من العملاء" },
        { icon: "🍫", name: "كيك الشوكولاتة الفاخر", rating: "⭐⭐⭐⭐⭐", description: "تقييم ممتاز من العملاء" }
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {features.map((feature, index) => (
          <div key={index} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {feature.title}
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              {feature.subtitle}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {feature.items.map((item, itemIndex) => (
                <div key={itemIndex} className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-orange-200 transition-colors hover:shadow-lg">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>
                  <div className="text-orange-400 mb-2">{item.rating}</div>
                  <p className="text-sm text-teal-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
