import { recordingFilesService } from '@/domain/recordings/recording-files.service';
import useSetting from '@/shared/hooks/useSetting';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonInput,
  IonItem,
} from '@ionic/react';
import { Trans, useLingui } from '@lingui/react/macro';

const Settings = () => {
  const { t } = useLingui();
  const selectedDirectory = useSetting('selectedDirectory');
  return (
    <IonContent>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>
            <Trans>Directory path</Trans>
          </IonCardTitle>
          <IonCardSubtitle>
            <Trans>The directory where you keep your recordings.</Trans>
          </IonCardSubtitle>
        </IonCardHeader>

        <IonCardContent>
          <IonItem>
            <IonInput value={selectedDirectory} disabled={true} placeholder={t`No directory selected`} />
            <IonButton
              slot="end"
              onClick={async () => {
                await recordingFilesService.selectNewDir();
              }}
            >
              <Trans>select</Trans>
            </IonButton>
          </IonItem>
        </IonCardContent>
      </IonCard>
    </IonContent>
  );
};

export default Settings;
