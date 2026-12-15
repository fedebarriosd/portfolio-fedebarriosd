import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import SkillStack from './SkillStack';
import { ACCENTS } from '../data/accents.js';

// A tag that looks like the header of a stack box on the Skills page.
// On hover/focus it shows the full box (same component as Skills) in a portal,
// so neither the card's overflow nor its stacking context can clip it.
export default function StackTag({ stack }) {
  const ref = useRef(null);
  const [rect, setRect] = useState(null);
  const accent = ACCENTS[stack.accent];

  const show = () => setRect(ref.current.getBoundingClientRect());
  const hide = () => setRect(null);

  // A fixed popover would drift from its tag while scrolling.
  useEffect(() => {
    if (!rect) return;
    window.addEventListener('scroll', hide, true);
    return () => window.removeEventListener('scroll', hide, true);
  }, [rect]);

  const names = stack.items.map((it) => it.label).join(', ');
  let popStyle = null;
  if (rect) {
    const below = rect.bottom + 140 < window.innerHeight;
    popStyle = {
      position: 'fixed',
      left: Math.max(8, Math.min(rect.left, window.innerWidth - 312)),
      ...(below ? { top: rect.bottom + 6 } : { bottom: window.innerHeight - rect.top + 6 }),
      zIndex: 60,
      pointerEvents: 'none',
    };
  }

  return (
    <>
      <span
        ref={ref}
        tabIndex={0}
        aria-label={`${stack.label}: ${names}`}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        className={`text-[10px] px-2 py-1 rounded-none font-black uppercase tracking-widest text-white cursor-default
          border ${accent.border} ${accent.headerBg}`}
      >
        {stack.label}
      </span>
      {rect &&
        createPortal(
          <motion.div
            style={popStyle}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.12 }}
          >
            <SkillStack {...stack} />
          </motion.div>,
          document.body,
        )}
    </>
  );
}
