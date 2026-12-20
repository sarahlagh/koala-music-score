import { IonButtons, IonHeader, IonMenuButton, IonTitle, IonToolbar } from '@ionic/react';
import { ReactNode } from 'react';

type TemplatePageProps = {
  name: string;
  start?: ReactNode;
  end?: ReactNode;
} & {
  readonly children?: ReactNode;
};

const _TemplatePage = ({ name, start, end, children }: TemplatePageProps) => {
  return (
    <>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
            {start}
          </IonButtons>
          <IonTitle>{name}</IonTitle>
          {end && <IonButtons slot="end">{end}</IonButtons>}
        </IonToolbar>
      </IonHeader>
      {children}
    </>
  );
};

export default _TemplatePage;
