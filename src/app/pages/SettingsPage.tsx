import { Settings } from '@/features/settings-ui';
import Loading from '@/shared/components/Loading';
import { useLingui } from '@lingui/react/macro';
import { Suspense } from 'react';
import _TemplatePage from './_TemplatePage';

const SettingsPage = () => {
  const { t } = useLingui();
  return (
    <_TemplatePage name={t`Settings`}>
      <Suspense fallback={<Loading top="50%" />}>
        <Settings />
      </Suspense>
    </_TemplatePage>
  );
};

export default SettingsPage;
