import React, { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

import LoadingApp from './app/pages/LoadingApp';
import { plt } from './core/infra/platform.service';

/* need to import plt before App */
console.log('detected platform', plt.getPlatform());

const App = lazy(() => import('./App'));

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <Suspense fallback={<LoadingApp />}>
      <App />
    </Suspense>
  </React.StrictMode>,
);
