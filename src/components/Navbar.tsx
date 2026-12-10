import React from 'react';
import { Menu } from 'lucide-react';
import type { DemoUser, PageId } from '../types';
import { getInitials } from '../utils/validation';

interface NavbarProps {
  activePage: PageId;
  user: DemoUser;
  onOpenMobileMenu: () => void;
  onNavigateProfile: () => void;
}

const PAGE_TITLES: Record<PageId, string> = {
  dashboard: 'Dashboard',
  classifier: 'Crime Classifier',
  complaint: 'File a Complaint',
  emergency: 'Cybercrime Emergency Numbers',
  lawyers: 'Lawyer Connect',
  profile: 'My Profile',
};

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  user,
  onOpenMobileMenu,
  onNavigateProfile,
}) => {
  return (
    <header className="sticky top-0 z-20 h-16 bg-[#101010]/95 backdrop-blur-sm border-b border-[#222222] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden w-10 h-10 -ml-1 rounded-lg flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-[#191919] transition-colors shrink-0 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-[#A1A1AA] whitespace-nowrap">
            CYBER SHIELD
          </span>
          <span className="hidden sm:inline text-[#3F3F46]" aria-hidden="true">
            /
          </span>
          <span className="font-medium text-white truncate">
            {PAGE_TITLES[activePage]}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onNavigateProfile}
        className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-[#191919] border border-[#262626] hover:border-[#383838] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D2028]"
        aria-label="Open My Profile"
      >
        <span className="w-7 h-7 rounded-md bg-[#8D2028] text-white text-xs font-semibold flex items-center justify-center shrink-0">
          {getInitials(user.name)}
        </span>
        <span className="hidden sm:block text-left max-w-[160px]">
          <span className="block text-xs font-medium text-white truncate leading-tight">
            {user.name}
          </span>
          <span className="block text-[11px] text-[#A1A1AA] truncate leading-tight">
            Demo Session
          </span>
        </span>
      </button>
    </header>
  );
};
