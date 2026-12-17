import { Settings } from '@/features/settings-ui';
import { useLingui } from '@lingui/react/macro';
import _TemplatePage from './_TemplatePage';

const SettingsPage = () => {
  const { t } = useLingui();
  return (
    <_TemplatePage name={t`Settings`}>
      <Settings />
    </_TemplatePage>
  );
};

export default SettingsPage;
