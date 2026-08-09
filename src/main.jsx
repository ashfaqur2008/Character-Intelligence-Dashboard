import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import App from './App.jsx';
import { queryClient } from './app/queryClient.js';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { WatchlistProvider } from './contexts/WatchlistContext.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Assignment Requirement: React Query - QueryClientProvider wraps the app */}
    <QueryClientProvider client={queryClient}>
      {/* Assignment Requirement: Context API - Theme + Watchlist providers */}
      <ThemeProvider>
        <WatchlistProvider>
          <BrowserRouter>
            <a className="skip-link" href="#main-content">
              Skip to main content
            </a>
            <App />
          </BrowserRouter>
        </WatchlistProvider>
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-right" />
    </QueryClientProvider>
  </StrictMode>
);
