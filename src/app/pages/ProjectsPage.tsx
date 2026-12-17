import { plt } from '@/core/infra/platform.service';
import { useLingui } from '@lingui/react/macro';
import _TemplatePage from './_TemplatePage';

const ProjectsPage = () => {
  const { t } = useLingui();
  return <_TemplatePage name={t`Projects`}>{plt.getPlatform()}</_TemplatePage>;
};

export default ProjectsPage;
