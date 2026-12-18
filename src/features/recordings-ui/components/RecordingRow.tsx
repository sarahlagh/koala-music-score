import { APPICONS } from '@/constants';
import { RecordingResult } from '@/domain/recordings/recordings';
import IconButton from '@/shared/components/IconButton';
import { IonItem } from '@ionic/react';

type RecordingRowProps = {
  recording: RecordingResult;
};

const playerModule = import('@/features/playback');

const RecordingRow = ({ recording }: RecordingRowProps) => {
  // TODO pause / stop playback
  // TODO stop playback when another one starts
  return (
    <IonItem>
      {recording.name}

      <IconButton
        slot="end"
        icon={APPICONS.play}
        onClick={async () => {
          (await playerModule.then((m) => m.player)).play(recording.id);
        }}
      />
    </IonItem>
  );
};

export default RecordingRow;
