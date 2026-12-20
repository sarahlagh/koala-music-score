import { APPICONS } from '@/constants';
import { PlayButton } from '@/features/playback';
import { RecordingEdit, useRecordingName } from '@/features/recording-edit-ui';
import IconButton from '@/shared/components/IconButton';
import { IonContent } from '@ionic/react';
import { useLingui } from '@lingui/react/macro';
import { useNavigate, useSearchParams } from 'react-router';
import NotFound from '../components/NotFound';
import { PROJECTS_ROUTE } from '../routes';
import _TemplatePage from './_TemplatePage';

const BackBtn = () => {
  const navigate = useNavigate();
  return <IconButton icon={APPICONS.back} onClick={() => navigate(PROJECTS_ROUTE)} />;
};

const RecordingEditPage = () => {
  const { t } = useLingui();
  const [searchParams] = useSearchParams();
  const recordingId = searchParams.get('recordingId');
  const recordingName = useRecordingName(recordingId) || t`Unknown`;

  if (!recordingId) {
    return (
      <_TemplatePage name={t`Unknown`} start={<BackBtn />}>
        <IonContent className="content-v-center">
          <NotFound />
        </IonContent>
      </_TemplatePage>
    );
  }
  return (
    <_TemplatePage name={recordingName} start={<BackBtn />} end={<PlayButton recordingId={recordingId} />}>
      <RecordingEdit recordingId={recordingId} />
    </_TemplatePage>
  );
};

export default RecordingEditPage;
