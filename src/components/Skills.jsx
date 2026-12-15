import React from 'react';
import { Reveal, HoverLift } from './Reveal';
import SkillStack from './SkillStack';
import { skillGroups } from '../data/skills.jsx';
import { ACCENTS } from '../data/accents.js';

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
