import {
  Sidebar,
  SidebarHeader,
  LibraryLink,
  SidebarContent,
  Navigation,
} from '@lzzjokerzzl/react-ui-components';
import { useTranslation } from 'react-i18next';
import { routeGroups } from '../config/routes';

function Navbar() {
  const { t } = useTranslation();

  return (
    <Sidebar variant="persistent" width={300}>
      <SidebarHeader>
        <LibraryLink
          to="/"
          className="text-xl font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          {t('sidebar.title')}
        </LibraryLink>
      </SidebarHeader>

      <SidebarContent>
        <Navigation routes={routeGroups} />
      </SidebarContent>

      {/* <SidebarFooter> */}
      {/*   <ThemeToggleWithLabel /> */}
      {/* </SidebarFooter> */}
    </Sidebar>
  );
}

export default Navbar;
