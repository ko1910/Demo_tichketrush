import { ArrowLeft, Bell, Search, Settings, Menu } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface TopNavProps {
  title?: string;
  showBack?: boolean;
  showSearch?: boolean;
  showNotifications?: boolean;
  showSettings?: boolean;
  showMenu?: boolean;
}

export function TopNav({ 
  title = "TicketRush", 
  showBack = false, 
  showSearch = false, 
  showNotifications = false,
  showSettings = false,
  showMenu = false,
}: TopNavProps) {
  const navigate = useNavigate();

  return (
    <header className="bg-surface shadow-sm w-full top-0 sticky z-40">
      <div className="flex items-center justify-between px-4 md:px-6 py-3 w-full max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2 md:gap-4">
          {showBack && (
            <button 
              onClick={() => navigate(-1)}
              className="text-primary hover:bg-surface-container-high transition-colors active:scale-95 p-2 rounded-full cursor-pointer"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          {showMenu && (
             <button className="text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-95 p-2 rounded-full cursor-pointer">
               <Menu className="w-6 h-6" />
             </button>
          )}
          <h1 className="text-xl md:text-2xl font-bold text-primary font-sans">
            {title}
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          {showSearch && (
             <div className="hidden md:flex bg-surface-container-low border border-outline-variant rounded-full px-4 py-2 items-center w-64 focus-within:border-primary transition-colors">
               <Search className="w-5 h-5 text-outline mr-2" />
               <input 
                 type="text" 
                 placeholder="Tìm kiếm sự kiện..." 
                 className="bg-transparent border-none outline-none w-full text-sm text-on-surface placeholder:text-outline p-0 focus:ring-0"
               />
             </div>
          )}

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex gap-6 items-center">
            {showNotifications && (
               <>
                 <a href="/" className="text-sm font-semibold text-primary hover:bg-surface-container-high px-4 py-2 rounded-lg">Home</a>
                 <a href="/resale" className="text-sm font-semibold text-on-surface-variant hover:bg-surface-container-high px-4 py-2 rounded-lg">Marketplace</a>
                 <a href="/seat-selection/1" className="text-sm font-semibold text-on-surface-variant hover:bg-surface-container-high px-4 py-2 rounded-lg">My Tickets</a>
                 <a href="/admin" className="text-sm font-semibold text-on-surface-variant hover:bg-surface-container-high px-4 py-2 rounded-lg">Account</a>
                 <button className="text-on-surface-variant p-2 hover:bg-surface-container-high rounded-full transition-colors ml-2">
                   <Bell className="w-5 h-5" />
                 </button>
               </>
            )}
          </nav>
          
          {showNotifications && !showSearch && (
            <button className="md:hidden text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-colors">
              <Bell className="w-6 h-6" />
            </button>
          )}

          {showSettings && (
             <button className="p-2 text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-full active:scale-95 cursor-pointer">
               <Settings className="w-6 h-6" />
             </button>
          )}

        </div>
      </div>
    </header>
  );
}
