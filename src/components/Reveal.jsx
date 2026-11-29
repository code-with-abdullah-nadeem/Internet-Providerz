import { motion, useReducedMotion } from 'framer-motion';

/**
 * Scroll-triggered entrance wrapper respecting reduced-motion preferences.
 */
export function Reveal({ children, delay = 0, y = 24, className = '', once = true, ...rest }) {
  const shouldReduceMotion = useReducedMotion();
  const normalizedDelay = delay > 10 ? delay / 1000 : delay;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{ duration: 0.6, delay: normalizedDelay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
