import { useState, useEffect } from 'react';
import { resolvePublicUrl } from './publicUrl';

const FOUNDER_PHOTO_STORAGE_KEY = 'mss_founder_photo_custom_v1';
const FOUNDER_PHOTO_EVENT = 'mss_founder_photo_updated';
export const DEFAULT_FOUNDER_PHOTO = resolvePublicUrl('/assets/aistudio/images__5__c6222ddd.jpeg');

export function getSavedFounderPhoto(): string {
  try {
    const saved = localStorage.getItem(FOUNDER_PHOTO_STORAGE_KEY);
    if (
      saved &&
      saved !== '/mss-founder-avatar.svg' &&
      (saved.startsWith('data:image/') || saved.startsWith('/') || saved.startsWith('http'))
    ) {
      return saved.startsWith('/') ? resolvePublicUrl(saved) : saved;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_FOUNDER_PHOTO;
}

export function saveCustomFounderPhoto(photoDataUrl: string): void {
  try {
    localStorage.setItem(FOUNDER_PHOTO_STORAGE_KEY, photoDataUrl);
  } catch {
    // ignore quota errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(FOUNDER_PHOTO_EVENT, { detail: photoDataUrl }));
  }
}

export function useFounderPhoto(): {
  photoSrc: string;
  updateFromFile: (file: File) => void;
} {
  const [photoSrc, setPhotoSrc] = useState<string>(() => getSavedFounderPhoto());

  useEffect(() => {
    const onUpdate = (ev: Event) => {
      const detail = (ev as CustomEvent)?.detail;
      if (typeof detail === 'string' && detail) {
        setPhotoSrc(detail);
      } else {
        setPhotoSrc(getSavedFounderPhoto());
      }
    };
    window.addEventListener(FOUNDER_PHOTO_EVENT, onUpdate);
    window.addEventListener('storage', onUpdate);
    return () => {
      window.removeEventListener(FOUNDER_PHOTO_EVENT, onUpdate);
      window.removeEventListener('storage', onUpdate);
    };
  }, []);

  const updateFromFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      // Resize large image gently via canvas so localStorage stays lightweight and fast
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 640;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const compressed = canvas.toDataURL('image/jpeg', 0.88);
            setPhotoSrc(compressed);
            saveCustomFounderPhoto(compressed);
            return;
          }
        } catch {
          // fall back to original data URL
        }
        setPhotoSrc(result);
        saveCustomFounderPhoto(result);
      };
      img.onerror = () => {
        setPhotoSrc(result);
        saveCustomFounderPhoto(result);
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  return { photoSrc, updateFromFile };
}
