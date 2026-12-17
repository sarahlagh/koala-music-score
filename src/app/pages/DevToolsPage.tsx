import { appConfig } from '@/core/config';
import { IonContent } from '@ionic/react';
import { useLingui } from '@lingui/react/macro';
import NotFound from '../components/NotFound';
import useShowDevTools from '../hooks/useShowDevTools';
import _TemplatePage from './_TemplatePage';

const DevToolsPage = () => {
  const { t } = useLingui();
  const showDevTools = useShowDevTools();
  if (!showDevTools) {
    return <NotFound />;
  }
  return (
    <_TemplatePage name={t`Dev Tools`}>
      <IonContent>{JSON.stringify(appConfig)}</IonContent>
    </_TemplatePage>
  );
};

export default DevToolsPage;
