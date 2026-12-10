import React, { useState } from 'react';
import {
  ScanSearch,
  ArrowRight,
  RotateCcw,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '../components/Button';
import {
  classifyIncidentOffline,
  SAMPLE_INCIDENTS,
} from '../services/crimeClassifier';
import type { ClassificationResult, ClassifierTransferData } from '../types';

interface CrimeClassifierProps {
  onTransferToComplaint: (data: ClassifierTransferData) => void;
}

export const CrimeClassifier: React.FC<CrimeClassifierProps> = ({
  onTransferToComplaint,
}) => {
  const [incidentText, setIncidentText] = useState('');
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyse = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmed = incidentText.trim();
    if (trimmed.length < 10) {
      setError(
        'Please describe the incident in at least 10 characters so the offline classifier can evaluate it.'
      );
      return;
    }

    setIsAnalysing(true);
    setResult(null);

    window.setTimeout(() => {
      const classification = classifyIncidentOffline(trimmed);
      setResult(classification);
      setIsAnalysing(false);
    }, 550);
  };

  const handleSelectSample = (sampleText: string) => {
    setIncidentText(sampleText);
    setError(null);
    setResult(null);
  };

  const handleReset = () => {
    setIncidentText('');
    setResult(null);
    setError(null);
  };

  const handleTransfer = () => {
    if (!result) return;
    onTransferToComplaint({
      description: incidentText.trim(),
      category: result.category,
    });
  };

  return (
    <div className="max-w-5xl space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Crime Classifier
        </h1>
        <p className="text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
          Describe what happened to receive a suggested cybercrime category and
          immediate safety guidance. Powered by an offline, local keyword-based
          demonstration classifier (not a live AI model).
        </p>
      </div>

      {/* Input Section */}
      <form
        onSubmit={handleAnalyse}
        className="bg-[#191919] border border-[#262626] rounded-xl p-6 space-y-5"
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="classifier-incident-input"
              className="text-sm font-medium text-white"
            >
              Incident Description
            </label>
            <span className="text-xs text-[#A1A1AA] font-mono tabular-nums">
              {incidentText.trim().length} characters
            </span>
          </div>
          <textarea
            id="classifier-incident-input"
            rows={6}
            value={incidentText}
            onChange={(e) => {
              setIncidentText(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Describe the incident in plain English — for example, suspicious links clicked, unauthorised bank transfers, impersonation accounts, malware downloads, or threatening messages..."
            className="w-full rounded-lg bg-[#101010] border border-[#2A2A2A] px-4 py-3 text-sm text-white placeholder:text-[#66666E] focus:outline-none focus:border-[#8D2028] transition-colors resize-y leading-relaxed"
          />
        </div>

        {/* Sample test prompts */}
        <div className="space-y-2">
          <p className="text-xs text-[#A1A1AA]">Try a sample incident:</p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_INCIDENTS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => handleSelectSample(sample.text)}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-[#121212] text-[#D4D4D8] border border-[#2A2A2A] hover:border-[#444444] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-lg bg-[#241517] border border-[#4D2227] flex items-start gap-2.5 text-xs text-[#F2B8BC]"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            type="submit"
            variant="primary"
            isLoading={isAnalysing}
            leftIcon={<ScanSearch className="w-4 h-4" />}
          >
            {isAnalysing ? 'Analysing Incident...' : 'Analyse Incident'}
          </Button>

          {(incidentText || result) && (
            <Button
              type="button"
              variant="ghost"
              onClick={handleReset}
              disabled={isAnalysing}
              leftIcon={<RotateCcw className="w-4 h-4" />}
            >
              Clear
            </Button>
          )}
        </div>
      </form>

      {/* Loading State */}
      {isAnalysing && (
        <div
          role="status"
          aria-live="polite"
          className="bg-[#191919] border border-[#262626] rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-white">
              Evaluating incident keywords locally...
            </span>
            <span className="text-xs text-[#A1A1AA]">Offline Classifier</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#242424] overflow-hidden">
            <div className="h-full w-2/3 bg-[#8D2028] animate-pulse" />
          </div>
        </div>
      )}

      {/* Classification Result */}
      {result && !isAnalysing && (
        <section
          aria-label="Classification result"
          className="bg-[#191919] border border-[#262626] rounded-xl p-6 space-y-6"
        >
          {/* Result Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#262626]">
            <div className="space-y-1">
              <p className="text-xs text-[#A1A1AA]">Suggested Crime Category</p>
              <h2 className="text-2xl font-bold text-white">
                {result.category}
              </h2>
            </div>

            <div className="sm:text-right space-y-1.5 min-w-[180px]">
              <div className="flex sm:justify-end items-baseline gap-2">
                <span className="text-2xl font-semibold text-white font-mono tabular-nums">
                  {result.demoConfidence}%
                </span>
                <span className="text-xs text-[#A1A1AA]">Demo Estimate</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#262626] overflow-hidden">
                <div
                  className="h-full bg-[#8D2028] transition-all duration-300"
                  style={{ width: `${result.demoConfidence}%` }}
                />
              </div>
            </div>
          </div>

          {/* Explanation */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-white">Explanation</h3>
            <p className="text-sm text-[#D4D4D8] leading-relaxed">
              {result.explanation}
            </p>
            {result.matchedKeywords.length > 0 && (
              <p className="text-xs text-[#A1A1AA] pt-1">
                Matched indicators:{' '}
                <span className="text-[#D4D4D8]">
                  {result.matchedKeywords.join(' · ')}
                </span>
              </p>
            )}
          </div>

          {/* Safety Guidance */}
          <div className="space-y-3 pt-4 border-t border-[#262626]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8D2028]" />
              <h3 className="text-sm font-semibold text-white">
                Recommended Safety Guidance
              </h3>
            </div>
            <ol className="space-y-2.5">
              {result.safetyGuidance.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-[#D4D4D8] leading-relaxed"
                >
                  <span className="font-mono text-xs text-[#A1A1AA] tabular-nums pt-0.5 shrink-0">
                    0{index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Action Footer */}
          <div className="pt-5 border-t border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#A1A1AA]">
              Offline keyword demonstration output · Verify category before
              submitting.
            </p>
            <Button
              variant="primary"
              onClick={handleTransfer}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Transfer to Complaint Form
            </Button>
          </div>
        </section>
      )}
    </div>
  );
};
