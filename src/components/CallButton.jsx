/**
 * Pill-shaped tel: call-to-action anchor button matching the original site styling.
 */
export function CallButton({ href, className = '', children }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] transition-transform duration-200 ease-out active:scale-[0.98] ${className}`}
    >
      {children}
    </a>
  );
}
