import React from 'react';
import { Reveal, HoverLift } from './Reveal';
import { skillGroups } from '../data/skills.jsx';

// Tailwind classes per accent color. Written out in full so Tailwind can detect them.
const ACCENTS = {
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

// Groups cycle through these accents in order.
const ACCENT_ORDER = ['orange', 'amber', 'periwinkle', 'navy'];

function SkillChip({ Icon, label, Custom, accent = 'orange' }) {
  const isValidIcon = typeof Icon === 'function';
  return (
    <HoverLift>
      <div className={`flex flex-col items-center gap-1.5 rounded-none px-3 py-3 bg-white dark:bg-zinc-900 border-2 border-stone-200 dark:border-zinc-700
                      ${ACCENTS[accent].chipHover} transition-all w-20 cursor-default`}>
        {isValidIcon ? (
          <Icon className="h-7 w-7 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
        ) : Custom ? (
          Custom
        ) : (
          <div className="h-7 w-7 rounded-none grid place-items-center text-xs bg-stone-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
            {label?.[0] ?? '?'}
          </div>
        )}
        <p className="text-xs text-zinc-600 dark:text-zinc-300 text-center leading-tight">{label}</p>
      </div>
    </HoverLift>
  );
}

function SkillStack({ label, items, accent }) {
  return (
    <HoverLift>
      <div className={`flex flex-col border-2 ${ACCENTS[accent].border} cursor-default`}>
        <div className={`px-2 py-1 text-[10px] font-black uppercase tracking-widest text-white ${ACCENTS[accent].headerBg}`}>
          {label}
        </div>
        <div className="flex flex-wrap gap-2 p-2 bg-white dark:bg-zinc-900">
          {items.map((it) => (
            <div
              key={it.label}
              className={`flex flex-col items-center gap-1 rounded-none px-2 py-2 border ${ACCENTS[accent].border} w-16`}
            >
              <it.Icon className="h-5 w-5 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
              <p className="text-[10px] text-zinc-600 dark:text-zinc-300 text-center leading-tight">{it.label}</p>
            </div>
          ))}
        </div>
      </div>
    </HoverLift>
  );
}

function SkillGroup({ category, items, stacks, accent }) {
  return (
    <Reveal>
      <div className="flex flex-col sm:flex-row sm:items-start gap-4 py-6 border-b border-stone-200 dark:border-zinc-800 last:border-0">
        <span className="eyebrow-bracket text-xs font-bold uppercase tracking-widest text-periwinkle-600 dark:text-periwinkle-400 sm:w-40 flex-shrink-0 pt-2">
          {category}
        </span>
        <div className="flex flex-wrap items-start gap-3">
          {items.map((it) => (
            <SkillChip key={it.label} accent={accent} {...it} />
          ))}
          {(stacks ?? []).map((s) => (
            <SkillStack key={s.label} {...s} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <div>
      {skillGroups.map((g, i) => (
        <SkillGroup key={g.category} {...g} accent={ACCENT_ORDER[i % ACCENT_ORDER.length]} />
      ))}
    </div>
  );
}
