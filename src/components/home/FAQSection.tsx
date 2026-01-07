import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

const FAQSection = () => {
  const { language } = useLanguage();

  const faqs = language === 'ar' ? [
    {
      question: 'ما هي أنواع الحلويات التي تقدمها الجودية؟',
      answer: 'نقدم تشكيلة واسعة من الحلويات تشمل: الكيك بجميع أنواعه (كيك الزفاف، كيك أعياد الميلاد، كيك المناسبات)، الحلويات الشرقية الفاخرة (البقلاوة، الكنافة، البسبوسة)، الشوكولاتة الفاخرة، المعجنات الطازجة، والحلويات الغربية المميزة. جميع منتجاتنا مصنوعة من أجود المكونات الطبيعية.',
    },
    {
      question: 'كيف يمكنني طلب كيك مخصص؟',
      answer: 'يمكنك طلب كيك مخصص من خلال صفحة "الطلبات الخاصة" على موقعنا، حيث يمكنك اختيار نوع الكيك، الحجم، النكهة، الزينة، وإضافة صورة أو نص مخصص. سيتواصل معك فريقنا لتأكيد التفاصيل. كما يمكنك زيارة أي من فروعنا أو التواصل معنا عبر الهاتف.',
    },
    {
      question: 'ما هي مناطق التوصيل المتاحة؟',
      answer: 'نوفر خدمة التوصيل لجميع مناطق المملكة العربية السعودية. تشمل خدماتنا: التوصيل السريع في الرياض وجدة والدمام (خلال ساعتين)، التوصيل في نفس اليوم للمدن الرئيسية، والتوصيل خلال 24-48 ساعة للمناطق الأخرى. رسوم التوصيل تختلف حسب المنطقة.',
    },
    {
      question: 'ما هي ساعات العمل في فروع الجودية؟',
      answer: 'تعمل فروعنا يومياً من الساعة 8 صباحاً حتى 12 منتصف الليل. في رمضان المبارك والمناسبات الخاصة، قد تتغير ساعات العمل. يمكنك زيارة صفحة "الفروع" لمعرفة ساعات عمل كل فرع بالتفصيل.',
    },
    {
      question: 'هل تقدمون خدمات للمناسبات والحفلات؟',
      answer: 'نعم، نقدم خدمات متكاملة للمناسبات تشمل: تجهيزات حفلات الزفاف والخطوبة، كيك وحلويات أعياد الميلاد، تجهيزات الأفراح والمناسبات الكبيرة، خدمة الكيترينج للشركات والفعاليات. تواصل معنا للحصول على عرض سعر مخصص.',
    },
    {
      question: 'ما هي سياسة الإرجاع والاستبدال؟',
      answer: 'رضا عملائنا هو أولويتنا. في حالة وجود أي مشكلة في المنتج، يرجى التواصل معنا خلال 24 ساعة من الاستلام. نوفر خيارات الاستبدال أو استرداد المبلغ حسب الحالة. الحلويات الطازجة غير قابلة للإرجاع إلا في حالة وجود عيب.',
    },
    {
      question: 'كم يستغرق تحضير الكيك المخصص؟',
      answer: 'يختلف وقت التحضير حسب نوع وحجم الكيك: الكيك البسيط (24-48 ساعة)، كيك المناسبات المتوسط (2-3 أيام)، كيك الزفاف والتصاميم المعقدة (3-7 أيام). ننصح بالحجز المسبق للمناسبات المهمة.',
    },
    {
      question: 'هل منتجاتكم مناسبة لأصحاب الحساسية؟',
      answer: 'نحرص على توفير خيارات متنوعة تناسب الجميع. لدينا منتجات خالية من الجلوتين، منتجات للسكري (بسكر ستيفيا)، وخيارات نباتية. يرجى إبلاغنا عند الطلب بأي حساسية غذائية لضمان سلامتك.',
    },
  ] : [
    {
      question: 'What types of sweets does Al-Joudia offer?',
      answer: 'We offer a wide variety of sweets including: all types of cakes (wedding cakes, birthday cakes, occasion cakes), premium Oriental sweets (baklava, kunafa, basbousa), luxury chocolates, fresh pastries, and distinctive Western desserts. All our products are made from the finest natural ingredients.',
    },
    {
      question: 'How can I order a custom cake?',
      answer: 'You can order a custom cake through our "Custom Orders" page, where you can choose the cake type, size, flavor, decorations, and add a custom photo or text. Our team will contact you to confirm the details. You can also visit any of our branches or contact us by phone.',
    },
    {
      question: 'What delivery areas are available?',
      answer: 'We provide delivery service to all regions of Saudi Arabia. Our services include: express delivery in Riyadh, Jeddah, and Dammam (within 2 hours), same-day delivery for major cities, and 24-48 hour delivery for other regions. Delivery fees vary by location.',
    },
    {
      question: 'What are Al-Joudia branches working hours?',
      answer: 'Our branches operate daily from 8 AM to 12 midnight. During Ramadan and special occasions, working hours may change. Visit our "Branches" page to see detailed working hours for each branch.',
    },
    {
      question: 'Do you provide services for events and parties?',
      answer: 'Yes, we provide comprehensive event services including: wedding and engagement preparations, birthday cakes and sweets, large celebration preparations, catering services for companies and events. Contact us for a customized quote.',
    },
    {
      question: 'What is the return and exchange policy?',
      answer: 'Customer satisfaction is our priority. If there is any issue with the product, please contact us within 24 hours of receipt. We offer exchange or refund options depending on the case. Fresh sweets are non-returnable unless defective.',
    },
    {
      question: 'How long does custom cake preparation take?',
      answer: 'Preparation time varies by type and size: simple cakes (24-48 hours), medium occasion cakes (2-3 days), wedding cakes and complex designs (3-7 days). We recommend booking in advance for important occasions.',
    },
    {
      question: 'Are your products suitable for allergy sufferers?',
      answer: 'We ensure diverse options for everyone. We have gluten-free products, diabetic-friendly products (with stevia), and vegan options. Please inform us when ordering about any food allergies to ensure your safety.',
    },
  ];

  // JSON-LD Schema for FAQ (SEO)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="py-16 bg-gradient-to-b from-background to-secondary/20">
      {/* SEO JSON-LD */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <HelpCircle className="w-3 h-3 me-1" />
            {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'أسئلة متكررة' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'إجابات على أكثر الأسئلة شيوعاً من عملائنا الكرام'
              : 'Answers to the most common questions from our valued customers'}
          </p>
        </div>

        <Card className="border-border/50 mb-8">
          <CardContent className="p-6">
            <Accordion type="single" collapsible className="space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border border-border/50 rounded-lg px-4 data-[state=open]:bg-secondary/20"
                >
                  <AccordionTrigger className="text-start hover:no-underline py-4">
                    <span className="font-medium text-foreground">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Contact CTA */}
        <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
          <CardContent className="p-6 text-center">
            <h3 className="font-semibold text-foreground mb-2">
              {language === 'ar' ? 'لم تجد إجابة لسؤالك؟' : "Didn't find an answer to your question?"}
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              {language === 'ar' 
                ? 'تواصل معنا مباشرة وسنسعد بمساعدتك'
                : 'Contact us directly and we will be happy to help you'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact">
                <Button className="gap-2">
                  <MessageCircle className="w-4 h-4" />
                  {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Button>
              </Link>
              <Button variant="outline" className="gap-2">
                <Phone className="w-4 h-4" />
                920000000
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FAQSection;
