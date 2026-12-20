import { IonContent } from '@ionic/react';

type RecordingEditProps = {
  recordingId: string;
};

const RecordingEdit = ({ recordingId }: RecordingEditProps) => {
  return (
    <>
      <IonContent>TODO {recordingId}</IonContent>
    </>
  );
};

export default RecordingEdit;
