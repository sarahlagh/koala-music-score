import { GET_RECORDING_EDIT_ROUTE } from '@/app/routes';
import { APPICONS } from '@/constants';
import { RecordingResult } from '@/domain/recordings/recordings';
import { PlayButton } from '@/features/playback';
import IconButton from '@/shared/components/IconButton';
import { IonButtons, IonItem, IonLabel } from '@ionic/react';
import { useNavigate } from 'react-router';

type RecordingRowProps = {
  recording: RecordingResult;
};

const RecordingRow = ({ recording }: RecordingRowProps) => {
  const navigate = useNavigate();
  return (
    <IonItem>
      <IonLabel>{recording.name}</IonLabel>

      <IonButtons slot="end">
        <PlayButton recordingId={recording.id} />
        <IconButton icon={APPICONS.edit} onClick={() => navigate(GET_RECORDING_EDIT_ROUTE(recording.id))} />
      </IonButtons>
    </IonItem>
  );
};

export default RecordingRow;
