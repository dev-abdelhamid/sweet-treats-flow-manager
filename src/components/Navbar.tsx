
import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-orange-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <ChefHat className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold text-gray-900">حلويات الأمل</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            <Link to="/" className="text-gray-700 hover:text-orange-500 transition-colors">الرئيسية</Link>
            <Link to="/products" className="text-gray-700 hover:text-orange-500 transition-colors">منتجاتنا</Link>
            <Link to="/branches" className="text-gray-700 hover:text-orange-500 transition-colors">فروعنا</Link>
            <Link to="/about" className="text-gray-700 hover:text-orange-500 transition-colors">من نحن</Link>
            <Link to="/contact" className="text-gray-700 hover:text-orange-500 transition-colors">اتصل بنا</Link>
          </div>

          <div className="flex items-center space-x-4 space-x-reverse">
            <Link 
              to="/login" 
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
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
