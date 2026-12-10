import { Clock } from 'lucide-react';
import { BAKING_SCHEDULE, Recipe } from '../data/bakeryData';

interface BakingScheduleSectionProps {
  recipes: Recipe[];
  currentMinutes: number;
  isOpenNow: boolean;
  onOpenRecipe: (recipe: Recipe) => void;
}

function parseTimeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function BakingScheduleSection({
  recipes,
  currentMinutes,
  isOpenNow,
  onOpenRecipe,
}: BakingScheduleSectionProps) {
  const nextWaveIndex = BAKING_SCHEDULE.findIndex(
    (wave) => parseTimeToMinutes(wave.time) >= currentMinutes
  );

  const findRecipeByTitle = (title: string): Recipe | undefined =>
    recipes.find((r) => r.title === title);

  return (
    <section
      id="jadval"
      className="border-b border-[#2C2520] bg-[#120F0D] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#E07A22]">
              Kunlik Tandir Tartibi
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6] sm:text-4xl text-balance">
              Pishiriqlar tayyor bo‘lish jadvali
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A89F95]">
              Har bir non va somsa o‘z vaqtida, tandir cho‘g‘i me’yoriga
              yetganda yopiladi. Istalgan taom nomini bosib uning batafsil
              retseptini ko‘rishingiz mumkin.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-start gap-3 rounded-lg border border-[#2C2520] bg-[#161311] p-4">
              <Clock
                className="mt-0.5 h-5 w-5 shrink-0 text-[#E07A22]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#F5EFE6]">
                  Biz 8:00 da ochilamiz va 19:00 da yopilamiz
                </p>
                <p className="mt-1 text-xs text-[#A89F95]">
                  {isOpenNow
                    ? 'Hozir ish vaqti davom etmoqda · Yangi partiyalar jadval bo‘yicha uziladi'
                    : 'Ish vaqti tugagan · Ertaga 08:00 da ilk issiq nonlar tayyor bo‘ladi'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BAKING_SCHEDULE.map((wave, idx) => {
            const isNext = isOpenNow && idx === nextWaveIndex;

            return (
              <div
                key={wave.time}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors duration-150 ${
                  isNext
                    ? 'border-[#E07A22] bg-[#1B1511]'
                    : 'border-[#2C2520] bg-[#161311]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#2C2520] pb-4">
                    <span className="font-display text-3xl font-semibold text-[#F5EFE6] tabular-nums">
                      {wave.time}
                    </span>
                    <span
                      className={`text-xs font-medium tabular-nums ${
                        isNext ? 'text-[#F59E0B]' : 'text-[#A89F95]'
                      }`}
                    >
                      {isNext ? 'Navbatdagi chiqish' : `${wave.ovenTempC}°C tandir`}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#F5EFE6]">
                    {wave.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#A89F95]">
                    {wave.note}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#2C2520] pt-4">
                  <p className="text-xs font-medium text-[#A89F95]">
                    Tandirdan uziladi:
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {wave.items.map((itemName) => {
                      const matchedRecipe = findRecipeByTitle(itemName);
                      return (
                        <li key={itemName}>
                          {matchedRecipe ? (
                            <button
                              type="button"
                              onClick={() => onOpenRecipe(matchedRecipe)}
                              className="text-left text-sm font-medium text-[#F5EFE6] hover:text-[#F59E0B] hover:underline underline-offset-4 transition-colors"
                            >
                              {itemName}
                            </button>
                          ) : (
                            <span className="text-sm text-[#F5EFE6]">
                              {itemName}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
