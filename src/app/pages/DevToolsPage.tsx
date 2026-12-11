import useShowDevTools from '../hooks/useShowDevTools';
import _TemplatePage from './_TemplatePage';
import NotFoundPage from './NotFoundPage';

const DevToolsPage = () => {
  const showDevTools = useShowDevTools();
  if (!showDevTools) {
    return <NotFoundPage />;
  }
  return <_TemplatePage name="Dev Tools">dev tools content</_TemplatePage>;
};

export default DevToolsPage;
