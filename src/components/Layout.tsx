import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '@/components/Sidebar';

interface LayoutProps {
  children?: React.ReactNode;
}

const navItems = [
  { to: '/booking', label: 'Запись' },
  { to: '/my-bookings', label: 'Мои записи' },
];

export function Layout({ children }: LayoutProps): JSX.Element {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isSidebarOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSidebarOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isSidebarOpen]);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="sticky top-0 z-20 border-b border-white/10 bg-gray-950/95 text-white shadow-lg shadow-black/10 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-12 items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsSidebarOpen((open) => !open)}
                aria-label={isSidebarOpen ? 'Закрыть меню' : 'Открыть меню'}
                aria-controls="sidebar"
                aria-expanded={isSidebarOpen}
                className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-lg text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <span className="h-0.5 w-5 rounded bg-current" />
                <span className="h-0.5 w-5 rounded bg-current" />
                <span className="h-0.5 w-5 rounded bg-current" />
              </button>
              <Link to="/" className="text-xl font-black uppercase tracking-tight text-amber-300">
                Барбершоп «Брат»
              </Link>
            </div>
            <div className="hidden items-center space-x-8 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    location.pathname === item.to
                      ? 'bg-red-500/15 text-amber-300'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className={isHomePage ? '' : 'mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8'}>
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
