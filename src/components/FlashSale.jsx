import { Zap, ArrowRight } from 'lucide-react';

export const FlashSale = () => {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 p-8 md:p-12 shadow-2xl border border-purple-500/20">
        
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 uppercase tracking-wider">
              <Zap size={12} className="fill-current" /> Flash Offer
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-4 tracking-tight">
              Weekend Gaming Frenzy!<br />Up to <span className="text-amber-400">40% OFF</span>
            </h2>
            <p className="text-slate-300 text-sm mt-3 max-w-md leading-relaxed">
              Upgrade your rig with elite gaming gear. Offers valid until Sunday midnight or until stock lasts!
            </p>
            
            {/* Timer boxes */}
            <div className="flex gap-3 mt-6">
              {[ {t:'08', l:'Hrs'}, {t:'42', l:'Min'}, {t:'19', l:'Sec'} ].map((time, idx) => (
                <div key={idx} className="flex flex-col items-center bg-slate-950/60 border border-slate-800 rounded-xl p-3 min-w-[64px]">
                  <span className="text-xl font-black text-white tracking-tight">{time.t}</span>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-0.5">{time.l}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex lg:justify-end">
            <div className="bg-slate-950/40 backdrop-blur-md p-6 rounded-2xl border border-white/5 max-w-sm w-full">
              <img 
                src="https://images.unsplash.com/photo-1600861195091-690c92f1d2cc?q=80&w=400" 
                alt="Gaming Rig" 
                className="w-full h-40 object-cover rounded-xl shadow-md"
              />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">Apex Pro Flight Simulator</h4>
                  <p className="text-xs text-amber-400 font-black mt-1">$499.00 <span className="text-slate-500 font-normal line-through text-[11px]">$799.00</span></p>
                </div>
                <button className="p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-600/20">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};