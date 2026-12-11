import { MAIN_CONTENT_ID } from '@/constants';
import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { ReactNode } from 'react';

type TemplatePageProps = {
  name: string;
} & {
  readonly children?: ReactNode;
};

const _TemplatePage = ({ name, children }: TemplatePageProps) => {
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

        {children}
      </IonContent>
    </IonPage>
  );
};

export default _TemplatePage;
