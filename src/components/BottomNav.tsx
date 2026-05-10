import { Link, useLocation } from 'react-router-dom';
import { Home, Store, Ticket, User } from 'lucide-react';
import { cn } from '../lib/utils';

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Marketplace', path: '/resale', icon: Store },
    { label: 'My Tickets', path: '/seat-selection/1', icon: Ticket },
    { label: 'Account', path: '/admin', icon: User },
  ];

  return (
    <nav className="md:hidden bg-surface shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.02)] fixed bottom-0 left-0 w-full z-50 rounded-t-xl flex justify-around items-center px-4 pb-4 pt-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        
        return (
          <Link
            key={item.label}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center p-2 rounded-lg transition-all active:scale-90",
              isActive 
                ? "bg-secondary-container text-on-secondary-container rounded-full px-5 py-1"
                : "text-on-surface-variant hover:bg-surface-container-low"
            )}
          >
            <Icon className="w-6 h-6 mb-1" strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-semibold">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
