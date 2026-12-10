import React, { useEffect, useState } from 'react';
import {
  Mic,
  FileImage,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { Button } from '../components/Button';
import { ComplaintPreview } from '../components/ComplaintPreview';
import { FileUploader } from '../components/FileUploader';
import { Modal } from '../components/Modal';
import { VoiceInput } from '../components/VoiceInput';
import {
  CRIME_CATEGORIES,
  type ClassifierTransferData,
  type ComplaintRecord,
  type CrimeCategory,
  type DemoUser,
  type UploadedEvidence,
} from '../types';
import {
  formatDateTime,
  generateComplaintReferenceId,
} from '../utils/validation';

interface ComplaintFormProps {
  user: DemoUser;
  complaints: ComplaintRecord[];
  initialTransfer: ClassifierTransferData | null;
  onClearTransfer: () => void;
  onSubmitComplaint: (record: ComplaintRecord) => void;
  onDeleteComplaint: (referenceId: string) => void;
}

type AssistiveTab = 'voice' | 'ocr';

export const ComplaintForm: React.FC<ComplaintFormProps> = ({
  user,
  complaints,
  initialTransfer,
  onClearTransfer,
  onSubmitComplaint,
  onDeleteComplaint,
}) => {
  const [category, setCategory] = useState<CrimeCategory>(
    initialTransfer?.category ?? 'Financial Fraud'
  );
  const [description, setDescription] = useState(
    initialTransfer?.description ?? ''
  );
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [evidence, setEvidence] = useState<UploadedEvidence | null>(null);
  const [activeTool, setActiveTool] = useState<AssistiveTab>('voice');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [transferNotice, setTransferNotice] = useState(Boolean(initialTransfer));
  const [submittedRecord, setSubmittedRecord] = useState<ComplaintRecord | null>(
    null
  );
  const [selectedRecord, setSelectedRecord] = useState<ComplaintRecord | null>(
    null
  );

  useEffect(() => {
    if (initialTransfer) {
      setCategory(initialTransfer.category);
      setDescription(initialTransfer.description);
      setTransferNotice(true);
      setValidationError(null);
      onClearTransfer();
    }
  }, [initialTransfer, onClearTransfer]);

  const appendToDescription = (incomingText: string) => {
    const cleanIncoming = incomingText.trim();
    if (!cleanIncoming) return;
    setDescription((prev) => {
      const existing = prev.trim();
      if (!existing) return cleanIncoming;
      return `${existing}\n\n${cleanIncoming}`;
    });
    if (validationError) setValidationError(null);
  };

  const handleReset = () => {
    setDescription('');
    setCategory('Financial Fraud');
    setIsAnonymous(false);
    setEvidence(null);
    setValidationError(null);
    setTransferNotice(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const trimmedDesc = description.trim();
    if (trimmedDesc.length < 15) {
      setValidationError(
        'Please provide an incident description of at least 15 characters before submitting.'
      );
      return;
    }

    if (!CRIME_CATEGORIES.includes(category)) {
      setValidationError('Please select a valid cybercrime category.');
      return;
    }

    const newRecord: ComplaintRecord = {
      referenceId: generateComplaintReferenceId(),
      description: trimmedDesc,
      category,
      isAnonymous,
      reporterDisplayName: isAnonymous ? 'Anonymous' : user.name,
      reporterEmail: isAnonymous ? null : user.email,
      evidenceFileName: evidence?.fileName ?? null,
      evidencePreviewUrl: evidence?.previewDataUrl ?? null,
      createdAt: new Date().toISOString(),
    };

    onSubmitComplaint(newRecord);
    setSubmittedRecord(newRecord);
    handleReset();
  };

  return (
    <div className="max-w-6xl space-y-10">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          File a Complaint
        </h1>
        <p className="text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
          Complete the incident details below using keyboard input, browser
          English voice dictation, or handwritten English image OCR. All
          submissions are stored locally as demonstration records.
        </p>
      </div>

      {transferNotice && (
        <div className="p-3.5 rounded-lg bg-[#191919] border border-[#353535] flex items-center justify-between gap-3 text-xs text-[#D4D4D8]">
          <span>
            Description and suggested category transferred from Crime Classifier.
            You may edit any details before submitting.
          </span>
          <button
            type="button"
            onClick={() => setTransferNotice(false)}
            className="text-[#A1A1AA] hover:text-white whitespace-nowrap cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main 2-Column Split: Form + Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-[#191919] border border-[#262626] rounded-xl p-6 space-y-6"
          noValidate
        >
          {/* Crime Category */}
          <div>
            <label
              htmlFor="complaint-category"
              className="block text-sm font-medium text-white mb-2"
            >
              Crime Category
            </label>
            <select
              id="complaint-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as CrimeCategory)}
              className="w-full h-10 rounded-lg bg-[#101010] border border-[#2A2A2A] px-3.5 text-sm text-white focus:outline-none focus:border-[#8D2028] transition-colors"
            >
              {CRIME_CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-[#191919] text-white">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Incident Description */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="complaint-description"
                className="text-sm font-medium text-white"
              >
                Incident Description
              </label>
              <span className="text-xs text-[#A1A1AA] font-mono tabular-nums">
                {description.trim().length} chars
              </span>
            </div>
            <textarea
              id="complaint-description"
              rows={6}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Include dates, platforms, transaction references, usernames, or URLs related to the cybercrime incident..."
              className="w-full rounded-lg bg-[#101010] border border-[#2A2A2A] px-3.5 py-3 text-sm text-white placeholder:text-[#66666E] focus:outline-none focus:border-[#8D2028] transition-colors resize-y leading-relaxed"
              required
            />
          </div>

          {/* Assistive Input Tabs: Voice Filing & Handwritten English OCR */}
          <div className="pt-4 border-t border-[#262626] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-sm font-medium text-white">
                Assistive Input Tools
              </span>

              <div
                className="inline-flex p-1 rounded-lg bg-[#101010] border border-[#262626] self-start"
                role="tablist"
                aria-label="Assistive complaint input methods"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTool === 'voice'}
                  onClick={() => setActiveTool('voice')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    activeTool === 'voice'
                      ? 'bg-[#8D2028] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  Voice Input
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTool === 'ocr'}
                  onClick={() => setActiveTool('ocr')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    activeTool === 'ocr'
                      ? 'bg-[#8D2028] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  <FileImage className="w-3.5 h-3.5" />
                  Handwritten Upload
                </button>
              </div>
            </div>

            {activeTool === 'voice' ? (
              <VoiceInput onInsertText={appendToDescription} />
            ) : (
              <FileUploader
                evidence={evidence}
                onEvidenceChange={setEvidence}
                onUseExtractedText={appendToDescription}
              />
            )}
          </div>

          {/* Anonymous Mode Toggle */}
          <div className="pt-4 border-t border-[#262626] space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-[#A1A1AA]" />
                  <span
                    id="anonymous-mode-label"
                    className="text-sm font-medium text-white"
                  >
                    Anonymous Mode
                  </span>
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Hide your display name and email in the complaint preview and
                  saved demonstration record while keeping the description and
                  uploaded image intact.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isAnonymous}
                aria-labelledby="anonymous-mode-label"
                onClick={() => setIsAnonymous((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D2028] focus-visible:ring-offset-2 focus-visible:ring-offset-[#191919] cursor-pointer ${
                  isAnonymous
                    ? 'bg-[#8D2028] border-[#8D2028]'
                    : 'bg-[#101010] border-[#333333]'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-150 ${
                    isAnonymous ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <p className="text-xs text-[#8E8E96] leading-relaxed">
              Prototype notice: Anonymous Mode only hides your identity within
              this demonstration interface. It does not provide legally or
              technically guaranteed anonymity.
            </p>
          </div>

          {validationError && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#241517] border border-[#4D2227] flex items-start gap-2.5 text-xs text-[#F2B8BC]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Submit Row */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Button type="submit" variant="primary" size="lg">
                Submit Complaint
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="md"
                onClick={handleReset}
                leftIcon={<RotateCcw className="w-4 h-4" />}
              >
                Reset
              </Button>
            </div>
          </div>
        </form>

        {/* Live Preview Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <ComplaintPreview
            user={user}
            category={category}
            description={description}
            isAnonymous={isAnonymous}
            evidence={evidence}
          />
        </div>
      </div>

      {/* Submitted Demonstration Complaints List */}
      <section aria-label="Submitted demonstration complaints" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Submitted Demonstration Complaints
            </h2>
            <p className="text-xs text-[#A1A1AA] mt-0.5">
              Saved locally in this browser · Demonstration records only, not
              officially filed police complaints.
            </p>
          </div>
          <span className="text-xs text-[#A1A1AA] font-mono tabular-nums">
            {complaints.length} {complaints.length === 1 ? 'record' : 'records'}
          </span>
        </div>

        {complaints.length === 0 ? (
          <div className="bg-[#191919] border border-[#262626] rounded-xl p-6 text-sm text-[#A1A1AA]">
            No demonstration complaints have been submitted yet. Fill out the
            form above to generate a demo reference ID.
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
                    <th className="py-3 px-4 font-medium">Submitted</th>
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

      {/* Submission Confirmation Modal */}
      <Modal
        isOpen={Boolean(submittedRecord)}
        onClose={() => setSubmittedRecord(null)}
        title="Demonstration Complaint Recorded"
        subtitle="Saved locally in your browser’s LocalStorage"
      >
        {submittedRecord && (
          <div className="space-y-5">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#141414] border border-[#262626]">
              <CheckCircle2 className="w-5 h-5 text-[#8D2028] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs text-[#A1A1AA]">
                  Demo Complaint Reference ID
                </p>
                <p className="text-lg font-bold font-mono tabular-nums text-white">
                  {submittedRecord.referenceId}
                </p>
              </div>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-xs text-[#A1A1AA]">Category</dt>
                <dd className="text-white font-medium text-right">
                  {submittedRecord.category}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-xs text-[#A1A1AA]">Reporter</dt>
                <dd className="text-white font-medium text-right">
                  {submittedRecord.isAnonymous
                    ? 'Anonymous'
                    : submittedRecord.reporterDisplayName}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-xs text-[#A1A1AA]">Timestamp</dt>
                <dd className="text-xs text-[#D4D4D8] font-mono tabular-nums text-right">
                  {formatDateTime(submittedRecord.createdAt)}
                </dd>
              </div>
              {submittedRecord.evidenceFileName && (
                <div className="flex justify-between gap-4">
                  <dt className="text-xs text-[#A1A1AA]">Evidence File</dt>
                  <dd className="text-xs text-[#D4D4D8] text-right truncate max-w-[240px]">
                    {submittedRecord.evidenceFileName}
                  </dd>
                </div>
              )}
            </dl>

            <p className="text-xs text-[#A1A1AA] pt-3 border-t border-[#262626] leading-relaxed">
              This is a demonstration record stored only on your device. It is
              not an officially filed police complaint.
            </p>

            <div className="flex justify-end">
              <Button
                variant="primary"
                onClick={() => setSubmittedRecord(null)}
              >
                Done
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* View Complaint Detail Modal */}
      <Modal
        isOpen={Boolean(selectedRecord)}
        onClose={() => setSelectedRecord(null)}
        title={selectedRecord ? selectedRecord.referenceId : 'Complaint Details'}
        subtitle="Demonstration record · LocalStorage"
      >
        {selectedRecord && (
          <div className="space-y-5">
            <dl className="space-y-3 text-sm">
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
              {!selectedRecord.isAnonymous && selectedRecord.reporterEmail && (
                <div className="flex justify-between gap-4">
                  <dt className="text-xs text-[#A1A1AA]">Email</dt>
                  <dd className="text-xs text-[#D4D4D8] font-mono text-right break-all">
                    {selectedRecord.reporterEmail}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-xs text-[#A1A1AA]">Submitted</dt>
                <dd className="text-xs text-[#D4D4D8] font-mono tabular-nums text-right">
                  {formatDateTime(selectedRecord.createdAt)}
                </dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-[#262626] space-y-2">
              <h3 className="text-xs text-[#A1A1AA]">Incident Description</h3>
              <p className="text-sm text-[#E4E4E7] leading-relaxed whitespace-pre-wrap break-words">
                {selectedRecord.description}
              </p>
            </div>

            {selectedRecord.evidenceFileName && (
              <div className="pt-4 border-t border-[#262626] space-y-2">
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
