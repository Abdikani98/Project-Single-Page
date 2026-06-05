import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import {Features} from './components/Features'

// ✅ HALKAN AYAA LAGA SAXAY: Waxaa laga saaray qaansooyinkii curly-ga { } 
// si ay ula jaanqaadaan 'export default' ee ku jira faylashaada.
import Categories from './Categories';
import Products from './Products';
import Contact from './Contact';

// ✅ HALKANNA HIGGAADDA AYAA LAGA SAXAY: ProductCard (halkii ay ka ahayd ProdcutCard)
import { ProductCard } from './components/ProductCard';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans antialiased transition-colors duration-300">
        
        {/* Navbar component */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        
        {/* Qaybaha Bogga */}
        <main>
          <Hero />
          <Categories />
          <Products />
          <Contact />
        </main>

        {/* Footer */}
       <footer className="bg-slate-800 dark:bg-slate-950 text-slate-100 dark:text-slate-400 border-t border-slate-200 dark:border-slate-850 text-sm">
  {/* Qaybta Sare ee Footer-ka */}
  <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
    
    {/* Qaybta 1aad: Ku saabsan Dukaanka */}
    <div className="space-y-4">
      <h3 className="text-base font-bold text-slate-100 dark:text-white uppercase tracking-wider">
        🛒 E-Zone Electronics
      </h3>
      <p className="text-xs leading-relaxed">
        Halkaa ugu kalsoonida badan ee aad ka heli karto aaladaha tignoolajiyada ee ugu dambeeyay iyo agabka tayada sarreeya.
      </p>
    </div>

    {/* Qaybta 2aad: Alaabta (Products) */}
    <div className="space-y-3">
      <h4 className="text-xs font-black text-slate-100 dark:text-white uppercase tracking-wider">Alaabta</h4>
      <ul className="space-y-2 text-xs">
        <li><a href="#laptops" className="hover:text-blue-500 transition-colors">Laptops & PC</a></li>
        <li><a href="#phones" className="hover:text-blue-500 transition-colors">Smartphones</a></li>
        <li><a href="#accessories" className="hover:text-blue-500 transition-colors">Agabka Kale (Accessories)</a></li>
      </ul>
    </div>

    {/* Qaybta 3aad: Taageerada (Support) */}
    <div className="space-y-3">
      <h4 className="text-xs font-black text-slate-100 dark:text-white uppercase tracking-wider">Taageerada</h4>
      <ul className="space-y-2 text-xs">
        <li><a href="#contact" className="hover:text-blue-500 transition-colors">Nala Soo Xiriir</a></li>
        <li><a href="#faq" className="hover:text-blue-500 transition-colors">Su'aalaha Badanaa La Isweydiiyo</a></li>
        <li><a href="#shipping" className="hover:text-blue-500 transition-colors">Habka Gaarsiinta</a></li>
      </ul>
    </div>

    {/* Qaybta 4aad: Sharciga (Legal) */}
    <div className="space-y-3">
      <h4 className="text-xs font-black text-slate-100 dark:text-white uppercase tracking-wider">Shuruucda</h4>
      <ul className="space-y-2 text-xs">
        <li><a href="#privacy" className="hover:text-blue-500 transition-colors">Ilaalinta Xogta (Privacy Policy)</a></li>
        <li><a href="#terms" className="hover:text-blue-500 transition-colors">Shuruudaha Isticmaalka</a></li>
      </ul>
    </div>

  </div>

  {/* Qaybta Hoose ee Xuquuqda (Copyright) */}
  <div className="border-t border-slate-100 dark:border-slate-900 py-6 text-center text-xs text-slate-100 dark:text-slate-500">
    <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
      <p>© {new Date().getFullYear()} E-Zone Electronics. All rights reserved.</p>
      {/* <p className="text-[11px]">Built with React and Tailwind CSS</p> */}
    </div>
  </div>
</footer>
      </div>
    </div>
  );
}

export default App;