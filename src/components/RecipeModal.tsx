import { Bookmark, Check, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Recipe } from '../data/bakeryData';
import { ResilientImage } from './ResilientImage';

interface RecipeModalProps {
  recipe: Recipe | null;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: string) => void;
  onClose: () => void;
}

function formatScaledAmount(
  baseAmount: number,
  baseServings: number,
  currentServings: number
): string {
  const raw = (baseAmount * currentServings) / baseServings;
  if (raw >= 100) {
    return String(Math.round(raw));
  }
  if (raw >= 10) {
    return String(Math.round(raw * 2) / 2);
  }
  return String(Math.round(raw * 10) / 10);
}

export function RecipeModal({
  recipe,
  isFavorite,
  onToggleFavorite,
  onClose,
}: RecipeModalProps) {
  const [servings, setServings] = useState<number>(recipe?.baseServings ?? 4);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    if (recipe) {
      setServings(recipe.baseServings);
      setCompletedSteps([]);
    }
  }, [recipe]);

  useEffect(() => {
    if (!recipe) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [recipe, onClose]);

  if (!recipe) return null;

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0A09]/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-xl border border-[#2C2520] bg-[#161311] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#2C2520] bg-[#161311]/95 px-6 py-4 backdrop-blur-sm">
          <div className="min-w-0">
            <p className="text-xs text-[#A89F95] tabular-nums">
              {recipe.category} · Tayyorlash {recipe.prepTimeMin} daq · Tandir{' '}
              {recipe.bakeTimeMin} daq
            </p>
            <h2
              id="recipe-modal-title"
              className="truncate font-display text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
            >
              {recipe.title}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(recipe.id)}
              aria-pressed={isFavorite}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isFavorite
                  ? 'border-[#E07A22] bg-[#E07A22] text-[#0C0A09]'
                  : 'border-[#2C2520] bg-[#0C0A09] text-[#F5EFE6] hover:border-[#E07A22]'
              }`}
            >
              <Bookmark
                className="h-4 w-4"
                fill={isFavorite ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{isFavorite ? 'Saqlangan' : 'Saqlash'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Retsept oynasini yopish"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#2C2520] bg-[#0C0A09] text-[#F5EFE6] hover:border-[#E07A22] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:p-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#2C2520] bg-[#0C0A09]">
              <ResilientImage
                src={recipe.image}
                alt={recipe.imageAlt}
                fallbackTitle={recipe.title}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="text-sm leading-relaxed text-[#A89F95]">
              {recipe.description}
            </p>

            <div className="grid grid-cols-2 divide-x divide-[#2C2520] rounded-lg border border-[#2C2520] bg-[#0C0A09]">
              <div className="p-4">
                <p className="text-xs text-[#A89F95]">Tandir harorati</p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#F5EFE6] tabular-nums">
                  {recipe.ovenTempC}°C
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs text-[#A89F95]">Chiqish soatlari</p>
                <p className="mt-1 text-sm font-semibold text-[#F59E0B] tabular-nums">
                  {recipe.bakeTimes.join(' · ')}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#2C2520] bg-[#0C0A09] p-5">
              <p className="text-xs font-semibold text-[#E07A22]">
                Usta nonvoy maslahati
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#F5EFE6]/90">
                {recipe.bakerTip}
              </p>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-lg border border-[#2C2520] bg-[#0C0A09] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2C2520] pb-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F5EFE6]">
                    Masalliqlar va porsiya hisoblagich
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A89F95] tabular-nums">
                    Bazaviy o‘lchov: {recipe.baseServings} {recipe.unitLabel}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setServings((s) => Math.max(1, s - 1))}
                    aria-label="Porsiya sonini kamaytirish"
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#2C2520] bg-[#161311] text-[#F5EFE6] hover:border-[#E07A22] transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <span className="min-w-[110px] text-center text-sm font-semibold text-[#F5EFE6] tabular-nums">
                    {servings} {recipe.unitLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => setServings((s) => Math.min(48, s + 1))}
                    aria-label="Porsiya sonini oshirish"
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#2C2520] bg-[#161311] text-[#F5EFE6] hover:border-[#E07A22] transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>

                  {servings !== recipe.baseServings && (
                    <button
                      type="button"
                      onClick={() => setServings(recipe.baseServings)}
                      aria-label="Asl porsiya soniga qaytarish"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-[#2C2520] px-2.5 text-xs text-[#A89F95] hover:border-[#E07A22] hover:text-[#F5EFE6] transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Asliga</span>
                    </button>
                  )}
                </div>
              </div>

              <ul className="mt-4 divide-y divide-[#2C2520]">
                {recipe.ingredients.map((ing) => (
                  <li
                    key={ing.name}
                    className="flex items-baseline justify-between gap-4 py-3 text-sm"
                  >
                    <div>
                      <span className="text-[#F5EFE6]">{ing.name}</span>
                      {ing.note && (
                        <span className="ml-2 text-xs text-[#A89F95]">
                          ({ing.note})
                        </span>
                      )}
                    </div>
                    <span className="font-semibold text-[#F59E0B] tabular-nums whitespace-nowrap shrink-0">
                      {formatScaledAmount(
                        ing.amount,
                        recipe.baseServings,
                        servings
                      )}{' '}
                      {ing.unit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-[#F5EFE6]">
                  Tayyorlash bosqichlari
                </h3>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#A89F95] tabular-nums">
                    {completedSteps.length} / {recipe.steps.length} bajarildi
                  </span>
                  {completedSteps.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCompletedSteps([])}
                      className="text-xs font-medium text-[#E07A22] hover:text-[#F59E0B]"
                    >
                      Tozalash
                    </button>
                  )}
                </div>
              </div>

              <ol className="mt-4 space-y-3">
                {recipe.steps.map((step, index) => {
                  const isDone = completedSteps.includes(index);
                  return (
                    <li key={step.title}>
                      <button
                        type="button"
                        onClick={() => toggleStep(index)}
                        aria-pressed={isDone}
                        className={`flex w-full items-start gap-4 rounded-lg border p-4 text-left transition-colors duration-150 ${
                          isDone
                            ? 'border-[#E07A22]/50 bg-[#0C0A09]/60'
                            : 'border-[#2C2520] bg-[#0C0A09] hover:border-[#E07A22]/40'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold tabular-nums transition-colors ${
                            isDone
                              ? 'border-[#E07A22] bg-[#E07A22] text-[#0C0A09]'
                              : 'border-[#2C2520] bg-[#161311] text-[#A89F95]'
                          }`}
                        >
                          {isDone ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            index + 1
                          )}
                        </span>

                        <div className="flex-1">
                          <div className="flex items-baseline justify-between gap-3">
                            <span
                              className={`text-sm font-semibold ${
                                isDone
                                  ? 'text-[#A89F95] line-through'
                                  : 'text-[#F5EFE6]'
                              }`}
                            >
                              {step.title}
                            </span>
                            {step.durationMin && (
                              <span className="text-xs text-[#A89F95] tabular-nums shrink-0">
                                ~{step.durationMin} daq
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-1 text-sm leading-relaxed ${
                              isDone ? 'text-[#A89F95]/70' : 'text-[#A89F95]'
                            }`}
                          >
                            {step.detail}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
