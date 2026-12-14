import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const selectorsInteractive =
  'a, button, [role="button"], input, textarea, select, .cursor-interactive';

// Only show the custom cursor on mouse devices that haven't asked for reduced motion.
const isCursorEnabled =
  !matchMedia('(pointer:coarse)').matches &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.3 });
  const ringY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.3 });
  const dotX  = useSpring(x, { stiffness: 420, damping: 28, mass: 0.18 });
  const dotY  = useSpring(y, { stiffness: 420, damping: 28, mass: 0.18 });

  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!isCursorEnabled) return;
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    const over  = (e) => setActive(!!e.target.closest(selectorsInteractive));
    const leave = () => setActive(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    window.addEventListener('mouseout', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      window.removeEventListener('mouseout', leave);
    };
  }, [x, y]);

  if (!isCursorEnabled) return null;

  const ringSize = active ? 44 : 24;
  const dotSize = active ? 8 : 4;

  return (
    <div className="fixed inset-0 z-[70] pointer-events-none hidden lg:block">
      {/* ring */}
      <motion.div
        style={{ left: ringX, top: ringY }}
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-orange-500"
        animate={{ width: ringSize, height: ringSize, opacity: active ? 1 : 0.7 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      />
      {/* dot */}
      <motion.div
        style={{ left: dotX, top: dotY }}
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500"
        animate={{ width: dotSize, height: dotSize }}
        transition={{ type: 'spring', stiffness: 480, damping: 28 }}
      />
    </div>
  );
}
