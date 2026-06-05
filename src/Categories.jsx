import { Smartphone, Laptop, Headphones, Gamepad2 } from "lucide-react";
// ❌ KHALADKII HORE: import { SectionTitle } from "../components/SectionTitle";
// ✅ SAX: Hal dhibic kaliya ayaad u baahantahay sababtoo ah 'src' ayaad joogtaa
import { SectionTitle } from "./components/SectionTitle";

const CATS = [
  { name: 'Phones', count: '120+ Products', icon: Smartphone, color: 'bg-emerald-500' },
  { name: 'Laptops', count: '85+ Products', icon: Laptop, color: 'bg-blue-500' },
  { name: 'Accessories', count: '340+ Products', icon: Headphones, color: 'bg-purple-500' },
  { name: 'Gaming Devices', count: '60+ Products', icon: Gamepad2, color: 'bg-rose-500' },
];

export const Categories = () => (
  <section id="categories" className="py-16 max-w-7xl mx-auto px-4">
    <SectionTitle title="Browse by Category" subtitle="Find exactly what you need quickly" />
    
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {CATS.map((cat) => {
        const Icon = cat.icon;
        return (
          <div key={cat.name} className="group p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-all cursor-pointer">
            <div className={`w-12 h-12 rounded-xl ${cat.color} text-white flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform`}>
              <Icon size={24} />
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">{cat.name}</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{cat.count}</p>
          </div>
        );
      })}
    </div>
  </section>
);

export default Categories;