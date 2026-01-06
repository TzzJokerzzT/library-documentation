import {
  LibraryRouterProvider,
  SidebarProvider,
} from '@lzzjokerzzl/react-ui-components';
import Layout from './layout/Layout';
import AppRoutes from './routes/router';

function App() {
  return (
    <LibraryRouterProvider>
      <SidebarProvider>
        <Layout>
          <AppRoutes />
        </Layout>
      </SidebarProvider>
    </LibraryRouterProvider>
  );
}

export default App;
