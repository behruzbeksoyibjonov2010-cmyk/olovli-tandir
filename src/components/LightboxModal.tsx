import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { GalleryPhoto } from '../data/bakeryData';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  selectedIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
  onOpenRecipeById: (recipeId: string) => void;
}

export function LightboxModal({
  photos,
  selectedIndex,
  onChangeIndex,
  onClose,
  onOpenRecipeById,
}: LightboxModalProps) {
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((selectedIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((selectedIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, photos.length, onChangeIndex, onClose]);

  if (selectedIndex === null || !photos[selectedIndex]) return null;

  const photo = photos[selectedIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0A09]/92 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#2C2520] bg-[#161311]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#2C2520] px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs text-[#A89F95] tabular-nums">
              {selectedIndex + 1} / {photos.length} · {photo.details}
            </p>
            <h2
              id="lightbox-title"
              className="truncate font-display text-2xl font-semibold text-[#F5EFE6]"
            >
              {photo.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Galereya oynasini yopish"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#2C2520] bg-[#0C0A09] text-[#F5EFE6] hover:border-[#E07A22] transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-[16/10] max-h-[65vh] w-full bg-[#0C0A09]">
          <ResilientImage
            src={photo.image}
            alt={photo.imageAlt}
            fallbackTitle={photo.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2C2520] px-6 py-4">
          <p className="text-sm text-[#A89F95]">{photo.caption}</p>

          <div className="flex items-center gap-3">
            {photo.recipeId && (
              <button
                type="button"
                onClick={() => onOpenRecipeById(photo.recipeId!)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#E07A22] px-4 py-2 text-xs font-semibold text-[#0C0A09] hover:bg-[#F59E0B] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Retseptini ko‘rish</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                onChangeIndex((selectedIndex - 1 + photos.length) % photos.length)
              }
              aria-label="Oldingi surat"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#2C2520] bg-[#0C0A09] text-[#F5EFE6] hover:border-[#E07A22] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((selectedIndex + 1) % photos.length)}
              aria-label="Keyingi surat"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#2C2520] bg-[#0C0A09] text-[#F5EFE6] hover:border-[#E07A22] transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
