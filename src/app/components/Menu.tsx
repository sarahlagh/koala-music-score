import {
  IonButton,
  IonButtons,
  IonContent,
  IonFooter,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonNote,
  IonToolbar,
} from '@ionic/react';
import { msg } from '@lingui/core/macro';
import { useLocation, useNavigate } from 'react-router';

import { APPICONS } from '@/constants';
import { appConfig } from '@/core/config';
import { settings } from '@/core/settings/settings.service';
import { useIsTrashEmpty } from '@/features/trash-ui';
import CatchClickLabel from '@/shared/components/CatchClickLabel';
import useSetting from '@/shared/hooks/useSetting';
import { MessageDescriptor } from '@lingui/core';
import { Trans, useLingui } from '@lingui/react/macro';
import { useMemo } from 'react';
import useAppInfo from '../hooks/useAppInfo';
import useShowDevTools from '../hooks/useShowDevTools';
import { DEV_TOOLS_ROUTE, PROJECTS_ROUTE, SETTINGS_ROUTE, TRASH_ROUTE } from '../routes';
import './Menu.css';

interface AppPage {
  url: string;
  icon: string;
  title: MessageDescriptor;
}

const appPages: AppPage[] = [
  {
    title: msg`Projects`,
    url: PROJECTS_ROUTE,
    icon: APPICONS.home,
  },
  {
    title: msg`Settings`,
    url: SETTINGS_ROUTE,
    icon: APPICONS.settingsPage,
  },
];

const Menu: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useSetting('theme');
  const appInfo = useAppInfo();
  const showDevTools = useShowDevTools();
  const isTrashEmpty = useIsTrashEmpty();
  const { i18n } = useLingui();

  const finalAppPages = useMemo(() => {
    const pages = [...appPages];
    if (!isTrashEmpty) {
      pages.push({
        title: msg`Recycle Bin`,
        url: TRASH_ROUTE,
        icon: APPICONS.trashPage,
      });
    }
    if (showDevTools) {
      pages.push({
        title: msg`Dev Tools`,
        url: DEV_TOOLS_ROUTE,
        icon: APPICONS.devToolsPage,
      });
    }
    return pages;
  }, [showDevTools, isTrashEmpty]);

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList id="inbox-list" lines="none">
          <IonListHeader>{appInfo?.name}</IonListHeader>
          <IonNote>
            <Trans>A midi reader</Trans>
          </IonNote>
          {finalAppPages.map((appPage, index) => {
            return (
              <IonMenuToggle key={index} autoHide={false}>
                <IonItem
                  className={location.pathname === appPage.url ? 'selected' : ''}
                  onClick={() => {
                    navigate(appPage.url);
                  }}
                  button
                  lines="none"
                  detail={false}
                >
                  <IonIcon aria-hidden="true" slot="start" md={appPage.icon} />
                  <IonLabel>{i18n._(appPage.title)}</IonLabel>
                </IonItem>
              </IonMenuToggle>
            );
          })}
        </IonList>
      </IonContent>
      <IonFooter>
        <IonToolbar>
          <IonItem slot="start" lines="none">
            <CatchClickLabel
              goalClicks={7}
              onFinalClick={() => {
                settings.set('showDevTools', true);
              }}
            >
              {appConfig.APP_VERSION}
            </CatchClickLabel>
          </IonItem>
          <IonButtons slot="end">
            <IonButton
              onClick={() => {
                settings.setTheme(theme === 'dark' ? 'light' : 'dark');
              }}
            >
              {theme === 'light' && <IonIcon icon={APPICONS.themeLight}></IonIcon>}
              {theme === 'dark' && <IonIcon icon={APPICONS.themeDark}></IonIcon>}
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonFooter>
    </IonMenu>
  );
};

export default Menu;
