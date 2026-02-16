import { Home, Search, Receipt, User } from 'lucide-react';
import { useState } from 'react';

type NavItem = 'home' | 'search' | 'orders' | 'account';

interface BottomNavProps {
  activeTab: NavItem;
  onTabChange: (tab: NavItem) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const navItems = [
    { id: 'home' as NavItem, label: 'Home', icon: Home },
    { id: 'search' as NavItem, label: 'Search', icon: Search },
    { id: 'orders' as NavItem, label: 'Orders', icon: Receipt },
    { id: 'account' as NavItem, label: 'Account', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-50">
      <div className="flex items-center justify-around h-16 max-w-screen-sm mx-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors"
            >
              <Icon
                className={`size-6 transition-colors ${
                  isActive ? 'text-orange-500' : 'text-gray-400'
                }`}
              />
              <span
                className={`text-xs transition-colors ${
                  isActive ? 'text-orange-500 font-medium' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
