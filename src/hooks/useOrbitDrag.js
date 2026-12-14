import { useCallback, useEffect, useRef, useState } from 'react';

// Lets a dot orbit around an element on a fixed-radius circle, and be dragged around it.
//
// Usage:
//   const { orbitRef, dotStyle, onPointerDown } = useOrbitDrag();
//   <div ref={orbitRef} className="relative">
//     <img ... />
//     <div onPointerDown={onPointerDown} style={dotStyle} className="absolute ..." />
//   </div>
const RING_OFFSET = 34; // px between the element's edge and the dot's orbit
const START_ANGLE = -45; // degrees. 0 = right, -90 = top

export default function useOrbitDrag() {
  const orbitRef = useRef(null);
  const draggingRef = useRef(false);
  const centerRef = useRef({ cx: 0, cy: 0 }); // orbit center, captured once per drag gesture
  const [angle, setAngle] = useState(START_ANGLE); // degrees
  const [radius, setRadius] = useState(0); // px

  // Keep the radius in sync with the element's size (it changes between breakpoints).
  useEffect(() => {
    const el = orbitRef.current;
    if (!el) return;
    const updateRadius = () => setRadius(el.getBoundingClientRect().width / 2 + RING_OFFSET);
    updateRadius();
    const observer = new ResizeObserver(updateRadius);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const updateAngleFromPointer = useCallback((clientX, clientY) => {
    const { cx, cy } = centerRef.current;
    setAngle((Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI);
  }, []);

  const onPointerDown = (e) => {
    const rect = orbitRef.current?.getBoundingClientRect();
    if (!rect) return;
    centerRef.current = { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2 };
    draggingRef.current = true;
    e.target.setPointerCapture?.(e.pointerId);
    updateAngleFromPointer(e.clientX, e.clientY);
  };

  useEffect(() => {
    const handleMove = (e) => {
      if (draggingRef.current) updateAngleFromPointer(e.clientX, e.clientY);
    };
    const handleUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [updateAngleFromPointer]);

  const rad = (angle * Math.PI) / 180;
  const dotStyle = {
    left: `calc(50% + ${radius * Math.cos(rad)}px)`,
    top: `calc(50% + ${radius * Math.sin(rad)}px)`,
    transform: 'translate(-50%, -50%)',
  };

  return { orbitRef, dotStyle, onPointerDown };
}
