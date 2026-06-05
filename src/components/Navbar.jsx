import { useState } from 'react';
import { Menu, X, Sun, Moon, Laptop } from 'lucide-react';

export const Navbar = ({ darkMode, setDarkMode }) => {
  // 1. State-kan wuxuu maamulaa menu-ga mobile-ka (True = furan, False = xiran)
  const [isOpen, setIsOpen] = useState(false);

  return (
    // 'sticky top-0 z-50' waxay ka dhigaysaa inuu kor ku dhego markaad bogga hoos u dhigto
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      
      {/* 2. Container-ka weyn ee u kala bixiya walxaha geesaha (justify-between) */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* LOGO SECTION: Astaanta iyo Magaca */}
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 text-white rounded-xl">
            <Laptop size={20} />
          </div>
          <span className="text-xl font-bold text-slate-950 dark:text-white">E-Zone</span>
        </div>

        {/* DESKTOP MENU: Kani wuxuu ka muuqdaa KALIYA Computer-ka (hidden md:flex) */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#home" className="text-sm font-medium hover:text-blue-600 dark:text-slate-200">Home</a>
          <a href="#categories" className="text-sm font-medium hover:text-blue-600 dark:text-slate-200">Categories</a>
          <a href="#products" className="text-sm font-medium hover:text-blue-600 dark:text-slate-200">Products</a>
          <a href="#contact" className="text-sm font-medium hover:text-blue-600 dark:text-slate-200">Contact</a>
          
          {/* Badhanka Dark Mode */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-400"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* MOBILE BUTTONS: Badhamada u muuqda KALIYA Taleefanka (md:hidden) */}
        <div className="md:hidden flex items-center gap-2">
          {/* Dark Mode-ka Mobile-ka */}
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 text-slate-700 dark:text-amber-400">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {/* Badhanka Hamburger Menu-ga (Xir/Fur) */}
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-700 dark:text-white">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* 3. MOBILE DROPDOWN MENU: Wuxuu soo baxayaa kaliya marka 'isOpen' ay tahay True */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t dark:border-slate-800 px-4 py-3 flex flex-col gap-3">
          <a href="#home" onClick={() => setIsOpen(false)} className="block py-2 font-medium dark:text-slate-200">Home</a>
          <a href="#categories" onClick={() => setIsOpen(false)} className="block py-2 font-medium dark:text-slate-200">Categories</a>
          <a href="#products" onClick={() => setIsOpen(false)} className="block py-2 font-medium dark:text-slate-200">Products</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block py-2 font-medium dark:text-slate-200">Contact</a>
        </div>
      )}

    </nav>
  );
};