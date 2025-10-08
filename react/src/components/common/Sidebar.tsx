import { NavLink } from '@tanstack/react-router';
import { Home, Bot, BrainCircuit, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = () => {
  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/chat', label: 'Chat', icon: Bot },
    { to: '/knowledge', label: 'Knowledge', icon: BrainCircuit },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="h-screen sticky top-0 left-0 flex flex-col w-16 md:w-64 bg-gray-100 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ease-in-out">
      <div className="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-800">
        <img src="/jaaz.png" alt="Logo" className="h-8 w-auto" />
      </div>
      <nav className="flex flex-col gap-2 p-4">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600 dark:text-gray-400 transition-all hover:bg-gray-200 dark:hover:bg-gray-800',
                {
                  'bg-blue-500 text-white dark:bg-blue-600 dark:text-white': isActive,
                }
              )
            }
          >
            <Icon className="h-5 w-5" />
            <span className="hidden md:inline">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
