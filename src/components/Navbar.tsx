
import React from 'react';
import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';

const Navbar = () => {
  return (
    <nav className="bg-background/95 backdrop-blur-sm shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="الجودية" className="h-16 w-auto" />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">الرئيسية</Link>
            <Link to="/products" className="text-foreground hover:text-primary transition-colors font-medium">منتجاتنا</Link>
            <Link to="/branches" className="text-foreground hover:text-primary transition-colors font-medium">فروعنا</Link>
            <Link to="/about" className="text-foreground hover:text-primary transition-colors font-medium">من نحن</Link>
            <Link to="/contact" className="text-foreground hover:text-primary transition-colors font-medium">اتصل بنا</Link>
          </div>

          <div className="flex items-center space-x-4 space-x-reverse">
            <Link 
              to="/login" 
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:opacity-90 transition-all font-medium shadow-sm"
            >
              تسجيل الدخول
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
