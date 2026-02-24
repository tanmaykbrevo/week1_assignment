import { useState, useCallback } from 'react';

// Best Practice: rerender-lazy-state-init
// Pass a function to useState so `new Set()` is created ONCE on mount,
// not re-evaluated on every render call.
const createInitialState = () => new Set();

export function useAccordion() {
  const [openIds, setOpenIds] = useState(createInitialState);

  // Best Practice: rerender-functional-setstate
  // toggle() uses the functional form of setState (prev => ...).
  // This means toggle does NOT need to read `openIds` from the outer scope,
  // so its useCallback dependency array stays empty [].
  // Result: toggle is a STABLE reference — it never changes across renders.
  // If we had written: setOpenIds(new Set(openIds)) we'd need [openIds] as a dep,
  // and toggle would be recreated on every state change, causing child re-renders.
  const toggle = useCallback((id) => {
    setOpenIds((prev) => {
      // Best Practice: js-set-map-lookups
      // Use Set for O(1) has/add/delete instead of Array.includes (O(n)).
      // For large deeply-nested trees this makes a measurable difference.
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []); // stable forever — no deps needed thanks to functional setState

  // Best Practice: rerender-defer-reads
  // isOpen reads from openIds, so it correctly re-derives when openIds changes.
  // But toggle above does NOT read openIds — it only uses `prev` from the setter.
  // This separation means a component that ONLY receives toggle (e.g. a button)
  // will never re-render just because openIds changed.
  const isOpen = useCallback((id) => openIds.has(id), [openIds]);

  return { toggle, isOpen, openIds };
}
