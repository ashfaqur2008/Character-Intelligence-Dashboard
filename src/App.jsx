import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LoadingSpinner } from './components/common/LoadingSpinner';

// Assignment Requirement:
// Performance - lazy load routes so the initial bundle only contains the
// app shell; each page's code downloads on first visit and is cached by the
// browser thereafter.
const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const Characters = lazy(() => import('./pages/Characters').then((m) => ({ default: m.Characters })));
const CharacterDetail = lazy(() =>
  import('./pages/CharacterDetail').then((m) => ({ default: m.CharacterDetail }))
);
const Episodes = lazy(() => import('./pages/Episodes').then((m) => ({ default: m.Episodes })));
const Locations = lazy(() => import('./pages/Locations').then((m) => ({ default: m.Locations })));
const Watchlist = lazy(() => import('./pages/Watchlist').then((m) => ({ default: m.Watchlist })));
const Compare = lazy(() => import('./pages/Compare').then((m) => ({ default: m.Compare })));
const Settings = lazy(() => import('./pages/Settings').then((m) => ({ default: m.Settings })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function RouteFallback() {
  return (
    <div className="route-fallback">
      <LoadingSpinner label="Loading page…" size="lg" />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <Dashboard />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="characters"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <Characters />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="characters/:id"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <CharacterDetail />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="episodes"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <Episodes />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="locations"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <Locations />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="watchlist"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <Watchlist />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="compare"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <Compare />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="settings"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <Settings />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteFallback />}>
                <NotFound />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}
