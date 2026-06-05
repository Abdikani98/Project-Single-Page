export const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-10 text-center md:text-left">
    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
      {title}
    </h2>
    {subtitle && <p className="mt-2 text-sm md:text-base text-slate-500 dark:text-slate-400">{subtitle}</p>}
    <div className="mt-3 h-1 w-16 bg-blue-600 rounded-full mx-auto md:mx-0"></div>
  </div>
);