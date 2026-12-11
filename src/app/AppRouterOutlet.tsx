import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { DEV_TOOLS_ROUTE, PROJECTS_ROUTE, SETTINGS_ROUTE } from './routes';

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const DevToolsPage = lazy(() => import('./pages/DevToolsPage'));

const AppRouterOutlet = () => (
  <Routes>
    <Route path="/" element={<Navigate to={PROJECTS_ROUTE} replace />} />
    <Route path={PROJECTS_ROUTE} element={<ProjectsPage />} />
    <Route path={SETTINGS_ROUTE} element={<SettingsPage />} />
    <Route path={DEV_TOOLS_ROUTE} element={<DevToolsPage />} />
  </Routes>
);

export default AppRouterOutlet;
