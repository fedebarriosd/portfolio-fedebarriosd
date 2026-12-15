// Tailwind classes per accent color. Written out in full so Tailwind can detect them.
// Shared by the Skills page and anything that reuses its stack boxes (e.g. Projects).
export const ACCENTS = {
  orange: {
    chipHover: 'hover:border-orange-400 hover:shadow-[3px_3px_0_0_theme(colors.orange.500)]',
    headerBg: 'bg-orange-500',
    border: 'border-orange-400 dark:border-orange-500',
  },
  amber: {
    chipHover: 'hover:border-amber-400 hover:shadow-[3px_3px_0_0_theme(colors.amber.500)]',
    headerBg: 'bg-amber-500',
    border: 'border-amber-400 dark:border-amber-500',
  },
  periwinkle: {
    chipHover: 'hover:border-periwinkle-400 hover:shadow-[3px_3px_0_0_theme(colors.periwinkle.500)]',
    headerBg: 'bg-periwinkle-500',
    border: 'border-periwinkle-400 dark:border-periwinkle-500',
  },
  navy: {
    chipHover: 'hover:border-navy-400 hover:shadow-[3px_3px_0_0_theme(colors.navy.500)]',
    headerBg: 'bg-navy-600',
    border: 'border-navy-400 dark:border-navy-500',
  },
};
