import { useEffect, useState } from 'react';
import { BakingScheduleSection } from './components/BakingScheduleSection';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LightboxModal } from './components/LightboxModal';
import { RecipeModal } from './components/RecipeModal';
import { FilterOption, RecipeSection } from './components/RecipeSection';
import { GALLERY_PHOTOS, RECIPES, Recipe } from './data/bakeryData';

const FAVORITES_STORAGE_KEY = 'olovli_tandir_favorites_v1';

function loadSavedFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

function getCurrentTimeState() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentMinutes = hours * 60 + minutes;
  const isOpenNow = hours >= 8 && hours < 19;
  const currentTimeLabel = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  return { currentMinutes, isOpenNow, currentTimeLabel };
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('Hammasi');
  const [favorites, setFavorites] = useState<string[]>(loadSavedFavorites);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [timeState, setTimeState] = useState(getCurrentTimeState);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeState(getCurrentTimeState());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [favorites]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleFavorite = (recipeId: string) => {
    const recipe = RECIPES.find((r) => r.id === recipeId);
    setFavorites((prev) => {
      const exists = prev.includes(recipeId);
      const next = exists
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId];
      if (recipe) {
        setToastMessage(
          exists
            ? `«${recipe.title}» sevimlilardan olib tashlandi`
            : `«${recipe.title}» sevimlilarga saqlandi`
        );
      }
      return next;
    });
  };

  const handleOpenRecipeById = (recipeId: string) => {
    const found = RECIPES.find((r) => r.id === recipeId);
    if (found) {
      setLightboxIndex(null);
      setSelectedRecipe(found);
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0A09] text-[#F5EFE6]">
      <Header
        favoritesCount={favorites.length}
        onSelectFavorites={() => setActiveFilter('Sevimlilar')}
      />

      <main>
        <Hero
          isOpenNow={timeState.isOpenNow}
          currentTimeLabel={timeState.currentTimeLabel}
        />

        <RecipeSection
          recipes={RECIPES}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenRecipe={setSelectedRecipe}
        />

        <BakingScheduleSection
          recipes={RECIPES}
          currentMinutes={timeState.currentMinutes}
          isOpenNow={timeState.isOpenNow}
          onOpenRecipe={setSelectedRecipe}
        />

        <GallerySection
          photos={GALLERY_PHOTOS}
          onSelectPhoto={setLightboxIndex}
        />
      </main>

      <footer className="bg-[#0C0A09] py-12">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-semibold text-[#F5EFE6]">
              Olovli Tandir
            </p>
            <p className="mt-1 text-sm text-[#A89F95]">
              Biz 8:00 da ochilamiz va 19:00 da yopilamiz · Har kuni issiq milliy
              non va somsalar
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#A89F95]">
            <a
              href="#retseptlar"
              className="hover:text-[#F5EFE6] transition-colors"
            >
              Retseptlar
            </a>
            <a
              href="#jadval"
              className="hover:text-[#F5EFE6] transition-colors"
            >
              Tandir jadvali
            </a>
            <a
              href="#galereya"
              className="hover:text-[#F5EFE6] transition-colors"
            >
              Fotogalereya
            </a>
          </div>
        </div>
      </footer>

      <RecipeModal
        recipe={selectedRecipe}
        isFavorite={
          selectedRecipe ? favorites.includes(selectedRecipe.id) : false
        }
        onToggleFavorite={handleToggleFavorite}
        onClose={() => setSelectedRecipe(null)}
      />

      <LightboxModal
        photos={GALLERY_PHOTOS}
        selectedIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onOpenRecipeById={handleOpenRecipeById}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-lg border border-[#E07A22]/60 bg-[#161311] px-4 py-3 text-sm font-medium text-[#F5EFE6] shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
