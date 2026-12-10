import React, { useState } from 'react';
import {
  LogOut,
  Eye,
  Trash2,
  Check,
  AlertCircle,
  FileWarning,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import type { ComplaintRecord, DemoUser, PageId } from '../types';
import { formatDateTime, getInitials } from '../utils/validation';

interface ProfileProps {
  user: DemoUser;
  complaints: ComplaintRecord[];
  onUpdateName: (newName: string) => void;
  onDeleteComplaint: (referenceId: string) => void;
  onClearAllComplaints: () => void;
  onNavigate: (page: PageId) => void;
  onLogout: () => void;
}

export const Profile: React.FC<ProfileProps> = ({
  user,
  complaints,
  onUpdateName,
  onDeleteComplaint,
  onClearAllComplaints,
  onNavigate,
  onLogout,
}) => {
  const [displayName, setDisplayName] = useState(user.name);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<ComplaintRecord | null>(
    null
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveMessage(null);
    setNameError(null);

    if (!displayName.trim()) {
      setNameError('Display name cannot be empty.');
      return;
    }

    onUpdateName(displayName.trim());
    setSaveMessage('Demo profile name updated.');
    window.setTimeout(() => setSaveMessage(null), 2500);
  };

  return (
    <div className="max-w-5xl space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            My Profile
          </h1>
          <p className="text-sm text-[#A1A1AA]">
            Manage your local demonstration session and inspect saved demo
            complaint records.
          </p>
        </div>

        <Button
          variant="danger"
          size="sm"
          onClick={onLogout}
          leftIcon={<LogOut className="w-4 h-4" />}
        >
          Logout
        </Button>
      </div>

      {/* Session Account Panel */}
      <section className="bg-[#191919] border border-[#262626] rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-4 pb-5 border-b border-[#262626]">
          <div className="w-12 h-12 rounded-lg bg-[#8D2028] text-white font-semibold text-base flex items-center justify-center shrink-0">
            {getInitials(user.name)}
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-white truncate">
              {user.name}
            </h2>
            <p className="text-xs text-[#A1A1AA] font-mono truncate">
              {user.email} · Session started {formatDateTime(user.createdAt)}
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="max-w-md space-y-4">
          <div>
            <label
              htmlFor="profile-display-name"
              className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
            >
              Demo Display Name
            </label>
            <input
              id="profile-display-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full h-10 rounded-lg bg-[#101010] border border-[#2A2A2A] px-3.5 text-sm text-white focus:outline-none focus:border-[#8D2028] transition-colors"
            />
          </div>

          {nameError && (
            <div
              role="alert"
              className="flex items-center gap-2 text-xs text-[#F2B8BC]"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{nameError}</span>
            </div>
          )}

          <div className="flex items-center gap-3">
            <Button type="submit" variant="primary" size="sm">
              Save Changes
            </Button>
            {saveMessage && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 text-xs text-white"
              >
                <Check className="w-3.5 h-3.5 text-[#8D2028]" />
                {saveMessage}
              </span>
            )}
          </div>
        </form>

        <p className="text-xs text-[#71717A] pt-4 border-t border-[#262626]">
          Demonstration session only: no account exists on a backend server.
          Clearing browser data or logging out ends this local session.
        </p>
      </section>

      {/* Saved Complaints History */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">
              My Demonstration Complaints
            </h2>
            <p className="text-xs text-[#A1A1AA] mt-0.5">
              Demonstration records stored in LocalStorage · Not officially
              filed police complaints.
            </p>
          </div>

          {complaints.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearAllComplaints}
              leftIcon={<Trash2 className="w-3.5 h-3.5" />}
            >
              Clear All Demo Records
            </Button>
          )}
        </div>

        {complaints.length === 0 ? (
          <div className="bg-[#191919] border border-[#262626] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-white">
                No demonstration complaints yet
              </p>
              <p className="text-xs text-[#A1A1AA]">
                Draft a cybercrime complaint to see your generated demo
                reference IDs here.
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onNavigate('complaint')}
              leftIcon={<FileWarning className="w-4 h-4" />}
            >
              File a Complaint
            </Button>
          </div>
        ) : (
          <div className="bg-[#191919] border border-[#262626] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#262626] text-xs text-[#A1A1AA]">
                    <th className="py-3 px-4 font-medium">Reference ID</th>
                    <th className="py-3 px-4 font-medium">Category</th>
                    <th className="py-3 px-4 font-medium">Reporter</th>
                    <th className="py-3 px-4 font-medium">Date</th>
                    <th className="py-3 px-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242424] text-sm">
                  {complaints.map((item) => (
                    <tr
                      key={item.referenceId}
                      className="hover:bg-[#202020] transition-colors"
                    >
                      <td className="py-3.5 px-4 font-mono text-xs text-white tabular-nums whitespace-nowrap">
                        {item.referenceId}
                      </td>
                      <td className="py-3.5 px-4 text-white whitespace-nowrap">
                        {item.category}
                      </td>
                      <td className="py-3.5 px-4 text-[#D4D4D8] whitespace-nowrap">
                        {item.isAnonymous
                          ? 'Anonymous'
                          : item.reporterDisplayName}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#A1A1AA] font-mono tabular-nums whitespace-nowrap">
                        {formatDateTime(item.createdAt)}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setSelectedRecord(item)}
                            leftIcon={<Eye className="w-3.5 h-3.5" />}
                          >
                            View
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDeleteComplaint(item.referenceId)}
                            aria-label={`Delete record ${item.referenceId}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Complaint Detail Modal */}
      <Modal
        isOpen={Boolean(selectedRecord)}
        onClose={() => setSelectedRecord(null)}
        title={selectedRecord ? selectedRecord.referenceId : 'Complaint Record'}
        subtitle="Demonstration record · LocalStorage"
      >
        {selectedRecord && (
          <div className="space-y-4">
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-xs text-[#A1A1AA]">Category</dt>
                <dd className="text-white font-medium text-right">
                  {selectedRecord.category}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-xs text-[#A1A1AA]">Reporter</dt>
                <dd className="text-white font-medium text-right">
                  {selectedRecord.isAnonymous
                    ? 'Anonymous'
                    : selectedRecord.reporterDisplayName}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-xs text-[#A1A1AA]">Submitted</dt>
                <dd className="text-xs text-[#D4D4D8] font-mono tabular-nums text-right">
                  {formatDateTime(selectedRecord.createdAt)}
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#262626] space-y-1.5">
              <h3 className="text-xs text-[#A1A1AA]">Incident Description</h3>
              <p className="text-sm text-[#E4E4E7] leading-relaxed whitespace-pre-wrap break-words">
                {selectedRecord.description}
              </p>
            </div>

            {selectedRecord.evidenceFileName && (
              <div className="pt-3 border-t border-[#262626] space-y-1.5">
                <h3 className="text-xs text-[#A1A1AA]">Attached Evidence</h3>
                <p className="text-xs text-white">
                  {selectedRecord.evidenceFileName}
                </p>
                {selectedRecord.evidencePreviewUrl && (
                  <div className="rounded-lg bg-[#101010] border border-[#262626] p-2">
                    <img
                      src={selectedRecord.evidencePreviewUrl}
                      alt={`Evidence: ${selectedRecord.evidenceFileName}`}
                      className="max-h-48 mx-auto object-contain rounded"
                    />
                  </div>
                )}
              </div>
            )}

            <p className="text-xs text-[#A1A1AA] pt-3 border-t border-[#262626]">
              Demonstration record only — not an officially filed police
              complaint.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};
