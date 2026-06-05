import { clsx } from 'clsx';

export const Button = ({ children, variant = 'primary', className, ...props }) => {
  return (
    <button
      className={clsx(
        'px-5 py-2.5 rounded-xl font-medium transition-all duration-200 outline-none focus:ring-2 focus:ring-offset-2 active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
        {
          'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500': variant === 'primary',
          'bg-slate-100 text-slate-800 hover:bg-slate-200 focus:ring-slate-400 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700': variant === 'secondary',
          'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-800 focus:ring-blue-400': variant === 'outline',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};