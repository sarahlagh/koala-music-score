import { RecordingList } from '@/features/recordings-ui';
import { useLingui } from '@lingui/react/macro';
import _TemplatePage from './_TemplatePage';

const ProjectsPage = () => {
  const { t } = useLingui();
  return (
    <_TemplatePage name={t`Projects`}>
      <RecordingList />
    </_TemplatePage>
  );
};

export default ProjectsPage;
