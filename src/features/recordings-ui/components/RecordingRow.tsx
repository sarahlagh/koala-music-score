import { APPICONS } from '@/constants';
import { RecordingResult } from '@/domain/recordings/recordings';
import IconButton from '@/shared/components/IconButton';
import { IonItem } from '@ionic/react';
import { useState } from 'react';

type RecordingRowProps = {
  recording: RecordingResult;
};

const playerModule = import('@/features/playback');

const RecordingRow = ({ recording }: RecordingRowProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <IonItem>
      {recording.name}

      <IconButton
        slot="end"
        icon={isPlaying ? APPICONS.stop : APPICONS.play}
        onClick={async () => {
          const player = await playerModule.then((m) => m.player);
          if (!isPlaying) {
            setIsPlaying(true);
            await player.play(recording.id);
            setIsPlaying(false);
          } else {
            player.stop();
            setIsPlaying(false);
          }
        }}
      />
    </IonItem>
  );
};

export default RecordingRow;
