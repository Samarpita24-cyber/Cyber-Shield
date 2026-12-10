import React from 'react';
import {
  LayoutDashboard,
  ScanSearch,
  FileWarning,
  PhoneCall,
  Scale,
  User,
  LogOut,
  X,
} from 'lucide-react';
import type { PageId } from '../types';
import { BrandLogo } from './BrandLogo';

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onLogout: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItemConfig {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'classifier', label: 'Crime Classifier', icon: ScanSearch },
  { id: 'complaint', label: 'File a Complaint', icon: FileWarning },
  { id: 'emergency', label: 'Cybercrime Emergency Numbers', icon: PhoneCall },
  { id: 'lawyers', label: 'Lawyer Connect', icon: Scale },
  { id: 'profile', label: 'My Profile', icon: User },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onNavigate,
  onLogout,
  isMobileOpen,
  onCloseMobile,
}) => {
  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onCloseMobile();
  };

  const renderSidebarBody = (showCloseButton: boolean) => (
    <div className="flex flex-col h-full bg-[#141414] border-r border-[#242424]">
      {/* Brand header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#222222] shrink-0">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D2028] rounded-md cursor-pointer"
        >
          <BrandLogo size="sm" />
        </button>
        {showCloseButton && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-[#1E1E1E] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Primary navigation — strictly the 5 pages + Logout */}
      <nav aria-label="Main navigation" className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-left transition-colors duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#8D2028] text-white'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-[#1D1D1D]'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-white' : 'text-[#8E8E96]'
                }`}
              />
              <span className="leading-snug">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom logout action */}
      <div className="p-3 border-t border-[#222222] shrink-0">
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onLogout();
          }}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#D08A8F] hover:text-white hover:bg-[#241617] transition-colors duration-150 whitespace-nowrap cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 z-30">
        {renderSidebarBody(false)}
      </aside>

      {/* Mobile & tablet slide-over drawer */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/75"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[82vw] h-full z-10">
            {renderSidebarBody(true)}
          </div>
        </div>
      )}
    </>
  );
};
