
import React from 'react';

const Stats = () => {
  const stats = [
    {
      icon: "🕐",
      number: "24/7",
      label: "دعم فني",
      color: "bg-teal-500"
    },
    {
      icon: "📈",
      number: "99.9%",
      label: "وقت التشغيل",
      color: "bg-orange-500"
    },
    {
      icon: "🏪",
      number: "+500",
      label: "نوع حلويات",
      color: "bg-teal-500"
    },
    {
      icon: "📋",
      number: "+50",
      label: "فرع حلويات",
      color: "bg-orange-500"
    }
  ];

  return (
    <section className="py-16 bg-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`w-16 h-16 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
