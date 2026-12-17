import { IonButtons, IonContent, IonHeader, IonMenuButton, IonTitle, IonToolbar } from '@ionic/react';
import { ReactNode } from 'react';

type TemplatePageProps = {
  name: string;
} & {
  readonly children?: ReactNode;
};

const _TemplatePage = ({ name, children }: TemplatePageProps) => {
  return (
    <>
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
    </>
  );
};

export default _TemplatePage;
