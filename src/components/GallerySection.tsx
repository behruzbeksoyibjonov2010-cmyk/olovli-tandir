import { Expand } from 'lucide-react';
import { GalleryPhoto } from '../data/bakeryData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  photos: GalleryPhoto[];
  onSelectPhoto: (index: number) => void;
}

export function GallerySection({ photos, onSelectPhoto }: GallerySectionProps) {
  return (
    <section
      id="galereya"
      className="border-b border-[#2C2520] bg-[#0C0A09] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#E07A22]">
              Fotogalereya
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6] sm:text-4xl text-balance">
              Tandir olovi va milliy taomlar fotosuratlari
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A89F95]">
            Har bir suratni bosib kattalashtirilgan ko‘rinishda tomosha qilishingiz
            va tegishli retseptga o‘tishingiz mumkin.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto(index)}
              className={`group relative overflow-hidden rounded-xl border border-[#2C2520] bg-[#161311] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E07A22]/60 ${
                photo.spanWide
                  ? 'md:col-span-2 aspect-[16/9] md:aspect-auto md:min-h-[320px]'
                  : 'aspect-[4/3]'
              }`}
              aria-label={`${photo.title} suratini kattalashtirib ko‘rish`}
            >
              <ResilientImage
                src={photo.image}
                alt={photo.imageAlt}
                fallbackTitle={photo.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0A09]/90 via-[#0C0A09]/25 to-transparent"
              />
              <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-md border border-[#2C2520] bg-[#0C0A09]/75 text-[#F5EFE6] opacity-90 transition-opacity group-hover:border-[#E07A22] group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs text-[#A89F95]">{photo.details}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5EFE6]">
                  {photo.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
