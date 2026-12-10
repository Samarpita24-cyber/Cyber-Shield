import React from 'react';
import { EyeOff, User, Paperclip } from 'lucide-react';
import type { CrimeCategory, DemoUser, UploadedEvidence } from '../types';

interface ComplaintPreviewProps {
  user: DemoUser;
  category: CrimeCategory;
  description: string;
  isAnonymous: boolean;
  evidence: UploadedEvidence | null;
}

export const ComplaintPreview: React.FC<ComplaintPreviewProps> = ({
  user,
  category,
  description,
  isAnonymous,
  evidence,
}) => {
  return (
    <section
      aria-label="Live complaint preview"
      className="bg-[#191919] border border-[#262626] rounded-xl p-6 space-y-5"
    >
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#262626]">
        <div>
          <h2 className="text-base font-semibold text-white">
            Complaint Preview
          </h2>
          <p className="text-xs text-[#A1A1AA] mt-0.5">
            Live demonstration summary before submission
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium shrink-0">
          {isAnonymous ? (
            <span className="inline-flex items-center gap-1.5 text-[#E8A3A8]">
              <EyeOff className="w-3.5 h-3.5 text-[#8D2028]" />
              Anonymous Mode On
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
              <User className="w-3.5 h-3.5" />
              Standard Identity
            </span>
          )}
        </div>
      </div>

      <dl className="space-y-4 text-sm">
        <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
          <dt className="text-xs text-[#A1A1AA]">Reporter</dt>
          <dd className="font-medium text-white text-left sm:text-right">
            {isAnonymous ? 'Anonymous' : user.name}
          </dd>
        </div>

        {!isAnonymous && (
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-xs text-[#A1A1AA]">Contact Email</dt>
            <dd className="text-xs text-[#D4D4D8] font-mono text-left sm:text-right break-all">
              {user.email}
            </dd>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
          <dt className="text-xs text-[#A1A1AA]">Crime Category</dt>
          <dd className="font-medium text-white text-left sm:text-right">
            {category}
          </dd>
        </div>

        <div className="pt-3 border-t border-[#262626]">
          <dt className="text-xs text-[#A1A1AA] mb-2">Incident Description</dt>
          <dd className="text-sm text-[#E4E4E7] leading-relaxed whitespace-pre-wrap break-words min-h-[84px]">
            {description.trim() ? (
              description
            ) : (
              <span className="text-[#66666E]">
                Your incident details will appear here as you type, dictate, or
                extract text from an image.
              </span>
            )}
          </dd>
        </div>

        <div className="pt-3 border-t border-[#262626]">
          <dt className="text-xs text-[#A1A1AA] mb-2">Attached Evidence</dt>
          <dd>
            {evidence ? (
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-white">
                  <Paperclip className="w-3.5 h-3.5 text-[#A1A1AA] shrink-0" />
                  <span className="truncate">{evidence.fileName}</span>
                </div>
                {evidence.previewDataUrl && (
                  <div className="rounded-lg bg-[#121212] border border-[#262626] p-2">
                    <img
                      src={evidence.previewDataUrl}
                      alt={`Attached evidence preview: ${evidence.fileName}`}
                      className="max-h-36 mx-auto object-contain rounded"
                    />
                  </div>
                )}
              </div>
            ) : (
              <span className="text-xs text-[#66666E]">
                No image attached
              </span>
            )}
          </dd>
        </div>
      </dl>

      <div className="pt-4 border-t border-[#262626] text-xs text-[#A1A1AA] leading-relaxed">
        Demonstration record only. Submitting this form stores a local browser
        entry and does not file an official police complaint.
      </div>
    </section>
  );
};
