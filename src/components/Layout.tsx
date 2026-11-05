import { Link, Outlet, useLocation } from 'react-router-dom';

interface LayoutProps {
  children?: React.ReactNode;
}

const navItems = [
  { to: '/', label: 'Запись' },
  { to: '/my-bookings', label: 'Мои записи' },
];

export function Layout({ children }: LayoutProps): JSX.Element {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            <Link to="/" className="font-bold text-xl text-amber-700 tracking-tight">
              Барбершоп «Брат»
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm font-medium px-3 py-2 rounded-md transition-colors ${
                    location.pathname === item.to
                      ? 'bg-amber-50 text-amber-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
