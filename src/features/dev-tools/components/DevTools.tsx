import { appConfig } from '@/core/config';
import { store } from '@/core/db/store';
import { plt } from '@/core/infra/platform.service';
import { settings } from '@/core/settings/settings.service';
import GenericExportFileButton from '@/shared/components/GenericExportFileButton';
import GenericImportFileButton from '@/shared/components/GenericImportFileButton';
import {
  getPlatforms,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonFooter,
  IonToggle,
  IonToolbar,
} from '@ionic/react';
import { Trans } from '@lingui/react/macro';
import LogsCard from './LogsCard';
import TasksCard from './TasksCard';

const DevTools = () => {
  return (
    <>
      <IonContent>
        <IonCard>
          <IonCardContent>
            <IonToggle
              disabled={!plt.isRelease()}
              checked={true}
              onIonChange={() => {
                settings.set('showDevTools', false);
              }}
            >
              <Trans>Dev Tools Enabled</Trans>
            </IonToggle>
          </IonCardContent>
        </IonCard>

        {!plt.isRelease() && (
          <>
            <IonCard>
              <IonCardHeader>
                <IonCardTitle>Debug</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <p>(capacitor) platform: {plt.getPlatform()}</p>
                <p>(ionic) platforms: {JSON.stringify(getPlatforms())}</p>
                <p>is dev: {plt.isDev() ? 'yes' : 'no'}</p>
                <p>is android: {plt.isAndroid() ? 'yes' : 'no'}</p>
                <p>is web: {plt.isWeb() ? 'yes' : 'no'}</p>
                <p>is tauri: {plt.isTauri() ? 'yes' : 'no'}</p>
                <p>config: {JSON.stringify(appConfig)}</p>
              </IonCardContent>
            </IonCard>
          </>
        )}

        <TasksCard />

        {!plt.isDev() && <LogsCard />}
      </IonContent>
      <IonFooter>
        <IonToolbar>
          <IonButtons>
            <GenericExportFileButton
              label={'export'}
              getFileMime={'application/json'}
              getFileTitle={() => 'koala-store-backup.json'}
              getFileContent={async () => {
                const content = store.getContent();
                delete content[0].logs;
                delete content[0].tasks;
                return JSON.stringify(content);
              }}
            />
            <GenericImportFileButton
              label={`import`}
              onContentRead={async (content: ArrayBuffer) => {
                const textContent = new TextDecoder().decode(content);
                store.setContent(JSON.parse(textContent));
                return { confirm: true };
              }}
            />
          </IonButtons>
          <IonButtons slot="end">
            <IonButton
              color={'danger'}
              onClick={() => {
                store.setContent([{}, {}]);
              }}
            >
              nuke store
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonFooter>
    </>
  );
};
export default DevTools;
