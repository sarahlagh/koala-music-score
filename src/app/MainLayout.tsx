import { MAIN_CONTENT_ID } from '@/constants';
import useSetting from '@/shared/hooks/useSetting';
import { IonPage, IonSplitPane } from '@ionic/react';
import { useEffect } from 'react';
import AppRouterOutlet from './AppRouterOutlet';
import Menu from './components/Menu';

const MainLayout = () => {
  const theme = useSetting('theme');

  useEffect(() => {
    document.documentElement.classList.toggle('ion-palette-dark', theme === 'dark');
  }, [theme]);

  return (
    <IonSplitPane id="main-split-pane" when={'md'} contentId={MAIN_CONTENT_ID}>
      <Menu />
      <IonPage id={MAIN_CONTENT_ID}>
        <AppRouterOutlet />
      </IonPage>
    </IonSplitPane>
  );
};

export default MainLayout;
