import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { OfflineBanner } from '../common/OfflineBanner';

export function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);
  const location = useLocation();

  // Assignment Requirement:
  // useRef - detect clicks outside the (mobile, off-canvas) sidebar so we can
  // close it without attaching state to every clickable element on the page.
  useEffect(() => {
    function handleOutsideClick(event) {
      if (!isSidebarOpen) return;
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isSidebarOpen]);

  // Close the mobile nav automatically whenever the route changes.
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <div ref={sidebarRef}>
        <Sidebar isOpen={isSidebarOpen} onNavigate={() => setIsSidebarOpen(false)} />
      </div>

      {isSidebarOpen && (
        <button
          type="button"
          className="app-shell__scrim"
          aria-label="Close navigation menu"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="app-shell__main">
        <Topbar onToggleSidebar={() => setIsSidebarOpen((open) => !open)} />
        <OfflineBanner />
        <main className="app-shell__content" id="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
