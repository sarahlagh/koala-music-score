import { APPICONS } from '@/constants';
import { RecordingResult } from '@/domain/recordings/recordings';
import IconButton from '@/shared/components/IconButton';
import { IonItem } from '@ionic/react';

type RecordingRowProps = {
  recording: RecordingResult;
};

const RecordingRow = ({ recording }: RecordingRowProps) => {
  return (
    <IonItem>
      {recording.name}

      <IconButton slot="end" icon={APPICONS.play} />
    </IonItem>
  );
};

export default RecordingRow;
