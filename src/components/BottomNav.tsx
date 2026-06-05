import { useLocation, useNavigate } from 'react-router-dom';
import { Home, FileText, Wallet, User } from 'lucide-react';

const tabs = [
  { path: '/home', icon: Home, label: 'Home' },
  { path: '/deals', icon: FileText, label: 'Deals' },
  { path: '/wallet', icon: Wallet, label: 'Wallet' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gavel-card/95 backdrop-blur-lg border-t border-gavel-border z-50">
      <div className="max-w-lg mx-auto flex items-center justify-around h-16">
        {tabs.map(tab => {
          const isActive = location.pathname === tab.path || location.pathname.startsWith(tab.path + '/');
          const Icon = tab.icon;
          return (
            <button key={tab.path} onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${isActive ? 'text-gavel-cyan' : 'text-gavel-muted hover:text-white'}`}>
              <Icon size={22} className={isActive ? 'drop-shadow-[0_0_8px_rgba(0,229,255,0.5)]' : ''} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
