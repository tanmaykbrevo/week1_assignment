import { useAccordion } from '../hooks/useAccordion';
import AccordionItem from './AccordionItem';

// Best Practice: bundle-barrel-imports
// Both imports above go DIRECTLY to their source files.
// A barrel file (index.js that re-exports everything) forces the bundler to
// pull in ALL exports from that barrel even if you only need one.
// Direct imports = only what's needed gets bundled.

// Best Practice: rendering-hoist-jsx
// Static empty-state JSX lives outside the component.
// React.createElement is called once at module load, not on every render.
const EmptyState = (
  <p className="accordion-empty" role="status">
    No items to display.
  </p>
);

function Accordion({ data }) {
  const { toggle, openIds } = useAccordion();

  // Best Practice: js-early-exit
  // Bail out early for the empty/invalid case.
  // Everything below this line can safely assume data is a non-empty array.
  if (!data || data.length === 0) return EmptyState;

  // Best Practice: rerender-derived-state-no-effect
  // We need the total top-level section count for the aria-label.
  // A common mistake is: useEffect(() => setCount(data.length), [data])
  // That approach adds a state variable + an effect + an extra render cycle.
  // Since `count` is fully derivable from the `data` prop, we compute it
  // DURING render — no useState, no useEffect, zero extra renders.
  const sectionCount = data.length;

  return (
    <div
      className="accordion"
      role="list"
      aria-label={`Accordion with ${sectionCount} section${sectionCount !== 1 ? 's' : ''}`}
    >
      {data.map((node) => (
        // key={node.id} uses the stable data ID — not the array index.
        // Using index as key breaks reconciliation when items are reordered
        // because React matches old and new elements by key, not position.
        <AccordionItem
          key={node.id}
          node={node}
          openIds={openIds}
          toggle={toggle}
          depth={0}
        />
      ))}
    </div>
  );
}

export default Accordion;
