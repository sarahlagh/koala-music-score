import { IonContent } from '@ionic/react';
import { useLingui } from '@lingui/react/macro';
import _TemplatePage from './_TemplatePage';

const SettingsPage = () => {
  const { t } = useLingui();
  return (
    <_TemplatePage name={t`Settings`}>
      <IonContent>TODO</IonContent>
    </_TemplatePage>
  );
};

export default SettingsPage;
