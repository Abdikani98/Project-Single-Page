import { useState, useEffect } from 'react';
import { ShoppingCart, Laptop, Smartphone, Headphones, Keyboard } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from './Button';

export const ProductCard = ({ product }) => {
  // 1. Halkaan waxaan ku diyaarinay sawirro dhab ah oo ka shaqaynaya internet kasta oo la xiriira alaabtaada
  const getCustomImages = () => {
    const defaultImg = product.image || product.images?.[0];
    
    if (product.name.includes("MacBook") || product.name.includes("ElectroBook") || product.name.includes("OmniBook")) {
      return [
        defaultImg,
        "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=400", // MacBook open
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=400"  // MacBook keyboard
      ];
    }
    if (product.name.includes("iPhone") || product.name.includes("VibePhone")) {
      return [
        defaultImg,
        "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=400", // iPhone in hand
        "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=400"  // Smartphone screen
      ];
    }
    if (product.name.includes("Sony") || product.name.includes("SyncBuds") || product.name.includes("AeroLink")) {
      return [
        defaultImg,
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=400", // Audio setup
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=400"  // Headphones listener
      ];
    }
    if (product.name.includes("Keyboard") || product.name.includes("Apex")) {
      return [
        defaultImg,
        "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=400", // Gaming setup RGB
        "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=400"  // Mechanical keyboard
      ];
    }
    
    return [defaultImg, "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?q=80&w=400"];
  };

  const itemImages = getCustomImages();
  const [currentIdx, setCurrentIdx] = useState(0);

  // Saacaddu waxay isku rogeysaa sawirrada 3-dii ilbiriqsiba mar
  useEffect(() => {
    const rotateTimer = setInterval(() => {
      setCurrentIdx((prev) => (prev === itemImages.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(rotateTimer);
  }, [itemImages.length]);

  return (
    <div className={clsx(
      "group bg-white dark:bg-slate-900/40 rounded-3xl p-4 border border-slate-200 dark:border-slate-800/80 shadow-md transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-2",
      product.isFeatured && "ring-2 ring-blue-500/50"
    )}>
      
      {/* 🌟 IMAGE CONTAINER */}
      <div className="relative h-56 w-full rounded-2xl bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/50 overflow-hidden flex items-center justify-center">
        
        {itemImages[currentIdx] ? (
          <img 
            key={currentIdx} 
            src={itemImages[currentIdx]} 
            alt={product.name} 
            className="object-cover h-full w-full filter brightness-95 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 ease-in-out" 
          />
        ) : (
          // Haddii sawirada internetka ay ka daahaan soo bixitaanka, waxaa soo bixi doona Icon-kaan nadiifka ah
          <div className="text-slate-400 dark:text-slate-600">
            <Laptop size={48} />
          </div>
        )}

        {/* Dots Indicators */}
        <div className="absolute bottom-3 flex gap-1.5 z-10">
          {itemImages.map((_, index) => (
            <div 
              key={index} 
              className={clsx(
                "h-1.5 rounded-full transition-all duration-300",
                index === currentIdx ? "w-4 bg-blue-500" : "w-1.5 bg-slate-300 dark:bg-slate-600/60"
              )}
            />
          ))}
        </div>

        {/* Status Badge */}
        <span className={clsx(
          "absolute top-3 left-3 text-[10px] font-black px-2.5 py-1 rounded-lg text-white uppercase shadow-sm tracking-wider",
          product.status === 'new' ? 'bg-blue-500' : 'bg-rose-500'
        )}>
          {product.status}
        </span>
      </div>

      {/* 🌟 PRODUCT CONTENT (HALKAN WAA LAGA SAXAY MIDABADA QORAALKA) */}
      <div className="mt-5 flex flex-col justify-between">
        <div>
          {/* text-slate-900 (Light mode) iyo dark:text-white (Dark mode) */}
          <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300">
            {product.name}
          </h3>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {product.desc}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-base font-black text-slate-900 dark:text-white">${product.price}</span>
          <Button 
            variant="primary" 
            className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md active:scale-90" 
            disabled={product.status === 'out of stock'}
          >
            <ShoppingCart size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};