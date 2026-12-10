import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  favoritesCount: number;
  onSelectFavorites: () => void;
}

export function Header({ favoritesCount, onSelectFavorites }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleFavoritesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onSelectFavorites();
    setMobileOpen(false);
    const el = document.getElementById('retseptlar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#2C2520] bg-[#0C0A09]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#bosh-sahifa"
          className="font-display text-2xl font-semibold tracking-tight text-[#F5EFE6] whitespace-nowrap shrink-0"
        >
          Olovli Tandir
        </a>

        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A89F95]"
        >
          <a
            href="#retseptlar"
            className="whitespace-nowrap shrink-0 hover:text-[#F5EFE6] hover:underline underline-offset-4 decoration-[#E07A22] transition-colors duration-150"
          >
            Retseptlar
          </a>
          <a
            href="#jadval"
            className="whitespace-nowrap shrink-0 hover:text-[#F5EFE6] hover:underline underline-offset-4 decoration-[#E07A22] transition-colors duration-150"
          >
            Tandir jadvali
          </a>
          <a
            href="#galereya"
            className="whitespace-nowrap shrink-0 hover:text-[#F5EFE6] hover:underline underline-offset-4 decoration-[#E07A22] transition-colors duration-150"
          >
            Fotogalereya
          </a>
          <a
            href="#retseptlar"
            onClick={handleFavoritesClick}
            className="whitespace-nowrap shrink-0 hover:text-[#F5EFE6] hover:underline underline-offset-4 decoration-[#E07A22] transition-colors duration-150 tabular-nums"
          >
            Sevimlilar ({favoritesCount})
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#jadval"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#E07A22] px-4 py-2 text-xs font-semibold text-[#0C0A09] hover:bg-[#F59E0B] transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
          >
            08:00 – 19:00 Jadval
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#2C2520] text-[#F5EFE6] hover:border-[#E07A22] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#2C2520] bg-[#161311] px-6 py-4">
          <nav className="flex flex-col gap-3 text-sm font-medium text-[#F5EFE6]">
            <a
              href="#retseptlar"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-[#A89F95] hover:text-[#F5EFE6]"
            >
              Retseptlar
            </a>
            <a
              href="#jadval"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-[#A89F95] hover:text-[#F5EFE6]"
            >
              Tandir jadvali
            </a>
            <a
              href="#galereya"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-[#A89F95] hover:text-[#F5EFE6]"
            >
              Fotogalereya
            </a>
            <a
              href="#retseptlar"
              onClick={handleFavoritesClick}
              className="py-2 text-[#A89F95] hover:text-[#F5EFE6] tabular-nums"
            >
              Sevimlilar ({favoritesCount})
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
