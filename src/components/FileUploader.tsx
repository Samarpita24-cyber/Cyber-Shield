import React, { useRef, useState } from 'react';
import {
  Upload,
  FileText,
  Trash2,
  AlertCircle,
  Check,
  Image as ImageIcon,
} from 'lucide-react';
import {
  extractEnglishTextFromImage,
  validateImageFile,
} from '../services/imageOCR';
import type { UploadedEvidence } from '../types';
import { formatFileSize } from '../utils/validation';
import { Button } from './Button';

interface FileUploaderProps {
  evidence: UploadedEvidence | null;
  onEvidenceChange: (evidence: UploadedEvidence | null) => void;
  onUseExtractedText: (text: string) => void;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
  evidence,
  onEvidenceChange,
  onUseExtractedText,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrStatus, setOcrStatus] = useState('');
  const [extractedText, setExtractedText] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [appliedNotice, setAppliedNotice] = useState(false);

  const handleFileSelected = (file: File) => {
    setErrorMessage(null);
    setAppliedNotice(false);

    const validationError = validateImageFile(file);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSelectedFile(file);
    setExtractedText('');
    setOcrProgress(0);
    setOcrStatus('');

    const reader = new FileReader();
    reader.onload = () => {
      onEvidenceChange({
        fileName: file.name,
        fileType: file.type || 'image/jpeg',
        fileSize: file.size,
        previewDataUrl: typeof reader.result === 'string' ? reader.result : undefined,
      });
    };
    reader.onerror = () => {
      setErrorMessage('Could not read the selected image file.');
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelected(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelected(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setExtractedText('');
    setErrorMessage(null);
    setOcrProgress(0);
    setOcrStatus('');
    setAppliedNotice(false);
    onEvidenceChange(null);
  };

  const handleExtractText = async () => {
    if (!selectedFile) {
      setErrorMessage('Please upload a JPG, JPEG, or PNG image before running OCR.');
      return;
    }

    setErrorMessage(null);
    setAppliedNotice(false);
    setIsExtracting(true);
    setOcrProgress(5);
    setOcrStatus('Loading English OCR engine');

    try {
      const text = await extractEnglishTextFromImage(selectedFile, (update) => {
        setOcrProgress(Math.max(5, update.progress));
        setOcrStatus(update.status);
      });
      setExtractedText(text);
      setOcrProgress(100);
      setOcrStatus('Extraction complete');
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Text extraction failed. Please try a clearer image.';
      setErrorMessage(message);
    } finally {
      setIsExtracting(false);
    }
  };

  const handleApplyText = () => {
    if (!extractedText.trim()) return;
    onUseExtractedText(extractedText.trim());
    setAppliedNotice(true);
    setTimeout(() => setAppliedNotice(false), 2500);
  };

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
        onChange={handleInputChange}
        className="hidden"
        aria-label="Upload handwritten complaint image"
      />

      {!evidence ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`rounded-lg border border-dashed p-6 text-center transition-colors ${
            isDragging
              ? 'border-[#8D2028] bg-[#1E1415]'
              : 'border-[#333333] bg-[#121212] hover:border-[#4A4A4A]'
          }`}
        >
          <Upload className="w-6 h-6 text-[#A1A1AA] mx-auto mb-3" />
          <p className="text-sm font-medium text-white">
            Drag and drop a handwritten English complaint image
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            Supports JPG, JPEG, and PNG up to 10 MB · English OCR only
          </p>
          <div className="mt-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              Browse Files
            </Button>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-[#2A2A2A] bg-[#121212] p-4 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="w-full sm:w-40 h-32 rounded-lg bg-[#191919] border border-[#262626] overflow-hidden flex items-center justify-center shrink-0">
              {evidence.previewDataUrl ? (
                <img
                  src={evidence.previewDataUrl}
                  alt={`Preview of ${evidence.fileName}`}
                  className="w-full h-full object-contain"
                />
              ) : (
                <ImageIcon className="w-6 h-6 text-[#A1A1AA]" />
              )}
            </div>

            <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-white truncate">
                  {evidence.fileName}
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA] font-mono tabular-nums">
                  {formatFileSize(evidence.fileSize)} · English OCR
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleExtractText}
                  isLoading={isExtracting}
                  disabled={!selectedFile}
                  leftIcon={<FileText className="w-3.5 h-3.5" />}
                >
                  {isExtracting ? 'Extracting Text...' : 'Extract Text'}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isExtracting}
                >
                  Replace
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRemoveImage}
                  disabled={isExtracting}
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                >
                  Remove
                </Button>
              </div>
            </div>
          </div>

          {isExtracting && (
            <div className="space-y-1.5" role="status" aria-live="polite">
              <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                <span className="capitalize truncate">{ocrStatus}</span>
                <span className="font-mono tabular-nums text-white">
                  {ocrProgress}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#242424] overflow-hidden">
                <div
                  className="h-full bg-[#8D2028] transition-all duration-200"
                  style={{ width: `${ocrProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="p-3 rounded-lg bg-[#241517] border border-[#4D2227] flex items-start gap-2.5 text-xs text-[#F2B8BC]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {extractedText !== '' && (
        <div className="space-y-3 pt-1">
          <div>
            <label
              htmlFor="ocr-extracted-editor"
              className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
            >
              Extracted English Text (review and correct any OCR mistakes)
            </label>
            <textarea
              id="ocr-extracted-editor"
              rows={4}
              value={extractedText}
              onChange={(e) => setExtractedText(e.target.value)}
              className="w-full rounded-lg bg-[#101010] border border-[#2A2A2A] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#8D2028] transition-colors resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleApplyText}
              leftIcon={<Check className="w-3.5 h-3.5" />}
            >
              Use This Text
            </Button>

            {appliedNotice && (
              <span className="text-xs text-white" role="status">
                Extracted text transferred into complaint description.
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
