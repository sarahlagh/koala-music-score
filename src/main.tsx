import { i18n } from '@lingui/core';
import React, { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { messages as enMessages } from './locales/en/messages';

import LoadingApp from './app/pages/LoadingApp';
import { appConfig } from './core/config';

/** must be imported before plt */
import '@/core/infra/capacitor/tauri-platform';

import { plt } from './core/infra/platform.service';

i18n.load(appConfig.DEFAULT_LANG, enMessages);
i18n.activate(appConfig.DEFAULT_LANG);

declare global {
  interface Window {
    CapacitorCustomPlatform?: {
      name: string;
      plugins?: Record<string, unknown>;
    };
  }
}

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
