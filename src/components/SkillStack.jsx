import React from 'react';
import { HoverLift } from './Reveal';
import { ACCENTS } from '../data/accents.js';

// A bundle of skills drawn as one box with a colored header (e.g. MERN).
export default function SkillStack({ label, items, accent }) {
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
              <p className="text-[10px] text-zinc-600 dark:text-zinc-300 text-center leading-tight">
                {/* Bold initial: it's the letter this item contributes to the stack's acronym (M-E-R-N). */}
                <span className="font-black text-zinc-900 dark:text-stone-50">{it.label[0]}</span>
                {it.label.slice(1)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </HoverLift>
  );
}
