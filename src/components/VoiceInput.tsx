import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Plus, AlertCircle, Trash2 } from 'lucide-react';
import {
  createSpeechController,
  isSpeechRecognitionSupported,
  type SpeechController,
} from '../services/speechRecognition';
import { Button } from './Button';

interface VoiceInputProps {
  onInsertText: (text: string) => void;
}

export const VoiceInput: React.FC<VoiceInputProps> = ({ onInsertText }) => {
  const isSupported = isSpeechRecognitionSupported();
  const controllerRef = useRef<SpeechController | null>(null);
  const sessionBaseRef = useRef('');

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [insertedNotice, setInsertedNotice] = useState(false);

  useEffect(() => {
    return () => {
      controllerRef.current?.stop();
    };
  }, []);

  const handleStartListening = () => {
    setErrorMessage(null);
    setInsertedNotice(false);
    sessionBaseRef.current = transcript.trim();

    const controller = createSpeechController({
      onTranscriptUpdate: (finalSegment, interimSegment) => {
        if (finalSegment) {
          const combined = [sessionBaseRef.current, finalSegment]
            .filter(Boolean)
            .join(' ');
          setTranscript(combined);
        }
        setInterimText(interimSegment);
      },
      onError: (friendlyMessage) => {
        setErrorMessage(friendlyMessage);
        setIsListening(false);
        setInterimText('');
      },
      onEnd: () => {
        setIsListening(false);
        setInterimText('');
      },
    });

    if (!controller) {
      setErrorMessage(
        'Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge, or type your complaint directly.'
      );
      return;
    }

    controllerRef.current = controller;
    try {
      controller.start();
      setIsListening(true);
    } catch {
      setErrorMessage(
        'Unable to start microphone speech recognition. Check browser microphone permissions and try again.'
      );
      setIsListening(false);
    }
  };

  const handleStopListening = () => {
    controllerRef.current?.stop();
    setIsListening(false);
    setInterimText('');
  };

  const handleInsert = () => {
    const combined = `${transcript} ${interimText}`.trim();
    if (!combined) return;
    onInsertText(combined);
    setInsertedNotice(true);
    setTimeout(() => setInsertedNotice(false), 2500);
  };

  const handleClear = () => {
    setTranscript('');
    setInterimText('');
    setErrorMessage(null);
    setInsertedNotice(false);
  };

  if (!isSupported) {
    return (
      <div className="p-4 rounded-lg bg-[#141414] border border-[#262626] flex items-start gap-3">
        <AlertCircle className="w-4 h-4 text-[#D08A8F] shrink-0 mt-0.5" />
        <div className="text-xs text-[#A1A1AA] leading-relaxed">
          <p className="text-white font-medium mb-1">
            Voice input is unavailable in this browser
          </p>
          <p>
            Your current browser does not support the Web Speech API. Switch to a
            Chromium-based browser (such as Chrome or Edge) to dictate English
            complaints, or type your incident description directly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {!isListening ? (
            <Button
              variant="primary"
              size="sm"
              onClick={handleStartListening}
              leftIcon={<Mic className="w-4 h-4" />}
            >
              Start Recording
            </Button>
          ) : (
            <Button
              variant="danger"
              size="sm"
              onClick={handleStopListening}
              leftIcon={<Square className="w-3.5 h-3.5 fill-current" />}
            >
              Stop Recording
            </Button>
          )}

          {isListening && (
            <span
              className="inline-flex items-center gap-2 text-xs font-medium text-white"
              role="status"
              aria-live="polite"
            >
              <span className="w-2 h-2 rounded-full bg-[#8D2028] animate-pulse" />
              Listening for English speech...
            </span>
          )}
        </div>

        <span className="text-xs text-[#A1A1AA]">
          Browser speech-to-text only · No audio stored
        </span>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="p-3 rounded-lg bg-[#241517] border border-[#4D2227] flex items-start gap-2.5 text-xs text-[#F2B8BC]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div>
        <label
          htmlFor="voice-transcript-editor"
          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
        >
          Recognised English Transcript (editable before inserting)
        </label>
        <textarea
          id="voice-transcript-editor"
          rows={3}
          value={interimText ? `${transcript}${transcript ? ' ' : ''}${interimText}` : transcript}
          onChange={(e) => {
            setInterimText('');
            setTranscript(e.target.value);
          }}
          placeholder="Click Start Recording and describe the incident in English. Recognised text will appear here."
          className="w-full rounded-lg bg-[#101010] border border-[#2A2A2A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#66666E] focus:outline-none focus:border-[#8D2028] transition-colors resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleInsert}
            disabled={!transcript.trim() && !interimText.trim()}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Insert into Description
          </Button>
          {(transcript || interimText) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              leftIcon={<Trash2 className="w-3.5 h-3.5" />}
            >
              Clear
            </Button>
          )}
        </div>

        {insertedNotice && (
          <span className="text-xs text-white" role="status">
            Inserted into complaint description.
          </span>
        )}
      </div>
    </div>
  );
};
