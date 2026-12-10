import { ArrowUpRight, Bookmark } from 'lucide-react';
import { Recipe, RecipeCategory } from '../data/bakeryData';
import { ResilientImage } from './ResilientImage';

export type FilterOption = 'Hammasi' | RecipeCategory | 'Sevimlilar';

interface RecipeSectionProps {
  recipes: Recipe[];
  activeFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  favorites: string[];
  onToggleFavorite: (recipeId: string) => void;
  onOpenRecipe: (recipe: Recipe) => void;
}

const FILTERS: FilterOption[] = [
  'Hammasi',
  'Nonlar',
  'Somsalar',
  'Pishiriqlar',
  'Sevimlilar',
];

export function RecipeSection({
  recipes,
  activeFilter,
  onFilterChange,
  favorites,
  onToggleFavorite,
  onOpenRecipe,
}: RecipeSectionProps) {
  const filteredRecipes = recipes.filter((recipe) => {
    if (activeFilter === 'Hammasi') return true;
    if (activeFilter === 'Sevimlilar') return favorites.includes(recipe.id);
    return recipe.category === activeFilter;
  });

  const isEditorialSplit =
    activeFilter === 'Hammasi' && filteredRecipes.length === 5;
  const flagshipRecipes = isEditorialSplit ? filteredRecipes.slice(0, 2) : [];
  const secondaryRecipes = isEditorialSplit
    ? filteredRecipes.slice(2)
    : filteredRecipes;

  const renderRecipeCard = (recipe: Recipe, isLarge = false) => {
    const isFav = favorites.includes(recipe.id);

    return (
      <article
        key={recipe.id}
        className="group flex flex-col overflow-hidden rounded-xl border border-[#2C2520] bg-[#161311] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E07A22]/60"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1F1A17]">
          <button
            type="button"
            onClick={() => onOpenRecipe(recipe)}
            className="block h-full w-full text-left focus-visible:outline-none"
            aria-label={`${recipe.title} retseptini ochish`}
          >
            <ResilientImage
              src={recipe.image}
              alt={recipe.imageAlt}
              fallbackTitle={recipe.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe.id);
            }}
            aria-pressed={isFav}
            aria-label={
              isFav
                ? `${recipe.title}ni sevimlilardan olib tashlash`
                : `${recipe.title}ni sevimlilarga saqlash`
            }
            className={`absolute top-3 right-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border transition-colors duration-150 ${
              isFav
                ? 'border-[#E07A22] bg-[#E07A22] text-[#0C0A09]'
                : 'border-[#2C2520] bg-[#0C0A09]/85 text-[#F5EFE6] hover:border-[#E07A22]'
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={isFav ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A89F95] tabular-nums">
              <span>{recipe.category}</span>
              <span aria-hidden="true">·</span>
              <span>{recipe.bakeTimeMin} daq tandir</span>
              <span aria-hidden="true">·</span>
              <span>{recipe.ovenTempC}°C</span>
            </div>

            <h3
              className={`mt-2.5 font-display font-semibold text-[#F5EFE6] ${
                isLarge ? 'text-2xl sm:text-[28px]' : 'text-2xl'
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenRecipe(recipe)}
                className="text-left hover:text-[#F59E0B] transition-colors duration-150"
              >
                {recipe.title}
              </button>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#A89F95]">
              {recipe.subtitle}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#2C2520] pt-4">
            <span className="text-xs text-[#A89F95] tabular-nums">
              Tayyor bo‘lishi: {recipe.bakeTimes.join(' · ')}
            </span>

            <button
              type="button"
              onClick={() => onOpenRecipe(recipe)}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#F59E0B] hover:text-[#F5EFE6] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Retsept</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="retseptlar"
      className="border-b border-[#2C2520] bg-[#0C0A09] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#E07A22]">
              Rasmli Taomlar To‘plami
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6] sm:text-4xl text-balance">
              Milliy nonvoyxona retseptlari va porsiya hisoblagich
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Retsept turkumlari"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#2C2520] bg-[#161311] p-1"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const label =
                filter === 'Sevimlilar'
                  ? `Sevimlilar (${favorites.length})`
                  : filter;

              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(filter)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
                    isActive
                      ? 'bg-[#E07A22] text-[#0C0A09] font-semibold'
                      : 'text-[#A89F95] hover:text-[#F5EFE6]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredRecipes.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#2C2520] bg-[#161311] p-12 text-center">
            <Bookmark
              className="mx-auto h-8 w-8 text-[#A89F95]"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-2xl font-semibold text-[#F5EFE6]">
              Hozircha sevimli retseptlar saqlanmagan
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#A89F95]">
              Istalgan taom kartochkasidagi saqlash belgisini bosib, o‘zingizga
              yoqqan retseptlarni bu yerga jamlab qo‘yishingiz mumkin.
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('Hammasi')}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#E07A22] px-5 py-2.5 text-sm font-semibold text-[#0C0A09] hover:bg-[#F59E0B] transition-colors"
            >
              Barcha retseptlarga qaytish
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            {flagshipRecipes.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {flagshipRecipes.map((recipe) => renderRecipeCard(recipe, true))}
              </div>
            )}

            {secondaryRecipes.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {secondaryRecipes.map((recipe) =>
                  renderRecipeCard(recipe, false)
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
