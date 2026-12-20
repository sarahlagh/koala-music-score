import { APPICONS } from '@/constants';
import IconButton from '@/shared/components/IconButton';
import { useState } from 'react';
import useHasMidiFileYet from '../hooks/useHasMidiFileYet';

const playerModule = import('../player/player.service');

type RecordingEditPlayButtonProps = { recordingId: string };

const PlayButton = ({ recordingId }: RecordingEditPlayButtonProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const hasMidiFile = useHasMidiFileYet(recordingId);
  return (
    <IconButton
      disabled={!hasMidiFile}
      icon={isPlaying ? APPICONS.stop : APPICONS.play}
      onClick={async () => {
        const player = await playerModule.then((m) => m.player);
        if (!isPlaying) {
          setIsPlaying(true);
          await player.play(recordingId);
          setIsPlaying(false);
        } else {
          player.stop();
          setIsPlaying(false);
        }
      }}
    />
  );
};

export default PlayButton;
