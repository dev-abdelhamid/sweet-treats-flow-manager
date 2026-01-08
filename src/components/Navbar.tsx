import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, Cake, Gift, Truck, Sparkles, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCartStore } from '@/store/cartStore';
import CartSheet from '@/components/cart/CartSheet';
import logo from '@/assets/logo.png';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t, dir } = useLanguage();
  const { getItemCount } = useCartStore();
  const itemCount = getItemCount();

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const navLinks = [
    { to: '/', label: t('home') },
    { to: '/products', label: t('products') },
    { to: '/branches', label: t('branches') },
  ];

  const serviceLinks = [
    { 
      to: '/services/wedding-cakes', 
      label: t('weddingCakes'),
      icon: Cake,
      desc: language === 'ar' ? 'كيك فاخر لمناسباتكم' : 'Luxury cakes for occasions'
    },
    { 
      to: '/services/occasion-sweets', 
      label: t('occasionSweets'),
      icon: Gift,
      desc: language === 'ar' ? 'حلويات متنوعة' : 'Variety of sweets'
    },
    { 
      to: '/services/delivery', 
      label: t('deliveryService'),
      icon: Truck,
      desc: language === 'ar' ? 'توصيل سريع' : 'Fast delivery'
    },
    { 
      to: '/custom-order', 
      label: t('customOrders'),
      icon: Sparkles,
      desc: language === 'ar' ? 'تصميم خاص' : 'Custom design'
    },
  ];

  const endLinks = [
    { to: '/about', label: t('about') },
    { to: '/contact', label: t('contact') },
  ];

  return (
    <nav className="bg-background/95 backdrop-blur-sm shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="الجودية" className="h-12 md:h-14 w-auto" />
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.to}
                to={link.to} 
                className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-foreground/80 hover:text-primary transition-colors text-sm font-medium">
                  {language === 'ar' ? 'خدماتنا' : 'Services'}
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-64 p-2">
                {serviceLinks.map((service) => (
                  <DropdownMenuItem key={service.to} asChild>
                    <Link 
                      to={service.to}
                      className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-primary/5"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <service.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{service.label}</div>
                        <div className="text-xs text-muted-foreground">{service.desc}</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {endLinks.map((link) => (
              <Link 
                key={link.to}
                to={link.to} 
                className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Cart */}
            <CartSheet>
              <Button variant="outline" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-2 -end-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </CartSheet>

            {/* Custom Order CTA */}
            <Link to="/custom-order" className="hidden lg:block">
              <Button variant="outline" size="sm" className="gap-2 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground">
                <Sparkles className="h-4 w-4" />
                {language === 'ar' ? 'طلب خاص' : 'Custom Order'}
              </Button>
            </Link>

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-xs font-medium"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">{language === 'ar' ? 'EN' : 'عربي'}</span>
            </Button>

            {/* Login Button */}
            <Link to="/login">
              <Button size="sm" className="text-xs md:text-sm px-3 md:px-5">
                {t('login')}
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-4 py-2.5 text-foreground/80 hover:text-primary hover:bg-secondary/50 rounded-lg transition-colors text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              
              {/* Services Section */}
              <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">
                {language === 'ar' ? 'خدماتنا' : 'Our Services'}
              </div>
              {serviceLinks.map((service) => (
                <Link
                  key={service.to}
                  to={service.to}
                  className="px-4 py-2.5 flex items-center gap-3 text-foreground/80 hover:text-primary hover:bg-secondary/50 rounded-lg transition-colors text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  <service.icon className="h-4 w-4 text-primary" />
                  {service.label}
                </Link>
              ))}
              
              <div className="border-t border-border my-2" />
              
              {endLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-4 py-2.5 text-foreground/80 hover:text-primary hover:bg-secondary/50 rounded-lg transition-colors text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;