import { TrashList } from '@/features/trash-ui';
import { useLingui } from '@lingui/react/macro';
import _TemplatePage from './_TemplatePage';

const TrashPage = () => {
  const { t } = useLingui();
  return (
    <_TemplatePage name={t`Recycle Bin`}>
      <TrashList />
    </_TemplatePage>
  );
};

export default TrashPage;
