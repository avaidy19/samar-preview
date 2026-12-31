import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import { Header } from './Header';

type SiteActions = { onAbout: () => void; onContact: () => void };
export function useSiteActions() { return useOutletContext<SiteActions>(); }

export function SiteLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const previousPath = useRef(pathname);
  const actions = { onAbout: () => navigate('/about'), onContact: () => navigate('/contact') };

  useEffect(() => {
    const page = pathname === '/' ? 'Home' : pathname === '/microscopy' ? 'Microscopy'
      : pathname === '/thin-film-coating' ? 'Thin Film Coating & Characterization'
      : pathname === '/resources' ? 'Resources'
      : pathname === '/contact' ? 'Contact' : pathname === '/about' ? 'About us' : 'Page not found';
    document.title = `${page} | Samar Instruments`;
    if (previousPath.current !== pathname) {
      window.scrollTo(0, 0);
      document.querySelector<HTMLElement>('#page-heading')?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>Skip to content</a>
      <Header {...actions} />
      <main id="main-content" tabIndex={-1}><Outlet context={actions} /></main>
    </div>
  );
}
