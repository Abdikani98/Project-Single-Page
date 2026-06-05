import { Mail } from 'lucide-react';

export const NewsletterBox = () => {
  return (
    <section className="py-16 max-w-4xl mx-auto px-4 text-center">
      <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-md mx-auto relative z-10">
          <div className="w-12 h-12 mx-auto rounded-xl bg-blue-600/10 text-blue-500 flex items-center justify-center mb-4">
            <Mail size={22} />
          </div>
          <h3 className="text-2xl font-extrabold text-white tracking-tight">Unlock $20 on Your First Order</h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Join our exclusive inner circle. Get notified about stock drops, midnight secret sales, and developer gear updates.
          </p>
          
          <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex gap-2">
            <input 
              type="email" 
              required 
              placeholder="Enter your professional email" 
              className="w-full px-4 py-3 text-xs rounded-xl border border-slate-800 bg-slate-900 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-500"
            />
            <button type="submit" className="px-5 py-3 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all whitespace-nowrap shadow-md shadow-blue-600/10">
              Claim Reward
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};