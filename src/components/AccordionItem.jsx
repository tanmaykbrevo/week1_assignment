import { memo } from 'react';

// Best Practice: rendering-hoist-jsx
// This SVG never changes — it has NO dependency on props or state.
// Defined OUTSIDE the component so React never re-creates this object on renders.
// If placed inside, a new JSX object is allocated on every render, even if memo
// skips the actual DOM update.
const ChevronIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

// Best Practice: rerender-memo
// Wrapping in memo means AccordionItem only re-renders when its own props change.
// The key prop that makes this worthwhile is `toggle` — because it is a STABLE
// reference (thanks to rerender-functional-setstate in useAccordion), React's
// memo sees it as unchanged and skips re-renders of items whose `open` state
// hasn't changed.
const AccordionItem = memo(function AccordionItem({ node, openIds, toggle, depth }) {

  // Best Practice: js-early-exit
  // Return early for invalid/empty nodes.
  // Keeps the happy path at the top and avoids deeply nested conditionals below.
  if (!node) return null;

  const open = openIds.has(node.id);
  const hasChildren = node.children.length > 0;

  return (
    <div className="accordion-item" style={{ '--depth': depth }}>

      <button
        className={`accordion-header${open ? ' is-open' : ''}`}
        onClick={() => toggle(node.id)}
        // Accessibility: aria-expanded tells screen readers if this section is open.
        // aria-controls links the button to the region it controls.
        aria-expanded={open}
        aria-controls={`region-${node.id}`}
      >
        <span className="accordion-title">{node.title}</span>

        {/* Best Practice: rendering-conditional-render
            Always use ternary (condition ? x : null) instead of (condition && x).
            The && operator can render the number 0 or false as text in the DOM
            if the condition is a falsy non-boolean (e.g. children.length && ...).
            Ternary always returns either the element or null — safe and explicit. */}
        {hasChildren ? (
          <span className={`accordion-chevron${open ? ' rotated' : ''}`}>
            {ChevronIcon}
          </span>
        ) : null}
      </button>

      {/* Recursive rendering — this is what makes it infinitely nestable.
          Same component renders its own children, which render their children, etc.
          depth + 1 drives the CSS indent so each level is visually offset. */}
      {hasChildren && open ? (
        <div
          className="accordion-children"
          id={`region-${node.id}`}
          role="region"
          aria-label={node.title}
        >
          {node.children.map((child) => (
            <AccordionItem
              key={child.id}
              node={child}
              openIds={openIds}
              toggle={toggle}
              depth={depth + 1}
            />
          ))}
        </div>
      ) : null}

    </div>
  );
});

// displayName makes this component show as "AccordionItem" in React DevTools
// instead of "memo(AccordionItem)" which is harder to read when debugging.
AccordionItem.displayName = 'AccordionItem';

export default AccordionItem;
