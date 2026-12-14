import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { PAGE_ORDER } from '../pageTheme.js';

// Vim-style keyboard navigation (desktop only):
//   j / k   scroll down / up
//   h / l   previous / next page
//   gg / G  top / bottom of the page
// A small hint is shown until the first key press or until it's dismissed.

const SCROLL_STEP = 120;
const GG_TIMEOUT = 500; // ms window to catch the second "g" in "gg"
const HINT_STORAGE_KEY = 'vimHintDismissed';

function isTypingTarget(el) {
  if (!el) return false;
  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) || el.isContentEditable;
}

const isDesktopDevice = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export default function VimNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const lastGRef = useRef(0);
  const [isDesktop] = useState(isDesktopDevice);
  const [hintVisible, setHintVisible] = useState(
    () => isDesktop && !sessionStorage.getItem(HINT_STORAGE_KEY)
  );

  const dismissHint = () => {
    setHintVisible(false);
    sessionStorage.setItem(HINT_STORAGE_KEY, '1');
  };

  useEffect(() => {
    if (!isDesktop) return;

    // Go to the page `offset` steps away in PAGE_ORDER, wrapping around at both ends.
    const goToPage = (offset) => {
      const i = PAGE_ORDER.indexOf(pathname);
      if (i === -1) return;
      navigate(PAGE_ORDER[(i + offset + PAGE_ORDER.length) % PAGE_ORDER.length]);
    };

    const handleGKey = () => {
      const now = Date.now();
      if (now - lastGRef.current < GG_TIMEOUT) {
        window.scrollTo(0, 0);
        lastGRef.current = 0;
      } else {
        lastGRef.current = now;
      }
    };

    const actions = {
      j: () => window.scrollBy(0, SCROLL_STEP),
      k: () => window.scrollBy(0, -SCROLL_STEP),
      h: () => goToPage(-1),
      l: () => goToPage(1),
      g: handleGKey,
      G: () => window.scrollTo(0, document.body.scrollHeight),
    };

    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (isTypingTarget(e.target)) return;

      const action = actions[e.key];
      if (!action) return;
      action();
      dismissHint();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pathname, navigate, isDesktop]);

  if (!hintVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[60] flex items-center gap-2 bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-700 px-3 py-2 shadow-[3px_3px_0_0_theme(colors.orange.500)] text-xs">
      <span className="text-zinc-600 dark:text-zinc-300">
        <span className="font-bold text-orange-500">h j k l</span> se mueven como en vim{' '}
      </span>
      <button
        type="button"
        aria-label="Cerrar"
        onClick={dismissHint}
        className="text-zinc-400 hover:text-orange-500 transition-colors"
      >
        <X size={14} />
      </button>
    </div>
  );
}
