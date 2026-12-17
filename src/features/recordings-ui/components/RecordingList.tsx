import { APPICONS } from '@/constants';
import { useQueryResults } from '@/core/db/queries-helper';
import { recordingsService } from '@/domain/recordings/recordings.service';
import IconButton from '@/shared/components/IconButton';
import useLoadQuery from '@/shared/hooks/useLoadQuery';
import { IonContent, IonFooter, IonList, IonToolbar } from '@ionic/react';
import fetchRecordingsQuery from '../queries/fetchRecordingsQuery';
import RecordingRow from './RecordingRow';

const RecordingList = () => {
  useLoadQuery(fetchRecordingsQuery, {});
  const recordings = useQueryResults(fetchRecordingsQuery);
  console.debug('recordings', recordings);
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
          <IconButton icon={APPICONS.refresh} slot={'end'} onClick={() => recordingsService.fetch()} />
        </IonToolbar>
      </IonFooter>
    </>
  );
};

export default RecordingList;
