import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonNote,
} from '@ionic/react';
import { msg } from '@lingui/core/macro';
import { useLocation, useNavigate } from 'react-router';

import { APPICONS } from '@/constants';
import { MessageDescriptor } from '@lingui/core';
import { useLingui } from '@lingui/react/macro';
import useAppInfo from '../hooks/useAppInfo';
import './Menu.css';

interface AppPage {
  url: string;
  mdIcon: string;
  title: MessageDescriptor;
}

const appPages: AppPage[] = [
  {
    title: msg`Projects`,
    url: '/projects',
    mdIcon: APPICONS.home,
  },
  {
    title: msg`Settings`,
    url: '/settings',
    mdIcon: APPICONS.settingsPage,
  },
];

const Menu: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const appName = useAppInfo();
  const { i18n } = useLingui();

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList id="inbox-list">
          <IonListHeader>Koala Music Score</IonListHeader>
          <IonNote>{appName?.name}</IonNote>
          {appPages.map((appPage, index) => {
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
                  <IonIcon aria-hidden="true" slot="start" md={appPage.mdIcon} />
                  <IonLabel>{i18n._(appPage.title)}</IonLabel>
                </IonItem>
              </IonMenuToggle>
            );
          })}
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;
