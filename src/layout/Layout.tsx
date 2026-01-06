import { FadeContainer, useSidebar } from '@lzzjokerzzl/react-ui-components';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router';
import { Header } from '../sections/Header';
import Navbar from '../sections/Navbar';

function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { isOpen } = useSidebar();
  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-slate-800 dark:text-slate-200 transition-colors duration-200 ease-in-out">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {isOpen && <Navbar />}

        <main className="flex flex-col items-center flex-1 overflow-y-auto transition-all duration-200 scrollbar-hide">
          <div className="w-[60%] px-4 py-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            <FadeContainer
              key={location.pathname}
              trigger="immediate"
              duration={0.8}
            >
              {children}
            </FadeContainer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Layout;
