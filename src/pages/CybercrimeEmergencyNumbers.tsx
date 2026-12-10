import React from 'react';
import { Phone, PhoneCall, ShieldAlert, AlertTriangle } from 'lucide-react';

interface EmergencyHelpline {
  number: string;
  title: string;
  detail: string;
  telHref: string;
  icon: React.ComponentType<{ className?: string }>;
}

const HELPLINES: EmergencyHelpline[] = [
  {
    number: '1930',
    title: 'National Cyber Crime Helpline',
    detail: 'Online Financial Fraud',
    telHref: 'tel:1930',
    icon: ShieldAlert,
  },
  {
    number: '112',
    title: 'National Emergency Number',
    detail: 'Immediate danger or emergencies',
    telHref: 'tel:112',
    icon: PhoneCall,
  },
];

export const CybercrimeEmergencyNumbers: React.FC = () => {
  return (
    <div className="max-w-4xl space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Cybercrime Emergency Numbers
        </h1>
        <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
          Quick access to official emergency helplines for online financial
          fraud and immediate safety assistance.
        </p>
      </div>

      {/* Important Notice */}
      <section
        aria-label="Important notice"
        className="bg-[#191919] border border-[#3A2224] rounded-xl p-5 flex items-start gap-3.5"
      >
        <AlertTriangle
          className="w-5 h-5 text-[#8D2028] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-white">Important Notice</h2>
          <p className="text-sm text-[#D4D4D8] leading-relaxed">
            If you are a victim of online financial fraud, call 1930
            immediately. For immediate danger, call 112.
          </p>
        </div>
      </section>

      {/* Helpline Rows */}
      <section aria-label="Emergency helpline numbers" className="space-y-4">
        {HELPLINES.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.number}
              className="bg-[#191919] border border-[#262626] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div
                  className="w-11 h-11 rounded-lg bg-[#222222] text-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="min-w-0 space-y-1">
                  <p className="text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums leading-none">
                    {item.number}
                  </p>
                  <h2 className="text-base font-semibold text-white leading-snug pt-0.5">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#A1A1AA]">{item.detail}</p>
                </div>
              </div>

              <a
                href={item.telHref}
                aria-label={`Call ${item.title} on ${item.number}`}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#8D2028] text-white text-sm font-semibold tracking-wide hover:bg-[#A42731] active:bg-[#731A20] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D2028] focus-visible:ring-offset-2 focus-visible:ring-offset-[#191919]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>CALL NOW</span>
              </a>
            </article>
          );
        })}
      </section>
    </div>
  );
};
