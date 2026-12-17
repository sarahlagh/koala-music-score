import { APPICONS } from '@/constants';
import { useQueryResults } from '@/core/db/queries-helper';
import { recordingFilesService } from '@/domain/recordings/recording-files.service';
import IconLoadingButton from '@/shared/components/IconLoadingButton';
import useLoadQuery from '@/shared/hooks/useLoadQuery';
import { IonContent, IonFooter, IonList, IonToolbar } from '@ionic/react';
import fetchRecordingsQuery from '../queries/fetchRecordingsQuery';
import RecordingRow from './RecordingRow';

const RecordingList = () => {
  useLoadQuery(fetchRecordingsQuery, {});
  const recordings = useQueryResults(fetchRecordingsQuery);
  return (
    <>
      <IonContent>
        <IonList>
          {recordings.map((recording) => (
            <RecordingRow key={recording.id} recording={recording} />
          ))}
        </IonList>
      </IonContent>
      <IonFooter>
        <IonToolbar>
          <IconLoadingButton icon={APPICONS.refresh} slot={'end'} onClick={() => recordingFilesService.asyncFetch()} />
        </IonToolbar>
      </IonFooter>
    </>
  );
};

export default RecordingList;
