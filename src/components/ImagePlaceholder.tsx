import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, X } from 'lucide-react';

interface ImagePlaceholderProps {
  storageKey: string;
  label: string;
  aspectClass?: string;
}

const STORAGE_PREFIX = 'lightframe_photo_';

export function ImagePlaceholder({
  storageKey,
  label,
  aspectClass = 'aspect-[4/3]',
}: ImagePlaceholderProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`${STORAGE_PREFIX}${storageKey}`);
      if (saved) {
        setPreviewUrl(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [storageKey]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please choose an image file.');
      return;
    }

    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) return;
      setPreviewUrl(result);
      try {
        window.localStorage.setItem(`${STORAGE_PREFIX}${storageKey}`, result);
      } catch {
        // Large images still display in current session even if localStorage quota is full
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    setPreviewUrl(null);
    setErrorMsg(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    try {
      window.localStorage.removeItem(`${STORAGE_PREFIX}${storageKey}`);
    } catch {
      // Ignore storage removal errors
    }
  };

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden rounded-lg bg-neutral-50`}>
      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
      />

      {previewUrl ? (
        <div className="relative h-full w-full overflow-hidden rounded-lg border border-neutral-200">
          <img
            src={previewUrl}
            alt={label}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={handleClear}
            aria-label={`Remove ${label}`}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#0b0b0c]/90 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0b0b0c] cursor-pointer"
          >
            <X className="h-3.5 w-3.5 text-[#f2c21a]" aria-hidden="true" />
            <span>Remove</span>
          </button>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-neutral-300 bg-neutral-50/90 px-4 text-center transition-colors hover:border-[#0b0b0c] hover:bg-neutral-100/80 focus-within:ring-2 focus-within:ring-[#0b0b0c]"
        >
          {/* Subtle architectural corner markers */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t-2 border-l-2 border-neutral-300 transition-colors group-hover:border-[#f2c21a]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t-2 border-r-2 border-neutral-300 transition-colors group-hover:border-[#f2c21a]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 border-neutral-300 transition-colors group-hover:border-[#f2c21a]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 border-neutral-300 transition-colors group-hover:border-[#f2c21a]"
          />

          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#0b0b0c] text-[#f2c21a] transition-transform duration-150 group-hover:scale-105">
            <ImagePlus className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-[#0b0b0c]">{label}</p>
            <p className="text-xs text-neutral-500">Click to add your own photo</p>
          </div>
          {errorMsg && (
            <p className="text-xs text-red-600" role="alert">
              {errorMsg}
            </p>
          )}
        </label>
      )}
    </div>
  );
}
