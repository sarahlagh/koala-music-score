import useSetting from '@/shared/hooks/useSetting';
import { useEffect } from 'react';
import AppRouterOutlet from './AppRouterOutlet';
import Menu from './components/Menu';

const MainLayout = () => {
  const theme = useSetting('theme');

  useEffect(() => {
    document.documentElement.classList.toggle('ion-palette-dark', theme === 'dark');
  }, [theme]);

  return (
    <>
      <Menu />
      <AppRouterOutlet />
    </>
  );
};

export default MainLayout;
