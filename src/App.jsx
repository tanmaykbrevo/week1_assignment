import { lazy, Suspense } from 'react';
import { accordionData } from './data/accordionData';
import './App.css';

// Best Practice: bundle-dynamic-imports
// React.lazy() splits Accordion into its own separate JS chunk.
// Vite will NOT include Accordion's code in the main bundle — it's fetched
// only when this component is first needed. This keeps the initial JS payload
// small and speeds up Time-to-Interactive.
//
// Without this: main bundle = App + Accordion + AccordionItem + useAccordion
// With this:    main bundle = App only; accordion chunk loaded on demand
const Accordion = lazy(() => import('./components/Accordion'));

// Best Practice: rendering-hoist-jsx
// The Suspense fallback is static — same markup every time.
// Hoisted outside App so it's allocated once, not on every render of App.
const LoadingFallback = (
  <div className="accordion-loading" role="status" aria-live="polite">
    <span className="loading-dot" />
    <span className="loading-dot" />
    <span className="loading-dot" />
  </div>
);

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Nested Accordion</h1>
        <p className="app-subtitle">Infinitely nestable — built with React best practices</p>
      </header>

      <main className="app-main">
        {/* Suspense catches the lazy load and shows the fallback while the
            Accordion chunk is being fetched over the network.
            Once loaded, React swaps in the real component seamlessly. */}
        <Suspense fallback={LoadingFallback}>
          <Accordion data={accordionData} />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
