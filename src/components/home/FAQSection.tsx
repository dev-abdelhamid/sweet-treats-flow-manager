import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { HelpCircle, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const FAQSection = () => {
  const { language } = useLanguage();

  const faqs = language === 'ar' ? [
    {
      question: 'ما هي أنواع الحلويات المتوفرة لديكم؟',
      answer: 'نوفر مجموعة واسعة من الحلويات تشمل: الحلويات الشرقية التقليدية (بقلاوة، كنافة، معمول)، الكيكات بجميع أنواعها (عيد ميلاد، زفاف، تخرج)، الشوكولاتة الفاخرة، والمعجنات الطازجة.'
    },
    {
      question: 'هل تقدمون خدمة التوصيل؟',
      answer: 'نعم، نوفر خدمة توصيل لجميع مناطق المملكة العربية السعودية. التوصيل مجاني للطلبات فوق 200 ريال داخل منطقة القصيم، ونوفر أيضاً خدمة التوصيل السريع خلال ساعة واحدة.'
    },
    {
      question: 'كيف يمكنني طلب كيك مخصص؟',
      answer: 'يمكنك طلب كيك مخصص من خلال صفحة الطلبات الخاصة على موقعنا. اختر التصميم والحجم والنكهة، أضف صورتك أو نص خاص، وسنصنع لك كيك أحلامك. ننصح بالطلب قبل 48 ساعة على الأقل.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'نقبل جميع طرق الدفع: الدفع عند الاستلام، بطاقات الائتمان (فيزا، ماستركارد)، مدى، Apple Pay، وتحويل بنكي. جميع المعاملات مشفرة وآمنة.'
    },
    {
      question: 'هل منتجاتكم طازجة؟',
      answer: 'نعم، جميع منتجاتنا طازجة 100% ومصنوعة يومياً من أجود المكونات الطبيعية. نحن لا نستخدم أي مواد حافظة، ونضمن جودة وطعم لا مثيل له.'
    },
    {
      question: 'هل يمكن إلغاء أو تعديل الطلب؟',
      answer: 'يمكن إلغاء أو تعديل الطلب خلال ساعتين من وقت الطلب. للطلبات الخاصة والكيكات المخصصة، يجب الإلغاء قبل 24 ساعة من موعد التسليم.'
    },
    {
      question: 'كم عدد فروعكم في السعودية؟',
      answer: 'لدينا 12 فرعاً في منطقة القصيم والمناطق المجاورة، تشمل: بريدة، عنيزة، الرس، البكيرية، الزلفي، المجمعة، وغيرها. يمكنك زيارة أقرب فرع إليك.'
    },
    {
      question: 'ما هي سياسة الإرجاع والاستبدال؟',
      answer: 'نضمن رضاك التام. إذا لم تكن راضياً عن المنتج، يمكنك إرجاعه خلال 24 ساعة من الاستلام مع الحفاظ على حالته الأصلية. سنقوم بالاستبدال أو رد المبلغ كاملاً.'
    }
  ] : [
    {
      question: 'What types of sweets do you offer?',
      answer: 'We offer a wide variety of sweets including: traditional Oriental sweets (Baklava, Kunafa, Maamoul), all types of cakes (birthday, wedding, graduation), premium chocolates, and fresh pastries.'
    },
    {
      question: 'Do you provide delivery service?',
      answer: 'Yes, we provide delivery to all regions of Saudi Arabia. Delivery is free for orders over 200 SAR in Qassim region, and we also offer express delivery within one hour.'
    },
    {
      question: 'How can I order a custom cake?',
      answer: 'You can order a custom cake through the custom orders page on our website. Choose the design, size, and flavor, add your photo or special text, and we will create your dream cake. We recommend ordering at least 48 hours in advance.'
    },
    {
      question: 'What payment methods are available?',
      answer: 'We accept all payment methods: Cash on delivery, credit cards (Visa, Mastercard), Mada, Apple Pay, and bank transfer. All transactions are encrypted and secure.'
    },
    {
      question: 'Are your products fresh?',
      answer: 'Yes, all our products are 100% fresh and made daily from the finest natural ingredients. We do not use any preservatives, and we guarantee unmatched quality and taste.'
    },
    {
      question: 'Can I cancel or modify my order?',
      answer: 'You can cancel or modify the order within two hours of placing it. For custom orders and cakes, cancellation must be made 24 hours before the delivery date.'
    },
    {
      question: 'How many branches do you have in Saudi Arabia?',
      answer: 'We have 12 branches in Qassim region and surrounding areas, including: Buraidah, Unaizah, Ar Rass, Al Bukayriyah, Az Zulfi, Al Majmaah, and more. You can visit the nearest branch to you.'
    },
    {
      question: 'What is your return and exchange policy?',
      answer: 'We guarantee your complete satisfaction. If you are not satisfied with the product, you can return it within 24 hours of receipt while maintaining its original condition. We will replace or refund the full amount.'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <HelpCircle className="w-3 h-3 me-1" />
            {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'أسئلة يتكرر طرحها' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-muted-foreground">
            {language === 'ar' 
              ? 'إجابات على أكثر الأسئلة شيوعاً من عملائنا'
              : 'Answers to the most common questions from our customers'
            }
          </p>
        </div>

        <Card className="border-border/50">
          <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-start hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <div className="text-center mt-8">
          <p className="text-muted-foreground mb-4">
            {language === 'ar' ? 'لم تجد إجابة سؤالك؟' : "Didn't find your answer?"}
          </p>
          <Link to="/contact">
            <Button variant="outline" className="gap-2">
              <MessageCircle className="w-4 h-4" />
              {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
