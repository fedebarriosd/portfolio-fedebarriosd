import React from 'react';
import { Reveal } from './Reveal.jsx';

// Page title with its "[ 04 ]" section number. `accent` is the Tailwind text color class for the number.
export default function PageHeader({ number, title, accent, className = 'mb-12' }) {
  return (
    <Reveal>
      <div className={`flex items-baseline gap-4 ${className}`}>
        <span className={`eyebrow-bracket ${accent} font-bold text-sm uppercase tracking-widest`}>{number}</span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight">{title}</h1>
      </div>
    </Reveal>
  );
}
