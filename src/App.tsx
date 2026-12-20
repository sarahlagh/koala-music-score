import './core/db/store';

import { IonApp, setupIonicReact } from '@ionic/react';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/display.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/core.css';
import '@ionic/react/css/palettes/dark.class.css';

/* Theme variables */
import './theme/global.css';
import './theme/variables.css';

import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';

/** Polyfill */
import { BrowserRouter } from 'react-router';
import { appInit } from './app-init';
import MainLayout from './app/MainLayout';
import TinybaseProvider from './app/providers/TinybaseProvider';
import { ToastProvider } from './app/providers/ToastProvider';
import { plt } from './core/infra/platform.service';
import './core/infra/polyfills/log-polyfill';

setupIonicReact({
  sanitizerEnabled: true,
});

appInit();

const App: React.FC = () => {
  return (
    <I18nProvider i18n={i18n}>
      <TinybaseProvider>
        <ToastProvider>
          <BrowserRouter>
            <IonApp className={plt.getPlatform()}>
              <MainLayout />
            </IonApp>
          </BrowserRouter>
        </ToastProvider>
      </TinybaseProvider>
    </I18nProvider>
  );
};

export default App;
