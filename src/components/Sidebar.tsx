import { NavLink } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const sidebarItems = [
  { to: '/', label: 'Главная страница' },
  { to: '/booking', label: 'Записаться' },
  { to: '/master', label: 'Кабинет мастера' },
  { to: '/profile', label: 'Профиль' },
  { to: '/info', label: 'Информация' },
];

export function Sidebar({ isOpen, onClose }: SidebarProps): JSX.Element {
  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-gray-900/60 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        id="sidebar"
        aria-label="Боковое меню"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 left-0 z-40 w-72 max-w-[85vw] border-r border-white/10 bg-gray-950 text-white shadow-2xl shadow-black/50 transition-[transform,visibility] duration-300 ease-in-out ${
          isOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
          <div>
            <p className="font-black uppercase text-amber-300">Барбершоп «Брат»</p>
            <p className="text-xs text-gray-500">Навигация</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть меню"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <span className="text-2xl leading-none">×</span>
          </button>
        </div>

        <nav className="px-3 py-4">
          <ul className="space-y-1">
            {sidebarItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-red-500/15 text-amber-300'
                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
