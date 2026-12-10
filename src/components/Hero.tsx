import { ArrowRight, Clock } from 'lucide-react';
import { HERO_IMAGE } from '../data/bakeryData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  isOpenNow: boolean;
  currentTimeLabel: string;
}

export function Hero({ isOpenNow, currentTimeLabel }: HeroProps) {
  return (
    <section id="bosh-sahifa" className="border-b border-[#2C2520] bg-[#0C0A09]">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#A89F95]">
                Milliy unovoyxona · Tandir va retseptlar to‘plami
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[#F5EFE6] text-balance leading-[1.06]"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4rem)' }}
              >
                Tandir olovidan tug‘ilgan issiq non va somsa retseptlari
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#A89F95]">
                Sopol tandir taftida yopilgan obi non, qo‘y yog‘li shohona patir,
                go‘shtli somsa hamda qarsildoq qatlama tayyorlash sirlari, aniq
                o‘lchamlar va jonli fotosuratlar bir joyda.
              </p>
            </div>

            <div className="space-y-6">
              <div className="rounded-lg border border-[#2C2520] bg-[#161311] p-5">
                <div className="flex items-start gap-3.5">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#E07A22]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-base font-semibold text-[#F5EFE6]">
                      Biz 8:00 da ochilamiz va 19:00 da yopilamiz
                    </p>
                    <p className="text-sm text-[#A89F95] tabular-nums">
                      {isOpenNow
                        ? `Hozir ochiq (${currentTimeLabel}) · Tandirda issiq pishiriqlar tayyorlanmoqda`
                        : `Hozir yopiq (${currentTimeLabel}) · Ertaga soat 08:00 da birinchi tandir ochiladi`}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#retseptlar"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#E07A22] px-6 py-3 text-sm font-semibold text-[#0C0A09] hover:bg-[#F59E0B] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Retseptlarni ko‘rish</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#jadval"
                  className="inline-flex min-h-[44px] items-center justify-center text-sm font-medium text-[#F5EFE6] underline underline-offset-4 decoration-[#2C2520] hover:decoration-[#E07A22] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Kunlik tandir jadvali
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-xl border border-[#2C2520] bg-[#161311]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Cho'g'lanib turgan milliy sopol tandir va yog'och taxtada yangi uzilgan issiq nonlar"
                fallbackTitle="Olovli Tandir"
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0A09]/85 via-[#0C0A09]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs text-[#A89F95] tabular-nums">
                  Sopol tandir · 320°C cho‘g‘ tafti · Har kuni 08:00 – 19:00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2C2520] bg-[#120F0D]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-[#2C2520] md:grid-cols-4 md:divide-x md:divide-y-0">
          <div className="px-6 py-5">
            <p className="font-display text-2xl font-semibold text-[#F5EFE6] tabular-nums">
              08:00 – 19:00
            </p>
            <p className="mt-1 text-xs text-[#A89F95]">Kundalik ish vaqti</p>
          </div>
          <div className="px-6 py-5">
            <p className="font-display text-2xl font-semibold text-[#F5EFE6] tabular-nums">
              320°C
            </p>
            <p className="mt-1 text-xs text-[#A89F95]">Tandir cho‘g‘i harorati</p>
          </div>
          <div className="px-6 py-5">
            <p className="font-display text-2xl font-semibold text-[#F5EFE6] tabular-nums">
              6 partiya
            </p>
            <p className="mt-1 text-xs text-[#A89F95]">Kunlik issiq chiqish</p>
          </div>
          <div className="px-6 py-5">
            <p className="font-display text-2xl font-semibold text-[#F5EFE6] tabular-nums">
              5 taom
            </p>
            <p className="mt-1 text-xs text-[#A89F95]">Rasmli batafsil retsept</p>
          </div>
        </div>
      </div>
    </section>
  );
}
