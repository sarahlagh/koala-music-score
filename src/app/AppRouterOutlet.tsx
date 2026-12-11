import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router';

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));

const AppRouterOutlet = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/projects" replace />} />
    <Route path="/projects" element={<ProjectsPage />} />
    <Route path="/settings" element={<SettingsPage />} />
  </Routes>
);

export default AppRouterOutlet;
