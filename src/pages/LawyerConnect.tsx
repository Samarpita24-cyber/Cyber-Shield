import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { SAMPLE_LAWYERS } from '../data/lawyers';
import {
  LAWYER_SPECIALISATIONS,
  type DemoUser,
  type LawyerProfile,
  type LawyerSpecialisation,
} from '../types';

interface LawyerConnectProps {
  user: DemoUser;
}

type FilterOption = 'All' | LawyerSpecialisation;

export const LawyerConnect: React.FC<LawyerConnectProps> = ({ user }) => {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');
  const [contactTarget, setContactTarget] = useState<LawyerProfile | null>(null);
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const visibleLawyers =
    selectedFilter === 'All'
      ? SAMPLE_LAWYERS
      : SAMPLE_LAWYERS.filter((lawyer) => lawyer.specialisation === selectedFilter);

  const handleOpenContact = (lawyer: LawyerProfile) => {
    setContactTarget(lawyer);
    setInquiryMessage('');
    setInquiryError(null);
    setInquirySubmitted(false);
  };

  const handleCloseModal = () => {
    setContactTarget(null);
    setInquiryMessage('');
    setInquiryError(null);
    setInquirySubmitted(false);
  };

  const handleSendDemoInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryMessage.trim().length < 10) {
      setInquiryError(
        'Please enter a short summary of at least 10 characters to test the demo contact flow.'
      );
      return;
    }
    setInquiryError(null);
    setInquirySubmitted(true);
  };

  return (
    <div className="max-w-6xl space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Lawyer Connect
        </h1>
        <p className="text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
          Browse fictional sample profiles of cyber law specialists across key
          practice areas. Profiles and contact actions are provided for
          demonstration purposes only and do not connect to practising lawyers.
        </p>
      </div>

      {/* Specialisation Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter lawyers by specialisation"
      >
        {(['All', ...LAWYER_SPECIALISATIONS] as FilterOption[]).map((option) => {
          const isActive = selectedFilter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setSelectedFilter(option)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#8D2028] text-white'
                  : 'bg-[#191919] text-[#A1A1AA] border border-[#262626] hover:text-white hover:border-[#3A3A3A]'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Lawyer Profile Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleLawyers.map((lawyer) => (
          <article
            key={lawyer.id}
            className="bg-[#191919] border border-[#262626] rounded-xl p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="w-12 h-12 rounded-lg border border-[#333333] flex items-center justify-center text-sm font-semibold text-white shrink-0"
                  style={{ backgroundColor: lawyer.avatarTone }}
                  aria-hidden="true"
                >
                  {lawyer.initials}
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-semibold text-white truncate">
                    {lawyer.name}
                  </h2>
                  <p className="text-xs text-[#A1A1AA] mt-0.5 truncate">
                    <span>{lawyer.specialisation}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      {lawyer.yearsOfExperience} yrs exp
                    </span>
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#D4D4D8] leading-relaxed">
                {lawyer.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#262626] flex items-center justify-between gap-3">
              <span className="text-xs text-[#71717A] truncate">
                Fictional Sample Profile
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleOpenContact(lawyer)}
                leftIcon={<Mail className="w-3.5 h-3.5" />}
              >
                Contact
              </Button>
            </div>
          </article>
        ))}
      </div>

      {/* Demo Contact Modal */}
      <Modal
        isOpen={Boolean(contactTarget)}
        onClose={handleCloseModal}
        title={contactTarget ? `Contact ${contactTarget.name}` : 'Contact Lawyer'}
        subtitle={
          contactTarget
            ? `${contactTarget.specialisation} · Fictional Sample Profile`
            : undefined
        }
      >
        {contactTarget && (
          <div className="space-y-5">
            {inquirySubmitted ? (
              <div className="space-y-5">
                <div className="p-4 rounded-lg bg-[#141414] border border-[#262626] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#8D2028] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-sm">
                    <p className="font-medium text-white">
                      Demonstration interaction completed
                    </p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Your sample message for {contactTarget.name} was simulated
                      in the interface. No email or legal consultation request
                      was sent because this is a fictional demonstration
                      profile.
                    </p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button variant="primary" onClick={handleCloseModal}>
                    Close
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSendDemoInquiry} className="space-y-4">
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  This dialog demonstrates how users will request legal guidance
                  in Phase 2. No real lawyer is contacted in this prototype.
                </p>

                <div className="space-y-1 text-xs">
                  <span className="text-[#A1A1AA]">Demo Sender: </span>
                  <span className="text-white font-medium">{user.name}</span>
                  <span className="text-[#A1A1AA]"> ({user.email})</span>
                </div>

                <div>
                  <label
                    htmlFor="lawyer-inquiry-message"
                    className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                  >
                    Brief Summary of Your Matter
                  </label>
                  <textarea
                    id="lawyer-inquiry-message"
                    rows={4}
                    value={inquiryMessage}
                    onChange={(e) => {
                      setInquiryMessage(e.target.value);
                      if (inquiryError) setInquiryError(null);
                    }}
                    placeholder="Outline the cybercrime category and question you would like to discuss..."
                    className="w-full rounded-lg bg-[#101010] border border-[#2A2A2A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#66666E] focus:outline-none focus:border-[#8D2028] transition-colors resize-y"
                  />
                </div>

                {inquiryError && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-[#241517] border border-[#4D2227] flex items-start gap-2 text-xs text-[#F2B8BC]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{inquiryError}</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleCloseModal}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    Send Demo Request
                  </Button>
                </div>
              </form>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
