import { ShieldCheck, Truck, Headphones, RotateCcw } from 'lucide-react';

export const Features = () => {
  const feats = [
    { icon: Truck, title: "Free Express Shipping", desc: "Free delivery for all orders over $150 anywhere in the country." },
    { icon: ShieldCheck, title: "Secure Payments", desc: "100% protected SSL encrypted payments with top banking security." },
    { icon: Headphones, title: "24/7 Premium Support", desc: "Our dedicated technical agents are online around the clock." },
    { icon: RotateCcw, title: "30-Day Money Back", desc: "Not satisfied? Return it within 30 days for a full hassle-free refund." }
  ];

  return (
    <section className="py-12 bg-slate-900/40 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
        {feats.map((f, i) => {
          const Icon = f.icon;
          return (
            <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <div className="p-3 bg-blue-600/10 text-blue-500 rounded-xl">
                <Icon size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{f.title}</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};