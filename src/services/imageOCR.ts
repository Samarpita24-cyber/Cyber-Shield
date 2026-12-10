import Tesseract from 'tesseract.js';

export interface OcrProgressUpdate {
  status: string;
  progress: number;
}

const ACCEPTED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function validateImageFile(file: File): string | null {
  const nameLower = file.name.toLowerCase();
  const hasValidExtension =
    nameLower.endsWith('.jpg') || nameLower.endsWith('.jpeg') || nameLower.endsWith('.png');
  const hasValidMime = ACCEPTED_MIME_TYPES.includes(file.type);

  if (!hasValidMime && !hasValidExtension) {
    return 'Unsupported file format. Please upload a JPG, JPEG, or PNG image.';
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'File is too large. Please choose an image smaller than 10 MB.';
  }

  return null;
}

/**
 * English-only OCR service powered by Tesseract.js in the browser.
 * Phase 2 migration point: Replace or augment with cloud vision OCR if needed.
 */
export async function extractEnglishTextFromImage(
  file: File,
  onProgress?: (update: OcrProgressUpdate) => void
): Promise<string> {
  const result = await Tesseract.recognize(file, 'eng', {
    logger: (message) => {
      if (onProgress && typeof message.progress === 'number') {
        onProgress({
          status: message.status || 'Processing image',
          progress: Math.round(message.progress * 100),
        });
      }
    },
  });

  const cleanedText = result.data.text
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (!cleanedText) {
    throw new Error(
      'No readable English text was detected in this image. Try a clearer photo with strong contrast and dark handwriting.'
    );
  }

  return cleanedText;
}
