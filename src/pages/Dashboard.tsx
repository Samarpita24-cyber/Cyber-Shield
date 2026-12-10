import React from 'react';
import { ScanSearch, FileWarning, Scale, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import type { DemoUser, PageId } from '../types';

interface DashboardProps {
  user: DemoUser;
  onNavigate: (page: PageId) => void;
}

interface QuickAction {
  id: PageId;
  title: string;
  description: string;
  cta: string;
  icon: React.ComponentType<{ className?: string }>;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'classifier',
    title: 'Analyse Cybercrime',
    description:
      'Describe an incident to get a suggested cybercrime category, explanation, and immediate safety steps.',
    cta: 'Open Classifier',
    icon: ScanSearch,
  },
  {
    id: 'complaint',
    title: 'File a Complaint',
    description:
      'Draft a structured complaint with optional Anonymous Mode, English voice input, or handwritten OCR.',
    cta: 'Start Complaint',
    icon: FileWarning,
  },
  {
    id: 'lawyers',
    title: 'Lawyer Connect',
    description:
      'Browse sample legal profiles specialising in cybercrime, online financial fraud, data privacy, and IT law.',
    cta: 'Browse Lawyers',
    icon: Scale,
  },
];

export const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  return (
    <div className="max-w-5xl space-y-10">
      {/* Brand & Welcome Header */}
      <section className="space-y-5 pb-8 border-b border-[#242424]">
        <BrandLogo size="md" />
        <div className="space-y-2.5 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Welcome back, {user.name}
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            CYBER SHIELD is a smart platform for reporting, tracking, and
            preventing cybercrime. Choose an action below to classify an
            incident, prepare a complaint, or explore cyber law specialists.
          </p>
        </div>
      </section>

      {/* Core Quick Access Actions */}
      <section aria-label="Primary actions" className="space-y-4">
        <h2 className="text-sm font-medium text-[#A1A1AA]">Quick Access</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={() => onNavigate(action.id)}
                className="group text-left bg-[#191919] border border-[#262626] hover:border-[#8D2028] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D2028]"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#222222] group-hover:bg-[#8D2028] flex items-center justify-center text-white transition-colors duration-150">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-white">
                      {action.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {action.description}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
                  <span>{action.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
