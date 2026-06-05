import { Star } from 'lucide-react';

export const TestimonialCard = ({ review }) => (
  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm">
    <div className="flex gap-1 text-amber-400 mb-3">
      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
    </div>
    <p className="text-sm text-slate-600 dark:text-slate-300 italic">"{review.comment}"</p>
    <div className="mt-4 flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-slate-700 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400">
        {review.name[0]}
      </div>
      <div>
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">{review.name}</h4>
        <p className="text-xs text-slate-400">{review.role}</p>
      </div>
    </div>
  </div>
);