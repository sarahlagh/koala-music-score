import { APPICONS } from '@/constants';
import { useQueryResults } from '@/core/db/queries-helper';
import { recordingFilesService } from '@/domain/recordings/recording-files.service';
import { recordingsService } from '@/domain/recordings/recordings.service';
import IconLoadingButton from '@/shared/components/IconLoadingButton';
import AreYouSureAlert from '@/shared/modals/AreYouSureAlert';
import { IonContent, IonFooter, IonList, IonToolbar } from '@ionic/react';
import { useState } from 'react';
import fetchDeletedRecordingsQuery, { DeletedRecordingResult } from '../queries/fetchDeletedRecordingsQuery';
import RecordingRow from './RecordingRow';

const TrashList = () => {
  const recordings = useQueryResults(fetchDeletedRecordingsQuery);
  const [selected, setSelected] = useState<DeletedRecordingResult | null>(null);
  return (
    <>
      <IonContent>
        <IonList>
          {recordings.map((recording) => (
            <RecordingRow key={recording.id} recording={recording} onClick={() => setSelected(recording)} />
          ))}
        </IonList>
      </IonContent>
      <IonFooter>
        <IonToolbar>
          <IconLoadingButton icon={APPICONS.refresh} slot={'end'} onClick={() => recordingFilesService.asyncFetch()} />
        </IonToolbar>
      </IonFooter>
      <AreYouSureAlert
        isOpen={selected !== null}
        onClose={(confirmed) => {
          if (confirmed && selected) {
            recordingsService.hardDelete(selected.id);
          }
          setSelected(null);
        }}
      />
    </>
  );
};

export default TrashList;
