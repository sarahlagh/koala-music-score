import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from "@ionic/react";

import ExploreContainer from "../../components/ExploreContainer";

type TemplatePageProps = {
    name: string
}
 
const TemplatePage = ({name}: TemplatePageProps) => {
    return <IonPage>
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
        {name}
      </IonContent>
    </IonPage>;
}
 
export default TemplatePage;