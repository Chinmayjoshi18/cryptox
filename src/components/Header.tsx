import { Settings, User, ChevronDown, LogOut, Wallet } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTradingStore } from '../store/useTradingStore';
import { useAuthStore } from '../store/useAuthStore';
import SettingsPanel from './SettingsPanel';
import TradingModeSelector from './TradingModeSelector';
import LeverageSelector from './LeverageSelector';
import MarginModeSelector from './MarginModeSelector';

export default function Header() {
  const navigate = useNavigate();
  const balances = useTradingStore((state) => state.balances);
  const usdtBalance = balances.find((b) => b.currency === 'USDT');
  const { user, signOut } = useAuthStore();
  
  const [showSettings, setShowSettings] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showUserMenu]);

  const handleLogout = async () => {
    await signOut();
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <header className="bg-dark-bg border-b border-dark-border h-14 flex items-center justify-between px-4">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-600 rounded flex items-center justify-center font-bold text-white">
            C
          </div>
          <span className="font-bold text-lg">CryptoX</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-2">
          <TradingModeSelector />
          <MarginModeSelector />
          <LeverageSelector />
        </nav>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            {/* User Balance */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-dark-surface2 rounded">
              <Wallet className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium">
                {usdtBalance?.total.toFixed(2)} USDT
              </span>
            </div>

            {/* User Menu */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-1.5 hover:bg-dark-surface2 rounded transition-colors"
              >
                <div className="w-7 h-7 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center font-semibold text-white text-sm">
                  {user.email?.[0].toUpperCase()}
                </div>
                <span className="hidden md:block text-sm font-medium max-w-[120px] truncate">
                  {user.email?.split('@')[0]}
                </span>
                <ChevronDown className={`w-4 h-4 text-dark-textSecondary transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-dark-surface border border-dark-border rounded-lg shadow-xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-dark-border">
                    <p className="text-sm font-medium text-dark-text truncate">{user.email}</p>
                    <p className="text-xs text-dark-textSecondary mt-0.5">Paper Trading Account</p>
                  </div>
                  
                  <div className="p-1">
                    <button
                      onClick={() => {
                        setShowSettings(true);
                        setShowUserMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 hover:bg-dark-surface2 rounded transition-colors text-left"
                    >
                      <Settings className="w-4 h-4 text-dark-textSecondary" />
                      <span className="text-sm">Settings</span>
                    </button>
                    
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2 hover:bg-dark-surface2 rounded transition-colors text-left text-danger"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : null}
      </div>

      <SettingsPanel isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </header>
  );
}


