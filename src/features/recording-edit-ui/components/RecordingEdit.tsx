import { IonContent, IonFooter, IonToolbar } from '@ionic/react';
import useRecordingMidiFile from '../hooks/useRecordingMidiFile';

import './RecordingEdit.css';
import Score from './Score';

type RecordingEditProps = {
  recordingId: string;
};

const RecordingEdit = ({ recordingId }: RecordingEditProps) => {
  const midi = useRecordingMidiFile(recordingId);

  return (
    <>
      <IonContent className="score-content">{midi && <Score midi={midi} />}</IonContent>
      <IonFooter>
        <IonToolbar></IonToolbar>
      </IonFooter>
    </>
  );
};

export default RecordingEdit;
