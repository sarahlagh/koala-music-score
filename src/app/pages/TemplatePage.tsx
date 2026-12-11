import { MAIN_CONTENT_ID } from '@/constants';
import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { Trans } from '@lingui/react/macro';

type TemplatePageProps = {
  name: string;
};

const TemplatePage = ({ name }: TemplatePageProps) => {
  return (
    <IonPage id={MAIN_CONTENT_ID}>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>{name}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{name}</IonTitle>
          </IonToolbar>
        </IonHeader>
        <Trans>Test Lingui</Trans>
        {name}
      </IonContent>
    </IonPage>
  );
};

export default TemplatePage;
