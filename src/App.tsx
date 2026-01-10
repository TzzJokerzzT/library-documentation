import {
  LibraryRouterProvider,
  SidebarProvider,
  ToastProvider,
} from '@lzzjokerzzl/react-ui-components';
import Layout from './layout/Layout';
import AppRoutes from './routes/router';

function App() {
  return (
    <LibraryRouterProvider>
      <SidebarProvider>
        <ToastProvider>
          <Layout>
            <AppRoutes />
          </Layout>
        </ToastProvider>
      </SidebarProvider>
    </LibraryRouterProvider>
  );
}

export default App;
