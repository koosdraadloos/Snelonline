import { createRoot } from 'react-dom/client';
import { lazy, Suspense } from 'react';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';

const demoPath = `${import.meta.env.BASE_URL}boileau`;
const isBoileauDemo = window.location.pathname.replace(/\/+$/, '') === demoPath;
const Page = isBoileauDemo ? lazy(() => import('./BoileauDemo')) : App;

createRoot(document.getElementById('root')!, {
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  onCaughtError: (error, errorInfo) => {
    console.error(error, errorInfo.componentStack);
  },
}).render(
  <ErrorBoundary>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </ErrorBoundary>,
);
