import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const Stats = () => {
  const { t } = useLanguage();

  const stats = [
    {
      icon: "🕐",
      number: "24/7",
      labelKey: 'technicalSupport'
    },
    {
      icon: "📈",
      number: "99.9%",
      labelKey: 'uptime'
    },
    {
      icon: "🏪",
      number: "+500",
      labelKey: 'sweetTypes'
    },
    {
      icon: "📋",
      number: "+15",
      labelKey: 'branchesInKSA'
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">{stat.icon}</span>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">{stat.number}</div>
              <div className="text-xs md:text-sm text-muted-foreground">{t(stat.labelKey)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
