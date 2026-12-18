import { APPICONS } from '@/constants';
import { RecordingResult } from '@/domain/recordings/recordings';
import IconButton from '@/shared/components/IconButton';
import { IonItem, IonLabel } from '@ionic/react';
import { useState } from 'react';
import useHasMidiFileYet from '../hooks/useHasMidiFileYet';

type RecordingRowProps = {
  recording: RecordingResult;
};

const playerModule = import('@/features/playback');

const RecordingRow = ({ recording }: RecordingRowProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const hasMidiFile = useHasMidiFileYet(recording.id);
  return (
    <IonItem>
      <IonLabel>{recording.name}</IonLabel>

      <IconButton
        slot="end"
        disabled={!hasMidiFile}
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
