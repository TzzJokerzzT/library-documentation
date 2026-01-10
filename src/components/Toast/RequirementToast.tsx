import { CodeBlockLayout } from '@/layout/CodeBlockLayout';

export const RequirementToast = () => {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Requirement
      </h2>

      <p className="text-md text-foreground-900 dark:text-foreground-200 mb-4">
        The <strong>ToastProvider</strong> must be added to the application
        before using the toast component. This requiered to initialize the
        context for maning toasts.
      </p>

      <CodeBlockLayout title="ToastProvider Setup">
        {`
import { ToastProvider } from '@lzzjokerzzl/react-ui-components';

function App() {

  return (
        <ToastProvider>
          <Layout>
            <AppRoutes />
          </Layout>
        </ToastProvider>
  );
}

export default App;
`}
      </CodeBlockLayout>
    </section>
  );
};
