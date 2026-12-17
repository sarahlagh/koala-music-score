import { APPICONS } from '@/constants';
import IconButton from '@/shared/components/IconButton';
import { IonItem } from '@ionic/react';
import { DeletedRecordingResult } from '../queries/fetchDeletedRecordingsQuery';

type RecordingRowProps = {
  recording: DeletedRecordingResult;
  onClick: () => void;
};

const RecordingRow = ({ recording, onClick }: RecordingRowProps) => {
  return (
    <IonItem>
      {`${recording.name}${recording.extension}`}

      <IconButton slot="end" icon={APPICONS.delete} onClick={onClick} />
    </IonItem>
  );
};

export default RecordingRow;
