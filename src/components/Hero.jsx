import { Button } from './Button';
import { ArrowRight, Sparkles, Star } from 'lucide-react';

export const Hero = () => (
  <section id="home" className="relative py-12 md:py-20 lg:py-24 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 px-4 overflow-hidden text-white">
    
    {/* 🌟 GADAL: XIDDIGO BADAN OO DHAQDHAQAAQAYA (STARRY NIGHT EFFECT) */}
    {/* Xiddigta 1aad */}
    <div className="absolute top-12 left-10 text-yellow-400/30 animate-pulse [animation-duration:2s] pointer-events-none">
      <Star size={92} className="fill-current" />
    </div>
    {/* Xiddigta 2aad */}
    <div className="absolute top-24 left-1/3 text-white/90 animate-ping [animation-duration:2s] pointer-events-none">
      <Sparkles size={56} />
    </div>
    {/* Xiddigta 3aad */}
    <div className="absolute bottom-16 left-[700px] text-blue-200/40 animate-pulse [animation-duration:2s] pointer-events-none">
      <Star size={54} className="fill-current" />
    </div>
    {/* Xiddigta 4aad */}
    <div className="absolute top-1/2 right-1/3 text-purple-400/30 animate-pulse [animation-duration:2.5s] pointer-events-none">
      <Sparkles size={90} />
    </div>
    {/* Xiddigta 5aad */}
    <div className="absolute top-8 right-16 text-yellow-300/30 animate-ping [animation-duration:5s] pointer-events-none">
      <Star size={10} className="fill-current" />
    </div>
    {/* Xiddigta 6aad */}
    <div className="absolute bottom-12 right-12 text-white/40 animate-pulse [animation-duration:1.5s] pointer-events-none">
      <Sparkles size={14} />
    </div>

    {/* ✨ NEON GLOWS BG (Nuruunka waaweyn ee gadaal ka garaacma) */}
    <div className="absolute top-[-20%] left-[-10%] w-[35rem] h-[35rem] bg-blue-600/10 rounded-full blur-[140px] animate-pulse duration-[8000ms]"></div>
    <div className="absolute bottom-[-10%] right-[-10%] w-[35rem] h-[35rem] bg-purple-600/10 rounded-full blur-[120px] animate-pulse duration-[6000ms]"></div>

    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
      
      {/* 📝 BIDIX: QORAALKA */}
      <div className="text-center lg:text-left lg:w-1/2 space-y-6">
        <span className="inline-flex items-center gap-1.5 bg-blue-900/50 text-blue-300 text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full animate-pulse shadow-sm border border-blue-500/30">
          <Sparkles size={12} className="text-amber-400 fill-amber-400" /> ⚡ Premium Tech Upgrade
        </span>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white">
          Elevate Your Tech Vibe <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
            With ElectroVibe.
          </span>
        </h1>
        
        <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
          Discover next-gen devices engineered for your creative, programming, and gaming lifestyles. High performance, premium finishes, and local delivery.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
          <Button variant="primary" className="flex items-center gap-2 group shadow-lg shadow-blue-500/20 active:scale-95 transition-all px-6 py-3 text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl">
            Explore Shop 
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
          <Button variant="secondary" className="border border-slate-700 hover:bg-slate-800 text-slate-300 transition-colors px-6 py-3 text-sm font-bold rounded-xl">
            Browse Categories
          </Button>
        </div>
      </div>

      {/* 🖼️ MIDIG: SAWIRKA CUSUB OO YAR (MAX-W-SM) OO HAWADA DHEX SABEYNAYA */}
      <div className="lg:w-1/2 w-full flex justify-center">
        <div className="relative animate-bounce [animation-duration:6s] ease-in-out w-full max-w-sm">
          
          {/* Neon Glow sawirka ka dambeeya */}
          <div className="absolute inset-4 bg-gradient-to-tr from-blue-500 to-purple-500 opacity-20 rounded-3xl blur-3xl animate-pulse duration-[4000ms]"></div>
          
          {/* 💻 SAWIRKA CUSUB: ElectroVibe Ecosystem Asset */}
          <img 
            src="https://res.cloudinary.com/dyvxdlyrr/image/upload/v1763564343/IOT_fkni9y.png" 
            alt="ElectroVibe Tech Ecosystem" 
            className="rounded-3xl shadow-2xl border border-slate-800 relative z-10 transform hover:scale-[1.03] hover:rotate-1 transition-all duration-700 ease-out object-cover w-full h-[280px] md:h-[340px]"
          />

          {/* Mini floating verified badge */}
          <div className="absolute -bottom-2 -left-4 bg-slate-900/90 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-slate-800 shadow-xl z-20 flex items-center gap-2.5 animate-pulse [animation-duration:4s]">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
            <span className="text-[11px] font-bold text-slate-200">Next-Gen Stock Active</span>
          </div>

        </div>
      </div>

    </div>
  </section>
);