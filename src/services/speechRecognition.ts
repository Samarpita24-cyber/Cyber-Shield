interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function mapSpeechError(errorCode: string): string {
  switch (errorCode) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'Microphone access was denied. Please allow microphone permission in your browser settings and try again.';
    case 'audio-capture':
      return 'No microphone was detected on this device. Connect a microphone and try again.';
    case 'no-speech':
      return 'No speech was detected. Please speak clearly into your microphone and try again.';
    case 'network':
      return 'A network error interrupted browser speech recognition. Check your connection and retry.';
    case 'aborted':
      return 'Voice input stopped.';
    default:
      return `Speech recognition encountered an error (${errorCode}). Please try again or type your incident description.`;
  }
}

export interface SpeechControllerCallbacks {
  onTranscriptUpdate: (finalText: string, interimText: string) => void;
  onError: (friendlyMessage: string) => void;
  onEnd: () => void;
}

export interface SpeechController {
  start: () => void;
  stop: () => void;
}

/**
 * Browser Web Speech API wrapper (English speech-to-text only; no audio is recorded or stored).
 */
export function createSpeechController(
  callbacks: SpeechControllerCallbacks
): SpeechController | null {
  if (!isSpeechRecognitionSupported()) {
    return null;
  }

  const RecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!RecognitionCtor) return null;

  const recognition = new RecognitionCtor();
  recognition.lang = 'en-US';
  recognition.continuous = true;
  recognition.interimResults = true;

  let accumulatedFinal = '';

  recognition.onresult = (event: SpeechRecognitionEventLike) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      const segment = result[0]?.transcript ?? '';
      if (result.isFinal) {
        accumulatedFinal = `${accumulatedFinal} ${segment}`.trim();
      } else {
        interim = `${interim} ${segment}`.trim();
      }
    }
    callbacks.onTranscriptUpdate(accumulatedFinal, interim);
  };

  recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
    if (event.error === 'aborted') {
      return;
    }
    callbacks.onError(mapSpeechError(event.error));
  };

  recognition.onend = () => {
    callbacks.onEnd();
  };

  return {
    start() {
      accumulatedFinal = '';
      recognition.start();
    },
    stop() {
      try {
        recognition.stop();
      } catch {
        // Ignore if recognition already stopped
      }
    },
  };
}
